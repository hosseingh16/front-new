<template>
  <DaisyCard class="auth-card w-full max-w-[1052px]">
    <AuthBrand to="/" />

    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center">
        <AuthBackButton @click="goBack" />
        <img
          src="/images/3-3.png"
          width="54"
          class="ms-auto min-[560px]:hidden"
        />
        <span class="hidden min-[560px]:block w-6 shrink-0" />
      </div>

      <h1 class="auth-title">نوع آگهی:</h1>
      <div class="flex items-center gap-1">
        <img
          src="/images/auth/icon-hint.svg"
          width="20"
          height="20"
          alt=""
          class="shrink-0"
        />
        <span class="auth-note"
          >برای ایجاد آگهی، باید سازمان یا نماینده سازمان باشید.</span
        >
      </div>

      <div class="grid grid-cols-1 gap-4 min-[1052px]:grid-cols-3">
        <div
          v-for="item in items"
          :key="item.employmentType"
          class="auth-choice flex cursor-pointer flex-row items-center px-1 py-4 min-[1052px]:flex-col min-[1052px]:p-6"
          :class="{ 'pointer-events-none opacity-60': pendingType !== null }"
          @click="goCreate(item.employmentType)"
        >
          <NuxtImg
            :src="`/images/${item.image}`"
            class="h-32 w-32 min-[1052px]:h-50 min-[1052px]:w-50"
          />
          <div class="min-[1052px]:text-center">
            <p class="font-yb-bold text-lg text-brand-text sm:text-xl min-[1052px]:-mt-10">
              {{ item.title }}
            </p>
            <p class="my-2 leading-7 text-brand-text-tertiary max-[1052px]:text-sm">
              {{ item.description }}
            </p>
            <button
              type="button"
              class="auth-choice-btn btn inline-flex h-10 items-center justify-center gap-1"
              :disabled="pendingType !== null"
              @click.stop="goCreate(item.employmentType)"
            >
              <span
                v-if="pendingType === item.employmentType"
                class="loading loading-spinner loading-sm"
              />
              <template v-else>
                <span :class="`icon-${item.icon}`" class="text-2xl text-inherit"></span>
                <span class="max-[450px]:text-xs">{{ item.buttonText }}</span>
              </template>
            </button>
          </div>
        </div>
      </div>
    </div>
  </DaisyCard>
</template>

<script setup lang="ts">
import AuthBackButton from "~/features/account/components/AuthBackButton.vue";
import AuthBrand from "~/features/account/components/AuthBrand.vue";
import type { DirectionT } from "../types";
import { buildEnteringRoute } from "~/utils/entering-route";
import { paths } from "~/routes";

const props = defineProps<{
  step: number;
}>();

const emits = defineEmits<{
  (e: "onChangeStep", step: number): void;
  (e: "onChangeDirection", step: DirectionT): void;
}>();

const items = [
  {
    image: "request-type-1.png",
    title: "آگهی تمام‌وقت",
    description: "استخدام نیروی تمام‌وقت برای همکاری بلندمدت و پایدار.",
    icon: "bag-1",
    buttonText: "ایجاد آگهی تمام‌وقت",
    employmentType: "full_time",
  },
  {
    image: "request-type-5.png",
    title: "آگهی نیمه‌وقت",
    description: "جذب نیروی نیمه‌وقت برای همکاری منعطف و پاره‌وقت.",
    icon: "bag-1",
    buttonText: "ایجاد آگهی نیمه‌وقت",
    employmentType: "part_time",
  },
  {
    image: "request-type-6.png",
    title: "پروژه حسابداری",
    description: "تعریف پروژه مشخص و دریافت رزومه از متخصصان پروژه.",
    icon: "bag-1",
    buttonText: "ایجاد پروژه",
    employmentType: "project_based",
  },
];

const pendingType = ref<string | null>(null);

function goBack() {
  emits("onChangeDirection", "back");
  emits("onChangeStep", props.step - 1);
}

async function goCreate(employmentType: string) {
  if (pendingType.value) return;

  pendingType.value = employmentType;
  try {
    if (employmentType === "project_based") {
      await navigateTo(
        buildEnteringRoute({
          to: paths.employer.projectsCreate,
        }),
      );
      return;
    }

    await navigateTo(
      buildEnteringRoute({
        to: paths.employer.adsCreate,
        query: { employment_type: employmentType },
      }),
    );
  } catch {
    pendingType.value = null;
  }
}
</script>
