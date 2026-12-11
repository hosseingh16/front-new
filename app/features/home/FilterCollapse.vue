<template>
  <div
    class="collapse"
    :class="
      appearance === 'brand'
        ? 'listing-filters__collapse'
        : 'join-item border-base-300 border-b'
    "
  >
    <input v-model="open" type="checkbox" />
    <div
      class="collapse-title flex items-center justify-between gap-1 font-semibold"
      :class="appearance === 'brand' ? 'listing-filters__title' : 'px-3'"
    >
      <div
        class="flex items-center gap-1"
        :class="appearance === 'brand' ? 'min-w-0' : ''"
      >
        <slot name="title" />
      </div>
      <img
        v-if="appearance === 'brand'"
        class="listing-filters__chevron"
        :src="open ? chevronUpUrl : chevronDownUrl"
        width="24"
        height="24"
        alt=""
      />
      <icons-chevron
        v-else
        class="transition-all"
        :class="{ 'rotate-180': open }"
      />
    </div>
    <div
      class="collapse-content"
      :class="appearance === 'brand' ? 'listing-filters__content' : 'px-3'"
    >
      <slot name="content" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ListingFiltersAppearance } from "~/composables/job-filters-context";
import chevronDownUrl from "~/assets/vectors/listing-filters/chevron-down.svg?url";
import chevronUpUrl from "~/assets/vectors/listing-filters/chevron-up.svg?url";

const props = withDefaults(
  defineProps<{
    expand?: boolean;
    appearance?: ListingFiltersAppearance;
  }>(),
  {
    appearance: "default",
  },
);

const open = ref(!!props.expand);

// Keep open when expand becomes true (e.g. section has active filters).
// Do not force-close when expand is false — user may have opened it manually.
watch(
  () => props.expand,
  (val) => {
    if (val) open.value = true;
  },
  { immediate: true },
);
</script>
