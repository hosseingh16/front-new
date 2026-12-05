<template>
  <div dir="rtl" class="auth-ui auth-shell">
    <div class="auth-shell-inner">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.auth-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 100dvh;
  align-items: stretch;
  overflow-x: clip;
  background-color: var(--color-brand-gray-surface);
  padding-top: max(4px, env(safe-area-inset-top));
  padding-right: max(4px, env(safe-area-inset-right));
  padding-bottom: max(4px, env(safe-area-inset-bottom));
  padding-left: max(4px, env(safe-area-inset-left));
}

.auth-shell-inner {
  display: flex;
  width: 100%;
  flex: 1 1 auto;
  flex-direction: column;
}

@media (min-width: 600px) {
  .auth-shell {
    flex-direction: row;
    align-items: safe center;
    justify-content: center;
    background-color: var(--color-surface-50);
    padding: 32px 16px;
  }

  .auth-shell-inner {
    flex: 1 1 auto;
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }
}
</style>

<style src="~/features/account/auth-ui.css"></style>
