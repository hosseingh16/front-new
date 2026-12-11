<template>
  <div
    class="max-h-[280px] overflow-y-scroll overflow-x-hidden md:overflow-y-auto"
    :class="[
      listClass,
      appearance === 'brand' ? 'flex flex-col gap-3' : 'space-y-2',
    ]"
  >
    <label
      v-for="option in options"
      :key="option.value"
      class="flex w-full cursor-pointer items-center"
      :class="
        appearance === 'brand'
          ? 'listing-filter-choice'
          : variant === 'card'
            ? [
                'max-h-[48px] gap-2 rounded-xl p-3',
                isSelected(option) ? 'bg-surface-soft' : 'bg-surface-50',
              ]
            : 'gap-2'
      "
    >
      <BrandCheckbox
        v-if="appearance === 'brand'"
        v-model="model"
        :value="option.value"
      />
      <input
        v-else
        v-model="model"
        type="checkbox"
        :value="option.value"
        class="checkbox checkbox-primary p-1.5"
      />
      <slot name="label" :option="option">
        <span
          :class="
            appearance === 'brand'
              ? 'listing-filter-choice__label'
              : 'text-text-tertiary'
          "
        >
          {{ option.label }}
        </span>
      </slot>
    </label>
  </div>
</template>

<script setup lang="ts">
import BrandCheckbox from "~/components/Ui/BrandCheckbox.vue";
import type { ListingFiltersAppearance } from "~/composables/job-filters-context";
import type { ISelectItem } from "~/types/select-item";

withDefaults(
  defineProps<{
    options: ISelectItem[];
    listClass?: string;
    variant?: "plain" | "card";
    appearance?: ListingFiltersAppearance;
  }>(),
  {
    listClass: "",
    variant: "plain",
    appearance: "default",
  },
);

const model = defineModel<Array<string | number>>({ default: () => [] });

function isSelected(option: ISelectItem) {
  return model.value.some((value) => String(value) === String(option.value));
}
</script>
