<template>
  <span class="brand-checkbox" :class="{ 'is-disabled': disabled }">
    <input
      v-bind="$attrs"
      v-model="model"
      class="brand-checkbox__input"
      type="checkbox"
      :value="value"
      :disabled="disabled"
    />
    <img
      class="brand-checkbox__mark"
      :src="checkUrl"
      width="16"
      height="16"
      alt=""
      aria-hidden="true"
    />
  </span>
</template>

<script setup lang="ts">
import checkUrl from "~/assets/vectors/listing-filters/check.svg?url";

defineOptions({ inheritAttrs: false });

defineProps<{
  value?: string | number;
  disabled?: boolean;
}>();

const model = defineModel<boolean | Array<string | number>>();
</script>

<style>
/* Opt-in brand checkbox. Daisy `.checkbox` inputs are unchanged until they use this. */
.brand-checkbox {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  vertical-align: middle;
}

.brand-checkbox.is-disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.brand-checkbox__input {
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  margin: 0;
  appearance: none;
  border: 1px solid var(--color-brand-border);
  border-radius: var(--radius-brand-md);
  background-color: var(--color-white, #fff);
  cursor: pointer;
  transition:
    background-color 0.2s linear,
    border-color 0.2s linear;
}

.brand-checkbox__input:hover:not(:disabled),
.listing-filter-choice:hover .brand-checkbox__input:not(:disabled):not(:checked) {
  border-color: #cccccc;
}

.brand-checkbox__input:focus {
  outline: none;
}

.brand-checkbox__input:focus-visible {
  outline: 2px solid var(--color-brand-primary-focus);
  outline-offset: 2px;
}

.brand-checkbox__input:active:not(:disabled):not(:checked) {
  border-color: var(--color-brand-primary);
}

.brand-checkbox__input:checked {
  border-color: #cccccc;
  background-color: var(--color-brand-primary);
}

.brand-checkbox__input:checked:hover:not(:disabled),
.listing-filter-choice:hover
  .brand-checkbox__input:checked:not(:disabled) {
  border-color: #cccccc;
  background-color: var(--color-brand-primary-hover);
}

.brand-checkbox__input:checked:active:not(:disabled) {
  border-color: #cccccc;
  background-color: var(--color-brand-primary-focus);
}

.brand-checkbox__input:disabled {
  cursor: not-allowed;
}

.brand-checkbox__mark {
  position: absolute;
  top: 4px;
  left: 4px;
  display: block;
  width: 16px;
  height: 16px;
  max-width: none;
  pointer-events: none;
  opacity: 0;
}

.brand-checkbox__input:checked ~ .brand-checkbox__mark {
  opacity: 1;
}
</style>
