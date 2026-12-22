<template>
  <div ref="rootRef" class="mt-4">
    <div v-if="submitted" class="rounded-lg bg-[#F7F7F7] p-2">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0 text-right">
          <p
            v-if="submittedName"
            class="truncate text-sm leading-[1.7] text-text-secondary"
          >
            {{ submittedName }}
          </p>
          <p class="text-sm leading-[1.7] text-text-secondary">رزومه شما ارسال شده است</p>
        </div>
        <img :src="sentArt" alt="" class="size-12 shrink-0" />
      </div>
      <a
        v-if="submittedHref"
        :href="submittedHref"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-1 flex items-center justify-end gap-1 text-[13px] font-semibold leading-[1.7] text-[#007DA8]"
      >
        مشاهده فایل
        <Icon name="lucide:chevron-left" size="16" />
      </a>
    </div>

    <template v-else>
      <div class="mb-3 flex items-center justify-start gap-1">
        <span class="h-1 w-2 shrink-0 rounded-full bg-[#00B0E0]" aria-hidden="true" />
        <h3 class="text-base font-semibold leading-[1.7] text-text-primay">ارسال رزومه</h3>
      </div>

      <div class="space-y-3">
        <div
          class="flex items-center gap-2 rounded-lg"
          :class="source === 'hihesab' ? 'bg-[#E6F8FC80] p-2' : ''"
        >
          <button
            type="button"
            class="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full border"
            :class="source === 'hihesab' ? 'border-[#00B0E0] bg-[#00B0E0]' : 'border-[#CCCCCC] bg-white'"
            role="radio"
            aria-label="رزومه های‌حساب"
            :aria-checked="source === 'hihesab'"
            @click="source = 'hihesab'"
          >
            <span v-if="source === 'hihesab'" class="size-2.5 rounded-full bg-white" />
          </button>
          <button
            type="button"
            class="min-w-0 flex-1 text-right"
            role="radio"
            :aria-checked="source === 'hihesab'"
            @click="source = 'hihesab'"
          >
            <span class="block text-sm leading-[1.7] text-text-primary">رزومه های‌حساب</span>
            <span
              v-if="hihesabReady"
              class="block text-[13px] leading-[1.7] text-[#00B0E0]"
            >
              مشاهده و ویرایش رزومه
            </span>
            <template v-else>
              <span class="block text-[13px] leading-[1.7] text-text-passive">
                هنوز رزومه ای نساختید
              </span>
              <NuxtLink
                to="/dashboard/cv"
                class="mt-1 block text-[13px] leading-[1.7] text-[#00B0E0]"
                @click.stop
              >
                + ساخت رزومه
              </NuxtLink>
            </template>
          </button>
          <button
            type="button"
            class="flex size-5 shrink-0 cursor-pointer items-center justify-center text-[#00B0E0]"
            aria-label="مشاهده رزومه های‌حساب"
            @click="openHihesabResume"
          >
            <Icon name="lucide:eye" size="20" />
          </button>
        </div>

        <div>
          <button
            type="button"
            class="flex w-full items-center gap-3 text-right"
            role="radio"
            aria-label="رزومه شخصی"
            :aria-checked="source === 'attachment'"
            @click="source = 'attachment'"
          >
            <span
              class="flex size-6 shrink-0 items-center justify-center rounded-full border"
              :class="source === 'attachment' ? 'border-[#00B0E0] bg-[#00B0E0]' : 'border-[#CCCCCC] bg-white'"
            >
              <span v-if="source === 'attachment'" class="size-2.5 rounded-full bg-white" />
            </span>
            <span class="min-w-0 flex-1 text-sm leading-[1.7] text-text-primary">رزومه شخصی</span>
          </button>
          <ResumeAttachmentField
            v-if="source === 'attachment'"
            class="mt-2"
            @login-required="requestLogin(false)"
          />
        </div>
      </div>
    </template>

    <Teleport to="body" :disabled="!isCompact">
      <div
        :class="
          isCompact
            ? [
                'fixed inset-x-0 z-40 border-t border-gray-default bg-white px-4 py-4',
                aboveBottomNav ? 'bottom-18' : 'bottom-0',
              ]
            : 'mt-4'
        "
      >
        <button
          v-if="!submitted"
          type="button"
          class="btn btn-brand-primary w-full"
          :disabled="submitDisabled"
          @click="submit"
        >
          {{ submitting ? "در حال ارسال" : "ارسال رزومه" }}
          <Icon name="lucide:chevron-left" size="24" />
        </button>

        <button
          v-else-if="canCancel"
          type="button"
          class="flex w-full cursor-pointer items-center justify-center gap-1 bg-[#EF403514] font-semibold leading-[1.7] text-[#EF4035] disabled:cursor-not-allowed disabled:opacity-60"
          :class="
            isCompact
              ? 'h-8 rounded-md px-3 text-sm'
              : 'h-10 rounded-lg px-4 text-base'
          "
          :disabled="cancelling || !applicationId"
          @click="cancel"
        >
          {{ cancelling ? "در حال لغو" : "لغو ارسال رزومه" }}
          <Icon name="svg:x-danger" :size="isCompact ? 20 : 24" />
        </button>

        <div
          v-else
          class="flex w-full items-center justify-center gap-1 px-4"
          :class="isCompact ? 'h-8 rounded-lg' : 'h-10 rounded-lg'"
        >
          <p
            class="font-semibold leading-[1.7] text-[#484848]"
            :class="isCompact ? 'text-sm' : 'text-base'"
          >
            قبلا رزومه ارسال کرده اید
          </p>
          <Icon name="svg:badge-info" :size="isCompact ? 20 : 24" />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import type { Ad } from "~/types/ad"
import sentArt from "~/assets/images/jobs/resume-sent.svg?url"
import ResumeAttachmentField from "~/components/resume/ResumeAttachmentField.vue"
import { useResumeAttachment } from "~/composables/useResumeAttachment"
import { isResumeBasicInfoComplete, isResumeBasicInfoRequiredError } from "~/utils/api-error"

const CANCEL_WINDOW_MS = 5 * 60 * 1000

const props = defineProps<{
  ad: Ad
}>()

const emit = defineEmits<{
  applied: [application: Ad["my_application"]]
  cancelled: []
  incomplete: []
  login: []
}>()

const { isAuthenticated } = useSanctumAuth()
const { user, ensureFullProfile } = useCurrentUser()
const { ensureRoleForAction, needsRoleSelection } = useRoleGate()
const { applyToAd, cancelApplication, loading: submitting, cancelling } = useApplyToAd()
const { hasAttachment, uploading, ensureKnown } = useResumeAttachment()

const rootRef = ref<HTMLElement | null>(null)
const source = ref<"hihesab" | "attachment">("hihesab")
const resumeAfterLogin = ref(false)
const isCompact = ref(false)
const now = ref(Date.now())
const localApplication = ref<Ad["my_application"]>(null)

const submitted = computed(() => Boolean(props.ad.has_applied))
const hihesabReady = computed(() => isResumeBasicInfoComplete(user.value))
const aboveBottomNav = computed(
  () => isAuthenticated.value && !needsRoleSelection.value,
)
const application = computed(
  () => props.ad.my_application ?? localApplication.value ?? null,
)
const applicationId = computed(() => application.value?.id ?? null)
const submittedName = computed(() => {
  if (application.value?.resume_source === "attachment") {
    return null
  }
  return "رزومه های‌حساب"
})
const submittedHref = computed(() => {
  if (application.value?.resume_source === "attachment") {
    const url = user.value?.resume_attachment
    return typeof url === "string" && url.trim() ? url : null
  }
  return "/dashboard/cv"
})
const submitDisabled = computed(
  () =>
    submitting.value ||
    uploading.value ||
    (source.value === "attachment" && !hasAttachment.value),
)
const appliedAtMs = computed(() => {
  const raw = application.value?.requested_at
  if (!raw) return null
  const parsed = Date.parse(raw)
  return Number.isNaN(parsed) ? null : parsed
})
const canCancel = computed(() => {
  if (!submitted.value || appliedAtMs.value == null) return false
  return now.value - appliedAtMs.value < CANCEL_WINDOW_MS
})

watch(
  () => props.ad.id,
  () => {
    source.value = "hihesab"
    localApplication.value = null
  },
)

watch(
  () => props.ad.my_application,
  (value) => {
    if (value) localApplication.value = value
    if (!props.ad.has_applied) localApplication.value = null
  },
)

let clock: ReturnType<typeof setInterval> | null = null
let compactQuery: MediaQueryList | null = null

function syncCompact() {
  isCompact.value = Boolean(compactQuery?.matches)
}

onMounted(() => {
  compactQuery = window.matchMedia("(max-width: 1023px)")
  syncCompact()
  compactQuery.addEventListener("change", syncCompact)
  clock = setInterval(() => {
    now.value = Date.now()
  }, 1000)

  if (!isAuthenticated.value) return
  void ensureKnown()
})

onUnmounted(() => {
  compactQuery?.removeEventListener("change", syncCompact)
  if (clock) clearInterval(clock)
})

watch(isAuthenticated, (authenticated) => {
  if (authenticated) void ensureKnown()
})

function requestLogin(andSubmit = false) {
  resumeAfterLogin.value = andSubmit
  emit("login")
}

function openHihesabResume() {
  if (!isAuthenticated.value) {
    requestLogin(false)
    return
  }
  navigateTo("/dashboard/cv")
}

async function submit() {
  if (submitDisabled.value || props.ad.has_applied) return

  if (!isAuthenticated.value) {
    requestLogin(true)
    return
  }

  try {
    const assigned = await ensureRoleForAction("job_seeker")
    if (!assigned) return

    await ensureFullProfile()
    if (source.value === "hihesab" && !isResumeBasicInfoComplete(user.value)) {
      emit("incomplete")
      return
    }
    if (source.value === "attachment" && !hasAttachment.value) return

    const created = await applyToAd(props.ad.id, { resumeSource: source.value })
    const requestedAt =
      created?.requested_at || created?.created_at || new Date().toISOString()
    localApplication.value = created
      ? {
          id: created.id,
          resume_source: created.resume_source ?? source.value,
          resume_attachment_name: created.resume_attachment_name ?? null,
          requested_at: requestedAt,
        }
      : {
          id: 0,
          resume_source: source.value,
          requested_at: requestedAt,
        }
    now.value = Date.now()
    emit("applied", localApplication.value)
  } catch (error) {
    if (source.value === "hihesab" && isResumeBasicInfoRequiredError(error)) {
      emit("incomplete")
    }
  }
}

async function cancel() {
  if (!canCancel.value || cancelling.value || !applicationId.value) return

  try {
    await cancelApplication(applicationId.value)
    localApplication.value = null
    emit("cancelled")
  } catch {
    // Toast is handled in the composable.
  }
}

function focus() {
  rootRef.value?.scrollIntoView({ behavior: "smooth", block: "center" })
}

async function continueAfterLogin() {
  if (!resumeAfterLogin.value) return
  resumeAfterLogin.value = false
  await submit()
}

defineExpose({ submit, focus, continueAfterLogin })
</script>
