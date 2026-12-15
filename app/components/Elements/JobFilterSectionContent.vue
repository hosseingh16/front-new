<template>
  <div
    v-if="sectionIndex === 0"
    :class="isBrand ? 'flex flex-col gap-3' : 'space-y-2'"
  >
    <label
      v-for="jobType in filters.adTypeOptions"
      :key="jobType.value"
      class="flex w-full cursor-pointer items-center"
      :class="isBrand ? 'listing-filter-choice' : 'gap-2'"
    >
      <BrandCheckbox
        v-if="isBrand"
        v-model="filters.selectedJobTypes"
        :value="jobType.value"
      />
      <input
        v-else
        v-model="filters.selectedJobTypes"
        type="checkbox"
        :value="jobType.value"
        class="checkbox checkbox-primary p-1.5"
      />

      <span v-if="isBrand" class="listing-filter-choice__label">
        <img
          class="listing-filters__glyph listing-filters__glyph--20"
          :src="brandJobTypeIcon(jobType.value)"
          width="20"
          height="20"
          alt=""
        />
        <span>{{ jobType.label }}</span>
      </span>
      <template v-else>
        <Icon :name="jobTypeIcon(jobType.value)" />
        <span class="text-text-tertiary">{{ jobType.label }}</span>
      </template>
    </label>
  </div>

  <div v-else-if="sectionIndex === 1" class="pb-1">
    <FilterSearchField
      v-model="filters.jobGroupSearch"
      placeholder="جستجو در گروه‌های شغلی"
      wrapper-class="mb-3"
    />
    <FilterCheckboxList
      v-model="filters.selectedJobGroups"
      :options="filters.filteredJobGroups"
      :appearance="appearance"
    />
  </div>

  <div v-else-if="sectionIndex === 2" class="pb-1">
    <FilterSearchField
      v-model="filters.provinceSearch"
      placeholder="جستجو در استان‌ها"
      wrapper-class="mb-3"
    />
    <FilterCheckboxList
      v-model="filters.selectedProvinces"
      :options="filters.filteredProvinces"
      list-class="pb-1"
      :appearance="appearance"
    />
  </div>

  <FilterCheckboxList
    v-else-if="sectionIndex === 3"
    v-model="filters.selectedSalaries"
    :options="filters.salaryRanges"
    list-class="pb-1"
    :appearance="appearance"
  />

  <FilterCheckboxList
    v-else-if="sectionIndex === 4"
    v-model="filters.selectedWorkHistory"
    :options="filters.experienceLevels"
    list-class="pb-1"
    :appearance="appearance"
  />

  <FilterCheckboxList
    v-else-if="sectionIndex === 5"
    v-model="filters.selectedContractTypes"
    :options="filters.contractTypeOptions"
    list-class="pb-1"
    :appearance="appearance"
  />

  <FilterCheckboxList
    v-else-if="sectionIndex === 6"
    v-model="filters.selectedBenefits"
    :options="filters.benefits"
    list-class="pb-1"
    :appearance="appearance"
  />
</template>

<script setup lang="ts">
import bagUrl from "~/assets/vectors/listing-filters/bag.svg?url";
import briefcaseUrl from "~/assets/vectors/listing-filters/briefcase.svg?url";
import notepadUrl from "~/assets/vectors/listing-filters/notepad.svg?url";
import BrandCheckbox from "~/components/Ui/BrandCheckbox.vue";
import FilterCheckboxList from "~/components/Elements/FilterCheckboxList.vue";
import FilterSearchField from "~/components/Elements/FilterSearchField.vue";
import {
  JOB_FILTERS_APPEARANCE_KEY,
  JOB_FILTERS_INJECTION_KEY,
} from "~/composables/job-filters-context";

defineProps<{
  sectionIndex: number;
}>();

const filters = (() => {
  const ctx = inject(JOB_FILTERS_INJECTION_KEY);
  if (!ctx) {
    throw new Error(
      "JobFilterSectionContent must be used within a job filters provider",
    );
  }
  return ctx;
})();

const appearance = inject(
  JOB_FILTERS_APPEARANCE_KEY,
  computed(() => "default" as const),
);
const isBrand = computed(() => appearance.value === "brand");

function jobTypeIcon(value: string | number) {
  switch (String(value)) {
    case "full_time":
      return "svg:bag-3";
    case "part_time":
      return "svg:timer";
    case "project_based":
      return "svg:projects-1";
    default:
      return "svg:bag-3";
  }
}

function brandJobTypeIcon(value: string | number) {
  switch (String(value)) {
    case "full_time":
      return briefcaseUrl;
    case "part_time":
      return bagUrl;
    case "project_based":
      return notepadUrl;
    default:
      return briefcaseUrl;
  }
}
</script>
