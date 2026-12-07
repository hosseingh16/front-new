<template>
  <component
    :is="tag"
    class="btn"
    :class="variantClass"
    :type="to ? undefined : type"
    :to="to"
    :disabled="to ? undefined : isDisabled"
    :aria-disabled="to && isDisabled ? true : undefined"
    :tabindex="to && isDisabled ? -1 : undefined"
    @click="onClick"
  >
    <span v-if="loading" class="loading loading-spinner text-current"></span>
    <slot v-else />
  </component>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

type ButtonVariant =
  | 'default'
  | 'primary'
  | 'secondary-outline'
  | 'brand-primary'
  | 'cyan'
  | 'primary-outline'

const VARIANT_CLASS: Record<ButtonVariant, string | undefined> = {
  default: undefined,
  primary: 'btn-brand-primary',
  'brand-primary': 'btn-brand-primary',
  'secondary-outline': 'btn-brand-secondary-outline',
  cyan: 'btn-brand-cyan',
  'primary-outline': 'btn-brand-primary-outline',
}

const props = withDefaults(
  defineProps<{
    type?: 'submit' | 'button' | 'reset'
    loading?: boolean
    disabled?: boolean
    variant?: ButtonVariant
    to?: RouteLocationRaw
  }>(),
  { type: 'button', variant: 'default' },
)

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.to ? NuxtLink : 'button'))
const variantClass = computed(() => VARIANT_CLASS[props.variant])
const isDisabled = computed(() => props.disabled || props.loading)

function onClick(event: MouseEvent) {
  if (!isDisabled.value) return
  event.preventDefault()
  event.stopPropagation()
}
</script>
