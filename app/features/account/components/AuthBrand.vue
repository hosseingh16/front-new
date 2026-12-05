<template>
  <component
    :is="to ? NuxtLink : 'div'"
    :to="to || undefined"
    class="auth-brand"
    :aria-label="to ? 'های‌حساب، بازگشت به صفحه اصلی' : 'های‌حساب'"
  >
    <span class="auth-brand-slot">
      <img
        src="/images/auth/logo-mark.svg"
        width="40"
        height="48"
        alt=""
        class="auth-brand-mark"
      />
    </span>
    <p class="auth-brand-name">های‌حساب</p>
    <p class="auth-brand-tagline">خانه حسابداران با تجربه</p>
  </component>
</template>

<script setup lang="ts">
defineProps<{
  to?: string;
}>();

const NuxtLink = resolveComponent("NuxtLink");
</script>
