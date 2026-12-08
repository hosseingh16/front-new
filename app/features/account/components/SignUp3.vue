<template>
  <DaisyCard class="auth-card auth-card--choices w-full max-w-[1052px]">
    <AuthBrand to="/" />

    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center">
        <AuthBackButton v-if="!forced" @click="goBack" />
        <span v-else class="hidden min-[560px]:block w-6 shrink-0" />
        <img src="/images/3-3.png" width="54" class="ms-auto min-[560px]:hidden" />
        <span class="hidden min-[560px]:block w-6 shrink-0" />
      </div>

      <h1 class="auth-title">نوع درخواست جدید:</h1>

      <div class="grid grid-cols-1 gap-3 min-[600px]:gap-4 min-[1052px]:grid-cols-3">
        <div
          v-for="item in items"
          :key="item.id"
          class="auth-choice flex h-full cursor-pointer flex-row items-center py-2.5 min-[600px]:py-4 min-[1052px]:flex-col min-[1052px]:p-6"
          :class="{ 'pointer-events-none opacity-60': pendingId !== null }"
          @click="onSelect(item)"
        >
          <NuxtImg
            :src="`/images/${item.image}`"
            class="h-32 w-32 shrink-0 min-[1052px]:h-50 min-[1052px]:w-50"
          />
          <div class="flex min-w-0 flex-1 flex-col px-5 min-[1052px]:w-full min-[1052px]:text-center">
            <p class="font-yb-bold text-lg text-brand-text sm:text-xl min-[1052px]:-mt-10">
              {{ item.title }}
            </p>
            <p class="my-1 leading-6 text-brand-text-tertiary max-[1052px]:text-sm min-[600px]:my-2 min-[600px]:leading-7">
              {{ item.description }}
            </p>
            <button
              type="button"
              class="auth-choice-btn btn mt-auto inline-flex h-10 items-center justify-center gap-1"
              :disabled="pendingId !== null"
              @click.stop="onSelect(item)"
            >
              <span
                v-if="pendingId === item.id"
                class="loading loading-spinner loading-sm"
              />
              <template v-else>
                <Icon
                  v-if="item.icon.includes(':')"
                  :name="item.icon"
                  size="24"
                  class="size-6 shrink-0 text-inherit"
                />
                <span
                  v-else
                  :class="`icon-${item.icon}`"
                  class="text-2xl leading-none text-inherit"
                ></span>
                <span>{{ item.buttonText }}</span>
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
import type { AccountRole, DirectionT } from "../types";
import { paths } from "~/routes";
import {
  buildEnteringRoute,
  enteringFromAuthQuery,
  firstQueryString,
} from "~/utils/entering-route";

const props = withDefaults(
  defineProps<{
    step: number;
    /** When true, no back / auto-nav — parent handles next step after selected. */
    forced?: boolean;
  }>(),
  { forced: false },
);

const emits = defineEmits<{
  (e: "onChangeStep", step: number): void;
  (e: "onChangeDirection", step: DirectionT): void;
  (e: "selected", role: AccountRole): void;
}>();

const { updateUserRole } = useAccountAuth();
const route = useRoute();
const pendingId = ref<string | null>(null);

type RequestTypeItem = {
  id: string;
  image: string;
  title: string;
  description: string;
  icon: string;
  buttonText: string;
  role: AccountRole;
  to?: string;
};

const items: RequestTypeItem[] = [
  {
    id: "employer",
    image: "request-type-1.png",
    title: "ایجاد آگهی",
    description:
      "آگهی استخدامی یا پروژه ایجاد کنید و نیروی موردنظر را جذب کنید.",
    icon: "bag-1",
    buttonText: "ایجاد آگهی",
    role: "employer",
    to: paths.employer.adsCreate,
  },
  {
    id: "jobs",
    image: "request-type-2.png",
    title: "فرصت‌های شغلی",
    description:
      "فرصت‌های شغلی را مشاهده کنید و رزومه خود را برای آن‌ها ارسال کنید.",
    icon: "bag-2",
    buttonText: "فرصت‌های شغلی",
    role: "job_seeker",
    to: "/dashboard/jobs",
  },
  {
    id: "cv",
    image: "request-type-3.png",
    title: "ساخت رزومه حسابداری",
    description: "ایجاد رزومه حرفه‌ای و ارسال آن برای کارفرما",
    icon: "lucide:clipboard-list",
    buttonText: "رزومه ساز",
    role: "job_seeker",
    to: "/dashboard/cv",
  },
];

function goBack() {
  emits("onChangeDirection", "back");
  emits("onChangeStep", props.step - 1);
}

async function onSelect(item: RequestTypeItem) {
  if (pendingId.value) return;

  pendingId.value = item.id;
  try {
    if (item.role === "employer" && !props.forced) {
      await updateUserRole(item.role);
      emits("selected", item.role);
      emits("onChangeDirection", "forward");

      const cta = enteringFromAuthQuery(route.query);
      if (cta?.query?.employment_type === "project_based") {
        await navigateTo(
          buildEnteringRoute({
            to: paths.employer.projectsCreate,
            role: item.role,
          }),
        );
        return;
      }
      if (cta?.query?.employment_type) {
        await navigateTo(
          buildEnteringRoute({
            to: cta.to || paths.employer.adsCreate,
            role: item.role,
            query: cta.query,
          }),
        );
        return;
      }

      emits("onChangeStep", props.step + 1);
      pendingId.value = null;
      return;
    }

    const cta = enteringFromAuthQuery(route.query);
    const redirect = firstQueryString(route.query.redirect);

    emits("selected", item.role);

    await navigateTo(
      cta
        ? buildEnteringRoute({
            to: cta.to,
            role: item.role,
            query: cta.query,
          })
        : buildEnteringRoute({
            to:
              (props.forced
                ? redirect || item.to || paths.dashboard
                : item.to || paths.jobs.root) ?? paths.dashboard,
            role: item.role,
          }),
      { replace: props.forced },
    );
  } catch {
    pendingId.value = null;
  }
}
</script>
