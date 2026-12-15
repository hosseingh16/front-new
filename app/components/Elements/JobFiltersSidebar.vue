<template>
  <JobFiltersMobile class="col-span-full min-w-0 md:hidden" />

  <aside
    class="hidden self-start text-sm md:sticky md:top-24 md:flex md:flex-col md:overflow-hidden"
    :class="[
      props.class,
      isBrand
        ? 'listing-filters gap-brand-md rounded-brand-lg border border-brand-border bg-white py-brand-sm'
        : 'rounded-lg border border-b-0 border-gray-default bg-surface-50 text-text-tertiary',
    ]"
  >
    <div
      class="flex w-full shrink-0 items-center justify-between"
      :class="isBrand ? 'listing-filters__header px-brand-sm' : 'mt-2 px-4 py-2'"
    >
      <span
        :class="
          isBrand
            ? 'listing-filters__heading'
            : 'text-sm font-semibold text-text-passive'
        "
      >
        فیلترها
      </span>
      <button
        type="button"
        class="flex items-center gap-1.5 text-sm font-semibold text-[#dd4a48] transition-opacity hover:opacity-80 disabled:cursor-default disabled:opacity-50 cursor-pointer"
        :disabled="filters.activeFilterCount === 0"
        @click="filters.clearFilters"
      >
        <span>حذف فیلترها</span>
        <span
          v-if="filters.activeFilterCount > 0"
          class="inline-flex min-w-5 items-center justify-center rounded-md bg-[#dd4a4814] px-1.5 py-0.5 text-xs font-semibold leading-none text-[#dd4a48]"
        >
          {{ toPersianDigits(filters.activeFilterCount) }}
        </span>
      </button>
    </div>

    <div
      class="min-h-0 w-full overflow-y-auto overscroll-contain"
      :class="isBrand ? 'flex flex-col gap-brand-md' : 'join join-vertical'"
    >
      <template
        v-for="(section, index) in JOB_FILTER_SECTIONS"
        :key="section.title"
      >
        <FilterCollapse
          :appearance="appearance"
          :expand="index === 0 || sectionHasSelection(index)"
        >
          <template #title>
            <img
              v-if="isBrand"
              class="listing-filters__glyph listing-filters__glyph--24"
              :src="BRAND_SECTION_ICONS[index]"
              width="24"
              height="24"
              alt=""
            />
            <Icon v-else :name="`svg:${section.icon}`" />
            {{ section.title }}
          </template>

          <template #content>
            <JobFilterSectionContent :section-index="index" />
          </template>
        </FilterCollapse>
        <div
          v-if="isBrand && index < JOB_FILTER_SECTIONS.length - 1"
          class="listing-filters__divider"
          aria-hidden="true"
        />
      </template>
    </div>
  </aside>
</template>

<script setup lang="ts">
import JobFilterSectionContent from "~/components/Elements/JobFilterSectionContent.vue";
import JobFiltersMobile from "~/components/Elements/JobFiltersMobile.vue";
import FilterCollapse from "~/features/home/FilterCollapse.vue";
import benefitsUrl from "~/assets/vectors/listing-filters/benefits.svg?url";
import fileTextUrl from "~/assets/vectors/listing-filters/file-text.svg?url";
import jobsUrl from "~/assets/vectors/listing-filters/jobs.svg?url";
import locateUrl from "~/assets/vectors/listing-filters/locate.svg?url";
import userSearchUrl from "~/assets/vectors/listing-filters/user-search.svg?url";
import walletUrl from "~/assets/vectors/listing-filters/wallet.svg?url";
import workHistoryUrl from "~/assets/vectors/listing-filters/work-history.svg?url";
import { toPersianDigits } from "~/composables/useCountUp";
import {
  JOB_FILTERS_APPEARANCE_KEY,
  JOB_FILTERS_INJECTION_KEY,
  type JobFiltersState,
  type ListingFiltersAppearance,
} from "~/composables/job-filters-context";
import { useJobFilters } from "~/composables/useJobFilters";
import { JOB_FILTER_SECTIONS, type JobFiltersModel } from "~/types/job-filters";

const BRAND_SECTION_ICONS = [
  userSearchUrl,
  jobsUrl,
  locateUrl,
  walletUrl,
  workHistoryUrl,
  fileTextUrl,
  benefitsUrl,
];

const props = withDefaults(
  defineProps<{
    class?: string;
    appearance?: ListingFiltersAppearance;
  }>(),
  {
    appearance: "default",
  },
);

const appearance = computed(() => props.appearance);
const isBrand = computed(() => appearance.value === "brand");

const model = defineModel<JobFiltersModel>({ required: true });

const filters = reactive(useJobFilters(model)) as JobFiltersState;
provide(JOB_FILTERS_INJECTION_KEY, filters);
provide(JOB_FILTERS_APPEARANCE_KEY, appearance);

function sectionHasSelection(sectionIndex: number) {
  switch (sectionIndex) {
    case 0:
      return filters.selectedJobTypes.length > 0;
    case 1:
      return filters.selectedJobGroups.length > 0;
    case 2:
      return filters.selectedProvinces.length > 0;
    case 3:
      return filters.selectedSalaries.length > 0;
    case 4:
      return filters.selectedWorkHistory.length > 0;
    case 5:
      return filters.selectedContractTypes.length > 0;
    case 6:
      return filters.selectedBenefits.length > 0;
    default:
      return false;
  }
}
</script>
