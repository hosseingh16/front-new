<template>
  <DaisyCard class="auth-card auth-card--fill w-full 600:w-[560px]">
    <AuthBrand to="/" />

    <form class="flex w-full flex-col gap-brand-xs" @submit="onSubmit">
      <h1 class="auth-title">ورود یا ثبت نام</h1>

      <div class="flex w-full flex-col gap-brand-xs">
        <label
          for="mobile"
          class="text-base leading-[1.7] text-brand-text-tertiary"
        >
          برای ورود یا ثبت نام، لطفا شماره تلفن همراه را وارد کنید:
        </label>

        <div class="auth-field">
          <m-form-input
            name="mobile"
            placeholder="شماره تلفن همراه را وارد کنید"
            english-digits
            autocomplete="tel"
            inputmode="tel"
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

        <p
          class="flex items-center gap-brand-2xs text-sm leading-[1.7] text-brand-text-passive"
        >
          <img
            src="/images/auth/icon-hint.svg"
            width="20"
            height="20"
            alt=""
            class="shrink-0"
          />
          <span>
            با ورود یا ثبت نام در های‌حساب،
            <NuxtLink
              to="/terms-and-conditions"
              class="text-brand-primary hover:text-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              شرایط و قوانین
            </NuxtLink>
            را می پذیرم.
          </span>
        </p>
      </div>

      <button
        id="btnSendMobile"
        class="auth-submit btn flex h-10 w-full items-center justify-center gap-brand-2xs"
        :class="
          meta.valid && !loading ? 'auth-submit-ready' : 'btn-disabled'
        "
        type="submit"
        :disabled="loading"
      >
        <span v-if="loading" class="loading loading-spinner loading-sm" />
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
  </DaisyCard>
</template>

<script setup lang="ts">
import AuthBrand from "~/features/account/components/AuthBrand.vue";
import { useForm } from "vee-validate";
import * as Yup from "yup";
import { iranMobileSchema } from "~/utils/iran-mobile";

const model = defineModel({ default: "" });

const emit = defineEmits<{
  (e: "onCompleted"): void;
}>();

const { requestOtp, loading } = useAccountAuth();

const formSchema = Yup.object({
  mobile: iranMobileSchema(),
});

const { handleSubmit, meta, setValues } = useForm<
  Yup.InferType<typeof formSchema>
>({
  validationSchema: formSchema,
});

const onSubmit = handleSubmit(async (data) => {
  await requestOtp(data.mobile);
  model.value = data.mobile;
  emit("onCompleted");
});

onMounted(() => {
  if (model.value) setValues({ mobile: model.value });
});
</script>
