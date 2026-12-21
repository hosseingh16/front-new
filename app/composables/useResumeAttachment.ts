import type { ApiResponse } from "~/types/api"
import { getApiErrorMessage } from "~/utils/api-error"
import {
  attachmentFromPayload,
  attachmentRevision,
  commitLocalAttachment,
  currentAttachmentSnapshot,
} from "~/utils/reconcile-attachment"
import {
  classifyResumeFile,
  classifyUploadFailure,
  PERSONAL_RESUME_FILENAME,
  resumeFileErrorMessage,
  type ResumeFileProblem,
} from "~/utils/resume-file"

export class ResumeUploadCancelled extends Error {
  readonly sent: boolean

  constructor(sent: boolean) {
    super("cancelled")
    this.name = "ResumeUploadCancelled"
    this.sent = sent
  }
}

type UploadPayload = {
  resume_attachment?: string | null
}

export type ResumeUploadErrorKind = ResumeFileProblem | "failure"

const uploading = ref(false)
const progress = ref(0)
const pendingName = ref<string | null>(null)
const errorKind = ref<ResumeUploadErrorKind | null>(null)
const activeXhr = shallowRef<XMLHttpRequest | null>(null)

let uploadGeneration = 0
let cancelRequested = false

function readXsrfToken() {
  if (!import.meta.client) return ""
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/)
  return match?.[1] ? decodeURIComponent(match[1]) : ""
}

function delay(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export function useResumeAttachment() {
  const api = useApi()
  const config = useRuntimeConfig()
  const { $toast } = useNuxtApp()
  const { user, patchUser, refreshUser } = useCurrentUser()

  const attachmentUrl = computed(() => {
    const value = user.value?.resume_attachment
    return typeof value === "string" && value.trim() ? value.trim() : null
  })

  const hasAttachment = computed(() => Boolean(attachmentUrl.value))

  const attachmentName = computed(() =>
    hasAttachment.value ? PERSONAL_RESUME_FILENAME : null,
  )

  function currentUserId() {
    const id = user.value?.id
    return typeof id === "number" || typeof id === "string" ? id : null
  }

  function publishAttachment(url: string | null) {
    const id = currentUserId()
    if (id == null) return
    commitLocalAttachment(id, url)
    patchUser({
      resume_attachment: url,
    })
    if (user.value && "resume_attachment_name" in user.value) {
      delete user.value.resume_attachment_name
    }
  }

  async function ensureCsrfCookie() {
    if (readXsrfToken()) return
    const origin = new URL(String(config.public.apiBase)).origin
    await fetch(`${origin}/sanctum/csrf-cookie`, { credentials: "include" })
  }

  function sendFile(file: File, generation: number) {
    const xhr = new XMLHttpRequest()
    activeXhr.value = xhr
    let sent = false

    return new Promise<UploadPayload>((resolve, reject) => {
      xhr.upload.onprogress = (event) => {
        if (generation !== uploadGeneration || !event.lengthComputable || event.total <= 0) {
          return
        }
        progress.value = Math.min(99, Math.round((event.loaded / event.total) * 99))
      }

      xhr.onabort = () => {
        reject(new ResumeUploadCancelled(sent))
      }

      xhr.onerror = () => {
        reject(new Error("network"))
      }

      xhr.onload = () => {
        let body: { data?: UploadPayload; message?: string; errors?: unknown } | null = null
        try {
          body = xhr.responseText ? JSON.parse(xhr.responseText) : null
        } catch {
          body = null
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(body?.data ?? {})
          return
        }

        reject({
          status: xhr.status,
          data: body,
          message: body?.message,
        })
      }

      void ensureCsrfCookie()
        .then(() => {
          if (cancelRequested || generation !== uploadGeneration || activeXhr.value !== xhr) {
            reject(new ResumeUploadCancelled(false))
            return
          }

          xhr.open("POST", `${config.public.apiBase}/cv/resume-attachment`)
          xhr.withCredentials = true
          xhr.setRequestHeader("Accept", "application/json")
          xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest")
          const token = readXsrfToken()
          if (token) xhr.setRequestHeader("X-XSRF-TOKEN", token)

          const body = new FormData()
          body.append("resume_attachment", file, file.name)
          sent = true
          xhr.send(body)
        })
        .catch(() => {
          reject(new Error("network"))
        })
    })
  }

  async function reconcileCancelledUpload(baselineUrl: string | null, generation: number) {
    const startedRevision = attachmentRevision()
    const waits = [0, 400, 900]
    let failures = 0

    for (let attempt = 0; attempt < waits.length; attempt += 1) {
      if (attempt > 0) await delay(waits[attempt]!)
      if (generation !== uploadGeneration || attachmentRevision() !== startedRevision) return

      try {
        const result = await api.get<ApiResponse<Record<string, unknown>>>("/user")
        if (generation !== uploadGeneration || attachmentRevision() !== startedRevision) return

        const attachment = attachmentFromPayload(result)
        if (!attachment) {
          failures += 1
          continue
        }

        const changed = attachment.resume_attachment !== baselineUrl
        const empty = !attachment.resume_attachment

        if (changed && !empty) {
          publishAttachment(attachment.resume_attachment)
          errorKind.value = null
          return
        }
      } catch {
        failures += 1
      }
    }

    if (failures === waits.length && generation === uploadGeneration) {
      errorKind.value = "failure"
      $toast.error("بارگذاری فایل ناموفق بود")
    }
  }

  async function upload(file: File) {
    const problem = classifyResumeFile(file)
    if (problem) {
      errorKind.value = problem
      $toast.error(resumeFileErrorMessage(problem))
      return
    }

    const id = currentUserId()
    if (id == null) return

    const generation = ++uploadGeneration
    cancelRequested = false
    errorKind.value = null
    uploading.value = true
    progress.value = 0
    pendingName.value = PERSONAL_RESUME_FILENAME
    const baselineUrl = attachmentUrl.value

    try {
      const saved = await sendFile(file, generation)
      if (generation !== uploadGeneration) return
      const savedUrl = saved.resume_attachment
      publishAttachment(typeof savedUrl === "string" && savedUrl.trim() ? savedUrl.trim() : null)
      errorKind.value = null
      $toast.success("فایل ضمیمه بارگزاری شد")
    } catch (error) {
      if (generation !== uploadGeneration) return
      if (error instanceof ResumeUploadCancelled) {
        if (error.sent) await reconcileCancelledUpload(baselineUrl, generation)
        return
      }

      const message = getApiErrorMessage(error, "بارگذاری فایل ناموفق بود")
      const kind = classifyUploadFailure(message)
      errorKind.value = kind
      $toast.error(kind === "failure" ? "بارگذاری فایل ناموفق بود" : resumeFileErrorMessage(kind))
    } finally {
      if (generation === uploadGeneration) {
        uploading.value = false
        progress.value = 0
        pendingName.value = null
        activeXhr.value = null
      }
    }
  }

  function cancelUpload() {
    if (!uploading.value && !activeXhr.value) return
    cancelRequested = true
    uploading.value = false
    progress.value = 0
    pendingName.value = null
    const xhr = activeXhr.value
    if (xhr && xhr.readyState !== XMLHttpRequest.UNSENT) xhr.abort()
  }

  async function remove() {
    try {
      await api.delete("/cv/resume-attachment")
      publishAttachment(null)
      errorKind.value = null
    } catch (error) {
      $toast.error(getApiErrorMessage(error, "حذف فایل ناموفق بود"))
    }
  }

  function clearError() {
    errorKind.value = null
  }

  async function ensureKnown() {
    if (currentUserId() == null) return
    if (user.value && Object.prototype.hasOwnProperty.call(user.value, "resume_attachment")) {
      return
    }
    await refreshUser()
  }

  return {
    attachmentUrl,
    attachmentName,
    hasAttachment,
    uploading,
    progress,
    pendingName,
    errorKind,
    upload,
    cancelUpload,
    remove,
    clearError,
    ensureKnown,
    snapshot: currentAttachmentSnapshot,
  }
}
