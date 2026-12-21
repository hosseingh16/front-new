<template>
  <div ref="rootRef" class="mt-4">
    <div v-if="submitted" class="rounded-lg bg-[#F7F7F7] p-2">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0 text-right">
          <p class="truncate text-sm leading-[1.7] text-text-secondary">
            {{ submittedName }}
          </p>
          <p class="text-sm leading-[1.7] text-text-secondary">رزومه ارسال شده است</p>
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

      <button
        type="button"
        class="btn btn-brand-primary mt-4 w-full"
        :disabled="submitDisabled"
        @click="submit"
      >
        {{ submitting ? "در حال ارسال" : "ارسال رزومه" }}
        <Icon name="lucide:chevron-left" size="24" />
      </button>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Ad } from "~/types/ad"
import sentArt from "~/assets/images/jobs/resume-sent.svg?url"
import ResumeAttachmentField from "~/components/resume/ResumeAttachmentField.vue"
import { useResumeAttachment } from "~/composables/useResumeAttachment"
import { isResumeBasicInfoComplete, isResumeBasicInfoRequiredError } from "~/utils/api-error"
import { PERSONAL_RESUME_FILENAME } from "~/utils/resume-file"

const props = defineProps<{
  ad: Ad
}>()

const emit = defineEmits<{
  applied: []
  incomplete: []
  login: []
}>()

const { isAuthenticated } = useSanctumAuth()
const { user, ensureFullProfile } = useCurrentUser()
const { ensureRoleForAction } = useRoleGate()
const { applyToAd, loading: submitting } = useApplyToAd()
const { hasAttachment, uploading, ensureKnown } = useResumeAttachment()

const rootRef = ref<HTMLElement | null>(null)
const source = ref<"hihesab" | "attachment">("hihesab")
const resumeAfterLogin = ref(false)

const submitted = computed(() => Boolean(props.ad.has_applied))
const hihesabReady = computed(() => isResumeBasicInfoComplete(user.value))
const submittedName = computed(() => {
  if (props.ad.my_application?.resume_source === "attachment") {
    return PERSONAL_RESUME_FILENAME
  }
  return "رزومه های‌حساب"
})
const submittedHref = computed(() => {
  if (props.ad.my_application?.resume_source === "attachment") {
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

watch(
  () => props.ad.id,
  () => {
    source.value = "hihesab"
  },
)

onMounted(() => {
  if (!isAuthenticated.value) return
  void ensureKnown()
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

    await applyToAd(props.ad.id, { resumeSource: source.value })
    emit("applied")
  } catch (error) {
    if (source.value === "hihesab" && isResumeBasicInfoRequiredError(error)) {
      emit("incomplete")
    }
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
