<template>
  <dialog ref="dialogRef" class="modal" @click="onBackdropClick">
    <div class="auth-ui modal-box w-full max-w-105 rounded-brand-2xl bg-surface-card p-6">
      <AuthBrand />

      <div class="mt-4 flex items-start justify-between gap-3">
        <h2 class="font-yb-bold text-base leading-[1.7] text-brand-text">
          {{ stepTitle }}
        </h2>
        <button
          type="button"
          class="shrink-0 cursor-pointer text-brand-text-tertiary hover:text-brand-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          aria-label="بستن"
          @click="closeModal"
        >
          <icons-close color="#484848" class="h-7 w-7" />
        </button>
      </div>

      <!-- Step 1: phone -->
      <form v-if="step === 'phone'" class="mt-4" @submit="onSubmitPhone">
        <p class="auth-help mb-2">
          لطفا شماره موبایل خود را وارد کنید
        </p>
        <div class="auth-field">
          <m-form-input
            name="mobile"
            placeholder="شماره تلفن همراه را وارد کنید"
            english-digits
          >
            <template #prefix>
              <img
                src="/images/auth/icon-smartphone.svg"
                width="24"
                height="24"
                alt=""
              />
            </template>
          </m-form-input>
        </div>

        <button
          type="submit"
          class="auth-submit btn mt-3 flex h-10 w-full items-center justify-center gap-brand-2xs"
          :class="phoneValid && !authLoading ? 'auth-submit-ready' : 'btn-disabled'"
          :disabled="!phoneValid || authLoading"
        >
          <span v-if="authLoading" class="loading loading-spinner loading-sm" />
          <img
            v-else
            src="/images/auth/icon-user.svg"
            width="24"
            height="24"
            alt=""
            class="auth-user-icon"
          />
          <span>ورود یا ثبت نام</span>
        </button>
      </form>

      <!-- Step 2: OTP -->
      <div v-else class="mt-4">
        <p class="auth-help">
          کد تایید برای شماره
          <button
            type="button"
            class="auth-link underline underline-offset-4"
            @click="goBackToPhone"
          >
            {{ displayMobile }}
          </button>
          پیامک شد
        </p>

        <form class="mt-3" @submit.prevent="onSubmitOtp()">
          <OtpInput v-model="otpDigits" @complete="onSubmitOtp" />

          <div class="mt-3 flex flex-col items-end gap-2">
            <button
              v-if="showResendButton"
              type="button"
              class="auth-text-btn btn h-8 gap-1 px-3"
              @click="onResend"
            >
              <Icon name="lucide:refresh-cw" class="text-current" />
              <span class="text-sm">ارسال مجدد کد</span>
            </button>
            <div
              v-else-if="showResendCountdown"
              class="inline-flex min-h-8 items-center gap-1 rounded-brand-lg bg-brand-primary-8 px-3 py-1 text-sm leading-6 text-brand-primary"
              aria-live="polite"
            >
              <Icon name="lucide:refresh-cw" class="shrink-0 text-current" />
              <span>ارسال مجدد تا {{ persianRemaining }} ثانیه دیگر</span>
            </div>

            <button
              type="button"
              class="auth-text-btn btn h-8 px-2"
              :disabled="isVoiceInactive"
              @click="onVoice"
            >
              <Icon name="lucide:phone" class="text-current" />
              <span class="text-sm">{{ voiceLabel }}</span>
            </button>
          </div>

          <button
            type="submit"
            class="auth-submit btn mt-3 flex h-10 w-full items-center justify-center gap-brand-2xs"
            :class="otpReady && !busy ? 'auth-submit-ready' : 'btn-disabled'"
            :disabled="!otpReady || busy"
          >
            <span v-if="busy" class="loading loading-spinner loading-sm" />
            <template v-else>
              <Icon v-if="!otpReady" name="svg:user-plus" size="24" />
              <Icon v-else name="svg:user-plus-white" size="24" />
            </template>
            <span>ورود یا ثبت نام</span>
          </button>
        </form>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { useForm } from "vee-validate";
import * as Yup from "yup";
import OtpInput from "~/features/account/components/OtpInput.vue";
import AuthBrand from "~/features/account/components/AuthBrand.vue";
import { toPersianDigits } from "~/composables/useCountUp";
import {
  createEmptyOtpDigits,
  otpCompletePattern,
} from "~/configs/settings-defaults";
import { iranMobileSchema } from "~/utils/iran-mobile";
import {
  isResumeBasicInfoComplete,
  isResumeBasicInfoRequiredError,
} from "~/utils/api-error";

const props = withDefaults(
  defineProps<{
    adId?: string | number;
    projectId?: string | number;
    applyOnLogin?: boolean;
  }>(),
  {
    adId: "",
    projectId: "",
    applyOnLogin: true,
  },
);

const emit = defineEmits<{
  (e: "applied"): void;
  /** Login/OTP succeeded but apply failed — parent should still update UI. */
  (e: "apply-failed"): void;
  /** Logged in, but the user has no complete resume to send. */
  (e: "resume-incomplete"): void;
  (e: "authenticated"): void;
}>();

const { otpLength, otpVoiceDelaySeconds } = useSettings();

const dialogRef = ref<HTMLDialogElement | null>(null);
const step = ref<"phone" | "otp">("phone");
const otpDigits = ref(createEmptyOtpDigits());
const applying = ref(false);

// Driven by what the server reported on the last OTP response, so closing and
// reopening the modal mid-cooldown resumes the real countdown. A rate-limited
// send only stretches this countdown; saying so is left to the toast.
const { resendRemaining, canResend, sinceSent } = useOtpCountdown();

const {
  mobile,
  loading: authLoading,
  requestOtp,
  requestOtpViaVoice,
  verifyOtp,
  loginWithMobile,
  voiceSent,
  reset: resetAuth,
} = useAccountAuth();

const { applyToAd, loading: applyAdLoading } = useApplyToAd();
const { applyToProject, loading: applyProjectLoading } = useApplyToProject();
const { user, ensureFullProfile } = useCurrentUser();
const { ensureRoleForAction } = useRoleGate();
const applyLoading = computed(
  () => applyAdLoading.value || applyProjectLoading.value,
);

const phoneSchema = Yup.object({
  mobile: iranMobileSchema(),
});

const { handleSubmit, meta, setValues, resetForm } = useForm<
  Yup.InferType<typeof phoneSchema>
>({
  validationSchema: phoneSchema,
});

const phoneValid = computed(() => meta.value.valid);
const otpReady = computed(() => otpDigits.value.every((d) => d !== ""));
const busy = computed(
  () => authLoading.value || applying.value || applyLoading.value,
);
const voiceRemaining = computed(() =>
  sinceSent.value === null
    ? otpVoiceDelaySeconds.value
    : Math.max(0, otpVoiceDelaySeconds.value - sinceSent.value),
);
// Nothing sent yet means there is no code to read out over the phone.
const voiceAvailable = computed(
  () => sinceSent.value !== null && voiceRemaining.value <= 0,
);

const displayMobile = computed(() => {
  const phone = mobile.value || "";
  return phone.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
});

const persianRemaining = computed(() => toPersianDigits(resendRemaining.value));
const hasActiveCode = computed(() => sinceSent.value !== null);
const showResendButton = computed(
  () => hasActiveCode.value && canResend.value && !busy.value,
);
const showResendCountdown = computed(
  () => hasActiveCode.value && !canResend.value && !busy.value,
);
const persianVoiceRemaining = computed(() =>
  toPersianDigits(voiceRemaining.value),
);
const voiceLabel = computed(() => {
  if (voiceSent.value) return "تماس صوتی ارسال شد";
  if (!voiceAvailable.value) {
    return `دریافت کد با تماس تا ${persianVoiceRemaining.value} ثانیه دیگر`;
  }
  return "دریافت کد با تماس";
});
const isVoiceInactive = computed(
  () => authLoading.value || voiceSent.value || !voiceAvailable.value,
);

const stepTitle = computed(() => {
  if (step.value === "otp") {
    return "برای ادامه، شماره موبایل خود را تایید کنید";
  }

  return props.projectId
    ? "برای ارسال درخواست پروژه، شماره موبایل خود را وارد کنید"
    : "برای ارسال درخواست شغلی، شماره موبایل خود را وارد کنید";
});

function emptyOtp() {
  return createEmptyOtpDigits(otpLength.value);
}

function isCompleteOtp(value: string) {
  return otpCompletePattern(otpLength.value).test(value);
}

function resetLocalState() {
  step.value = "phone";
  otpDigits.value = emptyOtp();
  applying.value = false;
  resetForm();
}

function showModal() {
  resetLocalState();
  dialogRef.value?.showModal();
}

function closeModal() {
  dialogRef.value?.close();
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    closeModal();
  }
}

function goBackToPhone() {
  step.value = "phone";
  otpDigits.value = emptyOtp();
  if (mobile.value) setValues({ mobile: mobile.value });
}

const onSubmitPhone = handleSubmit(async (data) => {
  await requestOtp(data.mobile);
  step.value = "otp";
  otpDigits.value = emptyOtp();
});

async function onResend() {
  if (!showResendButton.value || !mobile.value) return;
  otpDigits.value = emptyOtp();
  await requestOtp(mobile.value);
}

async function onVoice() {
  await requestOtpViaVoice();
}

async function onSubmitOtp(otpFromEvent?: string | Event) {
  if (busy.value) return;

  const otp =
    typeof otpFromEvent === "string" && isCompleteOtp(otpFromEvent)
      ? otpFromEvent
      : otpDigits.value.join("");

  if (!isCompleteOtp(otp)) return;

  if (typeof otpFromEvent === "string") {
    otpDigits.value = otp.split("");
  }

  applying.value = true;
  try {
    await verifyOtp(otp);
    await loginWithMobile(undefined, false);

    if (!props.applyOnLogin) {
      closeModal();
      resetAuth();
      resetLocalState();
      emit("authenticated");
      return;
    }

    let applySucceeded = true;
    let resumeIncomplete = false;
    const targetId = props.projectId || props.adId;
    if (targetId) {
      try {
        const assigned = await ensureRoleForAction("job_seeker");
        if (!assigned) {
          applySucceeded = false;
        } else {
          await ensureFullProfile();
          if (!isResumeBasicInfoComplete(user.value)) {
            applySucceeded = false;
            resumeIncomplete = true;
          } else if (props.projectId) {
            await applyToProject(props.projectId);
          } else {
            await applyToAd(props.adId);
          }
        }
      } catch (err) {
        applySucceeded = false;
        resumeIncomplete = isResumeBasicInfoRequiredError(err);
      }
    }

    closeModal();
    resetAuth();
    resetLocalState();

    if (applySucceeded) {
      emit("applied");
    } else if (resumeIncomplete) {
      emit("resume-incomplete");
    } else {
      emit("apply-failed");
    }
  } catch {
    // OTP / login errors toasted in composables — keep modal open
  } finally {
    applying.value = false;
  }
}

defineExpose({
  showModal,
  closeModal,
});
</script>

<style src="~/features/account/auth-ui.css"></style>
