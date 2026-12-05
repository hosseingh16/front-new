<template>
  <DaisyCard class="auth-card w-full 600:w-[560px]">
    <AuthBrand to="/" />

    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center">
        <AuthBackButton @click="goBack" />
        <img
          v-if="needsRegistration"
          src="/images/1-3.png"
          width="54"
          class="ms-auto min-[560px]:hidden"
        />
        <span
          v-if="needsRegistration"
          class="hidden min-[560px]:block w-6 shrink-0"
        />
      </div>

      <h1 class="auth-title">احراز هویت</h1>

      <p class="auth-help">
        کد تایید برای شماره
        <span class="text-brand-text">{{ displayMobile }}</span>
        پیامک شد
      </p>
      <OtpButton
        :loading
        :voice-disabled="voiceSent"
        @resend="onResend"
        @voice="onVoice"
      />

      <form @submit.prevent="onSubmit">
        <OtpInput v-model="model" @complete="onSubmit" />

        <button
          type="submit"
          class="auth-submit btn mt-3 flex h-10 w-full items-center justify-center gap-brand-2xs"
          :class="!buttonEnabled || loading ? 'btn-disabled' : 'auth-submit-ready'"
          :disabled="!buttonEnabled || loading"
        >
          <span v-if="loading" class="loading loading-spinner loading-sm" />
          <template v-else>
            <Icon v-if="!buttonEnabled" name="svg:user-plus" size="24" />
            <Icon v-else name="svg:user-plus-white" size="24" />
          </template>
          <span>{{ loading ? "در حال تایید..." : "ادامه" }}</span>
        </button>
      </form>
    </div>
  </DaisyCard>
</template>

<script setup lang="ts">
import AuthBackButton from "~/features/account/components/AuthBackButton.vue";
import AuthBrand from "~/features/account/components/AuthBrand.vue";
import OtpButton from "~/features/account/components/OtpButton.vue";
import OtpInput from "~/features/account/components/OtpInput.vue";
import type { DirectionT } from "../types";
import type { AuthUserStatus } from "~/composables/useAccountAuth";

const model = defineModel({ default: ["", "", "", "", ""] });

const props = defineProps<{
  step: number;
  mobile?: string;
}>();

const emit = defineEmits<{
  (e: "onChangeStep", step: number): void;
  (e: "onChangeDirection", step: DirectionT): void;
  (e: "verified", status: AuthUserStatus): void;
}>();

const {
  mobile,
  verifyOtp,
  requestOtp,
  requestOtpViaVoice,
  loginWithMobile,
  loading,
  voiceSent,
  needsRegistration,
} = useAccountAuth();

const displayMobile = computed(() => props.mobile || mobile.value || "—");
const buttonEnabled = computed(() => model.value.every((x) => x !== ""));

function goBack() {
  emit("onChangeDirection", "back");
  emit("onChangeStep", props.step > 3 ? props.step - 1 : 1);
}

async function onResend() {
  const phone = props.mobile || mobile.value;
  if (!phone) return;
  model.value = ["", "", "", "", ""];
  await requestOtp(phone);
}

async function onVoice() {
  await requestOtpViaVoice();
}

/** Accepts OTP string from @complete, or reads model on form submit / button click. */
async function onSubmit(otpFromEvent?: string | Event) {
  if (loading.value) return;

  const otp =
    typeof otpFromEvent === "string" && /^\d{5}$/.test(otpFromEvent)
      ? otpFromEvent
      : model.value.join("");

  if (!/^\d{5}$/.test(otp)) return;

  if (typeof otpFromEvent === "string") {
    model.value = otp.split("");
  }

  const res = await verifyOtp(otp);

  if (res.status === "existing_user" && res.has_role !== false) {
    await loginWithMobile(undefined, true);
    return;
  }

  emit("onChangeDirection", "forward");
  emit("verified", res.status);
  emit("onChangeStep", props.step + 1);
}
</script>
