<template>
  <DaisyCard class="auth-card w-full 600:w-[560px]">
    <AuthBrand to="/" />

    <div class="flex w-full flex-col gap-3">
      <AuthBackButton @click="emits('onChangeStep')" />

      <h1 class="auth-title">ورود به حساب کاربری</h1>

      <div v-if="mode === 'fixedPassword'" class="auth-field">
        <m-text-field
          v-model="password"
          label="رمز عبور:"
          placeholder="رمز عبور را وارد کنید"
          :type="showPass ? 'text' : 'password'"
        >
          <template #prefix><Icon name="svg:lock" size="24" /></template>
          <template #suffix>
            <Icon
              :name="showPass ? 'lucide:eye-off' : 'lucide:eye'"
              size="24"
              class="cursor-pointer text-brand-text-tertiary"
              @click="showPass = !showPass"
            />
          </template>
        </m-text-field>
      </div>
      <SignInOtp
        v-else
        v-model="code"
        :mobile
        :loading
        :voice-disabled="voiceDisabled"
        @resend="emits('resend')"
        @voice="emits('voice')"
        @complete="onOtpComplete"
      />

      <div class="flex flex-col gap-2 600:flex-row 600:items-center 600:justify-between">
        <PasswordButton :mode @on-change-mode="mode = $event" />
        <button
          type="button"
          class="auth-submit btn flex h-10 w-full items-center justify-center gap-brand-2xs 600:w-auto 600:min-w-40 600:flex-1"
          :class="{
            'auth-submit-ready': buttonEnabled && !loading,
            'btn-disabled': !buttonEnabled || loading,
          }"
          :disabled="!buttonEnabled || loading"
          @click="onSubmit"
        >
          <span v-if="loading" class="loading loading-spinner loading-sm" />
          <Icon v-else name="svg:user-1" size="24" class="auth-user-icon" />
          <span>ورود به حساب کاربری</span>
        </button>
      </div>
    </div>
  </DaisyCard>
</template>

<script setup lang="ts">
import AuthBackButton from "~/features/account/components/AuthBackButton.vue";
import AuthBrand from "~/features/account/components/AuthBrand.vue";
import PasswordButton from "~/features/account/components/PasswordButton.vue";
import SignInOtp from "~/features/account/components/SignInOtp.vue";
import type { PasswordButtonT } from "~/features/account/types";

const props = defineProps<{
  mobile?: string;
  loading?: boolean;
  voiceDisabled?: boolean;
}>();

const emits = defineEmits<{
  (e: "onChangeStep"): void;
  (e: "submitPassword", password: string): void;
  (e: "submitOtp", otp: string): void;
  (e: "resend"): void;
  (e: "voice"): void;
}>();

const showPass = ref(false);
const mode = ref<PasswordButtonT>("fixedPassword");
const password = ref("");
const code = ref(["", "", "", "", ""]);

const buttonEnabled = computed(
  () =>
    (mode.value === "fixedPassword" && password.value.length > 0) ||
    (mode.value === "otp" && code.value.every((digit) => digit !== "")),
);

function onSubmit() {
  if (!buttonEnabled.value || props.loading) return;

  if (mode.value === "fixedPassword") {
    emits("submitPassword", password.value);
    return;
  }

  emits("submitOtp", code.value.join(""));
}

function onOtpComplete(otp: string) {
  if (props.loading) return;
  emits("submitOtp", otp);
}
</script>
