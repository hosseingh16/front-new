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
                <p class="font-semibold text-brand-text">
                  {{
                    variant === "project" ? `پروژه ${project.type}` : ad.title
                  }}
                </p>
                <div class="flex flex-wrap items-center mt-2">
                  <!-- <Icon name="svg:buildings-4" /> -->
                  <p
                    class="text-brand-text-tertiary"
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
                class="text-xs text-brand-text-passive"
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
            <p class="text-sm text-brand-text-secondary">
              {{ variant === "project" ? "پروژه" : ad.employment_type }}
            </p>
            <p class="font-semibold text-brand-text">{{ footerValue }}</p>
          </div>
          <span
            class="btn border-none px-2 h-8 text-sm text-brand-secondary bg-brand-secondary-8"
          >
            مشاهده
            <icons-chevron class="rotate-90" color="#00115b" />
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
  }>(),
  {
    loading: false,
  },
);

const panelClass = computed(() =>
  props.variant === "project"
    ? "rounded-lg p-3 bg-brand-warning-bg"
    : "rounded-lg p-3 bg-brand-primary-8 shadow-[inset_0_0_0_2px_var(--color-brand-primary-16)]",
);

const chipClass =
  "shrink-0 rounded-full border border-brand-border bg-surface-50 py-1 px-3 flex items-center gap-2 text-brand-text-secondary";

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
