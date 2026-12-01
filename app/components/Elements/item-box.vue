<template>
  <div class="rounded-lg bg-white p-1">
    <template v-if="loading">
      <div class="bg-surface-soft rounded-lg p-3">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div
              class="h-16 w-16 shrink-0 rounded-2xl bg-surface-200 animate-pulse"
            />
            <div class="space-y-2">
              <div class="h-4 w-28 rounded bg-surface-200 animate-pulse" />
              <div class="h-3 w-36 rounded bg-surface-200 animate-pulse" />
            </div>
          </div>
          <div class="h-4 w-10 rounded bg-surface-200 animate-pulse" />
        </div>

        <div class="mt-3 flex gap-2 overflow-hidden">
          <div
            class="h-8 w-24 shrink-0 rounded-full bg-surface-200 animate-pulse"
          />
          <div
            class="h-8 w-20 shrink-0 rounded-full bg-surface-200 animate-pulse"
          />
          <div
            class="h-8 w-28 shrink-0 rounded-full bg-surface-200 animate-pulse"
          />
        </div>
      </div>

      <div class="mt-2 flex items-center justify-between px-2">
        <div class="space-y-2">
          <div class="h-3 w-16 rounded bg-surface-200 animate-pulse" />
          <div class="h-4 w-24 rounded bg-surface-200 animate-pulse" />
        </div>
        <div class="h-8 w-20 rounded bg-surface-200 animate-pulse" />
      </div>
    </template>

    <template v-else>
      <NuxtLink
        :to="itemUrl"
        class="block rounded-lg transition-opacity hover:opacity-95"
      >
        <div :class="panelClass">
          <div class="flex justify-between items-center">
            <div class="flex items-center gap-2">
              <div
                class="flex justify-center items-center bg-[#ECF4D9] rounded-2xl"
              >
                <img
                  :ref="bindLogoImg"
                  :src="companyLogoSrc"
                  alt=""
                  class="w-16 h-16 object-cover rounded-2xl"
                  @error="onLogoError"
                />
              </div>
              <div class="text-sm">
                <p class="font-semibold" :class="titleClass">
                  {{
                    variant === "project" ? `پروژه ${project.type}` : ad.title
                  }}
                </p>
                <div class="flex flex-wrap items-center mt-2">
                  <!-- <Icon name="svg:buildings-4" /> -->
                  <p
                    :class="companyClass"
                    :title="companyName.length > 24 ? companyName : undefined"
                  >
                    {{ truncatedCompanyName }}
                  </p>
                </div>
              </div>
            </div>
            <div
              class="relative z-10 text-center flex flex-col justify-start items-center"
              @click.stop.prevent
            >
              <BookmarkToggleButton
                :target-id="item!.id"
                :type="variant === 'project' ? 'projects' : 'ads'"
                :initial-bookmarked="Boolean(item!.is_bookmarked)"
                icon-only
                class="!h-auto !w-auto !border-none !bg-transparent !p-0"
                @update:bookmarked="onBookmarkChange"
              />
              <p
                v-if="variant === 'ad' && ad.publish_date"
                class="text-xs"
                :class="dateClass"
              >
                {{ formatRelativeDate(ad.publish_date) }}
              </p>
            </div>
          </div>

          <div
            class="flex text-sm mt-3 overflow-x-auto no-scrollbar"
            :class="variant === 'project' ? 'gap-2' : 'gap-1'"
          >
            <div
              v-if="variant === 'project'"
              :class="chipClass"
            >
              <Icon name="tabler:file-text" class="ma-auto text-[#B95C04]" />
              پروژه حسابداری
            </div>
            <div
              v-if="activityLabel"
              :class="chipClass"
            >
              <Icon name="ph:suitcase-simple-light" class="ma-auto" />
              {{ activityLabel }}
            </div>
            <template v-if="variant === 'ad'">
              <div
                v-if="ad.category"
                :class="chipClass"
              >
                {{ ad.category }}
              </div>
              <div
                v-if="ad.province_name || ad.city_name"
                :class="chipClass"
              >
                <Icon name="svg:location-4" class="ma-auto" />
                {{ ad.province_name }}، {{ ad.city_name }}
              </div>
              <div
                v-if="ad.gender"
                :class="chipClass"
              >
                <Icon name="lucide:user" class="ma-auto" />
                {{ ad.gender }}
              </div>
            </template>
          </div>
        </div>

        <div class="flex items-center justify-between mt-2 px-2">
          <div>
            <p class="text-sm" :class="footerLabelClass">
              {{ variant === "project" ? "پروژه" : ad.employment_type }}
            </p>
            <p class="font-semibold" :class="footerValueClass">{{ footerValue }}</p>
          </div>
          <span :class="viewClass">
            مشاهده
            <icons-chevron class="rotate-90" :color="viewIconColor" />
          </span>
        </div>
      </NuxtLink>
    </template>
  </div>
</template>

<script setup lang="ts">
import moment from "moment-jalaali";
import "moment/locale/fa";
import BookmarkToggleButton from "~/components/Elements/BookmarkToggleButton.vue";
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

const props = withDefaults(
  defineProps<{
    variant: "ad" | "project";
    item?: AdList | ProjectList;
    loading?: boolean;
    appearance?: "default" | "brand";
  }>(),
  {
    loading: false,
    appearance: "default",
  },
);

const isBrand = computed(() => props.appearance === "brand");

const panelClass = computed(() => {
  if (isBrand.value && props.variant === "project") {
    return "rounded-lg p-3 bg-brand-warning-bg";
  }
  if (isBrand.value) {
    return "rounded-lg p-3 bg-brand-primary-8 shadow-[inset_0_0_0_2px_var(--color-brand-primary-16)]";
  }
  if (props.variant === "project") {
    return "rounded-lg p-3 bg-[#FCF7F3]";
  }
  return "rounded-lg p-3 bg-surface-soft";
});

const titleClass = computed(() => (isBrand.value ? "text-brand-text" : ""));

const companyClass = computed(() =>
  isBrand.value ? "text-brand-text-tertiary" : "text-[#1D1F4E]",
);

const dateClass = computed(() =>
  isBrand.value ? "text-brand-text-passive" : "text-text-passive",
);

const chipClass = computed(() =>
  isBrand.value
    ? "shrink-0 rounded-full border border-brand-border bg-surface-50 py-1 px-3 flex items-center gap-2 text-brand-text-secondary"
    : "shrink-0 rounded-full border border-gray-default bg-surface-50 py-1 px-3 flex items-center gap-2 text-text-tertiary",
);

const footerLabelClass = computed(() =>
  isBrand.value ? "text-brand-text-secondary" : "text-text-secondary",
);

const footerValueClass = computed(() =>
  isBrand.value ? "text-brand-text" : "text-text-tertiary",
);

const viewClass = computed(() =>
  isBrand.value
    ? "btn border-none px-2 h-8 text-sm text-brand-secondary bg-brand-secondary-8"
    : "btn border-none px-2 h-8 text-sm text-primary-500 bg-[#4864E114]",
);

const viewIconColor = computed(() => (isBrand.value ? "#00115b" : "#4864e1"));

const emit = defineEmits<{
  bookmarkChange: [id: number | string, bookmarked: boolean];
}>();

const ad = computed(() => props.item as AdList);
const project = computed(() => props.item as ProjectList);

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

const truncatedCompanyName = computed(() => {
  const limit = props.variant === "project" ? 24 : 24;
  return companyName.value.length > limit
    ? `${companyName.value.slice(0, limit)}…`
    : companyName.value;
});

const footerValue = computed(() => {
  if (props.variant === "project") {
    return formatProjectBudgetLabel(project.value) || "-";
  }

  return ad.value.salary || "-";
});

function formatRelativeDate(date: string) {
  const parsed = /^\d{8}$/.test(date) ? moment(date, "YYYYMMDD") : moment(date);

  return parsed.isValid() ? parsed.locale("fa").fromNow() : "";
}
</script>
