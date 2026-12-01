<template>
  <!-- FORM MODE -->
  <Field v-if="name" :name="name" v-slot="{ value, setValue, errorMessage }">
    <div
      :data-field="name"
      class="gap-1 rounded-xl p-1 [&>.btn]:h-8 [&>.btn]:text-sm"
      :class="[
        trackClass,
        sameWidth ? 'grid' : 'flex',
      ]"
      :style="sameWidth ? gridStyle : ''"
    >
      <button
        v-for="item in items"
        :key="item.value"
        type="button"
        class="btn btn-ghost text-caption"
        :class="optionClass(value === item.value)"
        @click="setValue(item.value)"
      >
        {{ item.title }}
      </button>
    </div>

    <!-- <div v-if="errorMessage" class="text-xs text-red-500 mt-1">
      {{ errorMessage }}
    </div> -->
    <ErrorMessage :name="name" v-slot="{ message }">
      <div class="mt-1 flex items-center text-xs text-text-passive">
        <icons-close color="#EF4035" />
        <span>{{ message }}</span>
      </div>
    </ErrorMessage>
  </Field>

  <!-- STANDALONE MODE -->
  <div
    v-else
    class="gap-1 rounded-xl p-1 [&>.btn]:h-8 [&>.btn]:text-sm"
    :class="[trackClass, sameWidth ? 'grid' : 'flex']"
    :style="sameWidth ? gridStyle : ''"
  >
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      class="btn btn-ghost text-caption"
      :class="optionClass(model === item.value)"
      @click="model = item.value"
    >
      {{ item.title }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ErrorMessage, Field } from 'vee-validate';

const model = defineModel<string | number>();

const props = defineProps({
  name: String, // if exists => form mode
  items: {
    type: Array as () => { title: string; value: number | string }[],
    required: true,
  },
  sameWidth: Boolean,
  tone: {
    type: String as () => "default" | "brand",
    default: "default",
  },
});

const trackClass = computed(() =>
  props.tone === "brand"
    ? "border border-transparent bg-white"
    : "border border-gray-default bg-surface-soft",
);

function optionClass(selected: boolean) {
  if (props.tone === "brand") {
    return selected
      ? "border-transparent bg-brand-primary-hover text-brand-secondary shadow-none hover:bg-brand-primary-hover"
      : "text-brand-text-passive hover:text-text-secondary";
  }
  return selected
    ? "border border-gray-default bg-white text-text-tertiary shadow-sm"
    : "text-text-passive hover:text-text-secondary";
}

const gridStyle = computed(() =>
  props.sameWidth ? `grid-template-columns: repeat(${props.items.length}, 1fr)` : '',
);
</script>
