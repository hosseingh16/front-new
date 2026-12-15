<template>
  <div class="w-full min-w-0 rounded-brand-lg bg-opportunity-card p-1">
    <template v-if="loading">
      <div :class="panelClass">
        <div class="flex min-h-16 items-center gap-1">
          <div class="size-16 shrink-0 rounded-brand-2xl bg-surface-200 animate-pulse" />
          <div class="min-w-0 flex-1 space-y-2">
            <div class="h-4 w-32 rounded bg-surface-200 animate-pulse" />
            <div class="h-3 w-24 rounded bg-surface-200 animate-pulse" />
          </div>
        </div>
        <div class="flex gap-2">
          <div class="h-8 w-28 rounded-full bg-surface-200 animate-pulse" />
          <div class="h-8 w-20 rounded-full bg-surface-200 animate-pulse" />
        </div>
      </div>
      <div class="flex items-center justify-between px-2 py-1">
        <div class="space-y-2">
          <div class="h-3 w-16 rounded bg-surface-200 animate-pulse" />
          <div class="h-4 w-28 rounded bg-surface-200 animate-pulse" />
        </div>
        <div class="h-8 w-24 rounded-brand-md bg-surface-200 animate-pulse" />
      </div>
    </template>

    <div v-else class="relative min-w-0">
      <NuxtLink :to="itemUrl" class="absolute inset-0 z-0 rounded-brand-md">
        <span class="sr-only">{{ title }}</span>
      </NuxtLink>
      <div :class="panelClass">
        <div class="flex min-h-16 w-full items-center gap-1">
          <div class="relative size-16 shrink-0">
            <div
              class="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-brand-2xl bg-company-avatar-surface shadow-[0px_1.333px_2.667px_0px_#8c9ced0d,0px_2.667px_16px_0px_#afbeff0f]"
            >
              <img
                :ref="bindLogoImg"
                :src="companyLogoSrc"
                alt=""
                class="size-full object-cover"
                @error="onLogoError"
              />
            </div>
          </div>

          <div class="flex min-w-0 flex-1 flex-col justify-center">
            <div class="flex items-center justify-between gap-1">
              <p
                class="min-w-0 flex-1 font-yb-bold text-base leading-[1.7] break-words text-brand-text"
              >
                {{ title }}
              </p>
              <div class="relative z-10 shrink-0">
                <BookmarkToggleButton
                  :target-id="item!.id"
                  :type="variant === 'project' ? 'projects' : 'ads'"
                  :initial-bookmarked="Boolean(item!.is_bookmarked)"
                  appearance="opportunity"
                  icon-only
                  @update:bookmarked="onBookmarkChange"
                />
              </div>
            </div>

            <div class="flex items-center justify-between gap-2">
              <div class="flex h-8 min-w-0 items-center gap-1">
                <img
                  :src="buildingUrl"
                  width="20"
                  height="20"
                  alt=""
                  class="shrink-0"
                />
                <p
                  class="truncate text-sm leading-[1.7] text-brand-text-tertiary"
                  :title="companyName.length > 24 ? companyName : undefined"
                >
                  {{ truncatedCompanyName }}
                </p>
              </div>
              <p
                v-if="relativeDate"
                class="shrink-0 text-caption leading-[1.7] whitespace-nowrap text-brand-text-passive"
              >
                {{ relativeDate }}
              </p>
            </div>
          </div>
        </div>

        <div v-if="hasChips" class="flex w-full flex-wrap items-center gap-2">
          <div v-if="variant === 'project'" :class="chipClass">
            <img
              :src="notepadUrl"
              width="20"
              height="20"
              alt=""
              class="shrink-0"
            />
            پروژه حسابداری
          </div>
          <div v-if="locationLabel" :class="chipClass">
            <img
              :src="locateUrl"
              width="20"
              height="20"
              alt=""
              class="shrink-0"
            />
            {{ locationLabel }}
          </div>
          <div v-if="variant === 'job' && ad.gender" :class="chipClass">
            <img :src="userUrl" width="20" height="20" alt="" class="shrink-0" />
            {{ ad.gender }}
          </div>
          <div v-if="variant === 'job' && ad.category" :class="chipClass">
            {{ ad.category }}
          </div>
          <div v-if="activityLabel" :class="chipClass">
            <Icon
              name="ph:suitcase-simple-light"
              size="20"
              class="shrink-0 text-brand-text-passive"
            />
            {{ activityLabel }}
          </div>
        </div>
      </div>

      <div class="flex w-full items-center justify-between gap-2 px-2 py-1">
        <div class="min-w-0 text-start">
          <p class="text-sm leading-[1.7] text-brand-text-secondary">
            {{ footerLabel }}
          </p>
          <p class="font-semibold text-base leading-[1.7] break-words text-brand-text">
            {{ footerValue }}
          </p>
        </div>
        <span :class="viewClass">
          مشاهده
          <img
            :src="chevronUrl"
            width="20"
            height="20"
            alt=""
            class="shrink-0"
          />
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from "moment-jalaali";
import "moment/locale/fa";
import BookmarkToggleButton from "~/components/Elements/BookmarkToggleButton.vue";
import buildingUrl from "~/assets/opportunity/building.svg?url";
import chevronUrl from "~/assets/opportunity/chevron-left.svg?url";
import locateUrl from "~/assets/opportunity/locate.svg?url";
import userUrl from "~/assets/opportunity/user.svg?url";
import notepadUrl from "~/assets/vectors/notepad-text.svg?url";
import type { AdList } from "~/types/ad";
import type { ProjectList } from "~/types/project";
import { paths } from "~/routes";
import { formatProjectBudgetLabel } from "~/utils/project-display";

moment.updateLocale("fa", {
  relativeTime: {
    past: "%s قبل",
  },
});
moment.locale("fa");

const chipClass =
  "inline-flex h-8 max-w-full items-center gap-1 rounded-full border border-brand-border bg-opportunity-card px-2 py-1 text-sm leading-[1.7] whitespace-nowrap text-brand-text-secondary";

const viewClass =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-brand-md bg-brand-secondary-8 px-3 text-sm font-semibold leading-[1.7] text-brand-secondary transition-colors hover:bg-brand-secondary-16";

const props = withDefaults(
  defineProps<{
    variant: "job" | "project";
    item?: AdList | ProjectList;
    loading?: boolean;
  }>(),
  {
    loading: false,
  },
);

const emit = defineEmits<{
  bookmarkChange: [id: number | string, bookmarked: boolean];
}>();

const panelClass = computed(() => [
  "flex w-full flex-col gap-2 rounded-brand-md border-2 p-2",
  props.variant === "project"
    ? "border-opportunity-project-border bg-opportunity-project-surface"
    : "border-opportunity-job-border bg-opportunity-job-surface",
]);

const ad = computed(() => props.item as AdList);
const project = computed(() => props.item as ProjectList);

const title = computed(() =>
  props.variant === "project" ? `پروژه ${project.value?.type}` : ad.value?.title,
);

const activityLabel = computed(() => {
  const company = props.item?.company;
  return company?.activity_label || company?.activity || "";
});

const companyName = computed(() => props.item?.company_name || "");
const {
  logoSrc: companyLogoSrc,
  onLogoError,
  bindLogoImg,
} = useCompanyLogoDisplaySrc(
  () => props.item?.company?.logo || props.item?.company_logo,
);

const itemUrl = computed(() => {
  if (!props.item?.id) return "#";
  if (props.variant === "project") {
    return `/project/${props.item.id}`;
  }
  return paths.jobs.detail(props.item);
});

function onBookmarkChange(value: boolean) {
  if (!props.item) return;
  props.item.is_bookmarked = value;
  emit("bookmarkChange", props.item.id, value);
}

const truncatedCompanyName = computed(() =>
  companyName.value.length > 24
    ? `${companyName.value.slice(0, 24)}…`
    : companyName.value,
);

const footerLabel = computed(() =>
  props.variant === "project" ? "پروژه" : ad.value?.employment_type,
);

const footerValue = computed(() => {
  if (props.variant === "project") {
    return formatProjectBudgetLabel(project.value) || "-";
  }

  return ad.value?.salary || "-";
});

const locationLabel = computed(() => {
  if (props.variant === "job") {
    if (!ad.value?.province_name && !ad.value?.city_name) return "";
    return `${ad.value?.province_name ?? ""}، ${ad.value?.city_name ?? ""}`;
  }

  const company = props.item?.company;
  const province = company?.province_name;
  const city = company?.city_name;
  if (!province && !city) return "";
  return `${province ?? ""}، ${city ?? ""}`;
});

const hasChips = computed(() => {
  if (props.variant === "project") return true;
  return Boolean(
    activityLabel.value ||
      ad.value?.category ||
      locationLabel.value ||
      ad.value?.gender,
  );
});

const relativeDate = computed(() => {
  const date = (props.item as { publish_date?: string } | undefined)?.publish_date;
  return date ? formatRelativeDate(date) : "";
});

function formatRelativeDate(date: string) {
  const parsed = /^\d{8}$/.test(date) ? moment(date, "YYYYMMDD") : moment(date);

  return parsed.isValid() ? parsed.locale("fa").fromNow() : "";
}
</script>
