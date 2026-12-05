<template>
  <button
    type="button"
    class="auth-text-btn btn flex h-10 items-center gap-1"
    @click="changeMode"
  >
    <Icon name="lucide:lock" class="text-current" />
    <span>{{
      mode === 'otp' ? 'رمز ثابت' : 'رمز یک بار مصرف'
    }}</span>
  </button>
</template>

<script setup lang="ts">
import type { PasswordButtonT } from '../types';

const props = defineProps<{
  mode: PasswordButtonT;
}>();

const emits = defineEmits<{
  (e: 'onChangeMode', mode: PasswordButtonT): void;
}>();

function changeMode() {
  emits('onChangeMode', props.mode === 'fixedPassword' ? 'otp' : 'fixedPassword');
}
</script>
