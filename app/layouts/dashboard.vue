<template>
  <div dir="rtl" :class="{ dark: isDark }">
    <div class="min-h-screen bg-surface-50">
      <panel-header />
      <panel-sidebar :sidebar-menu="sidebarMenu" />
      <div
        class="min-h-screen no-scrollbar mt-16 w-full py-6 pl-4 pr-4 max-lg:pb-28 transition-[padding] duration-300"
        :class="collapsed ? 'lg:pr-4' : 'lg:pr-[calc(18rem+16px)]'"
      >
        <div class="me-auto w-full max-w-384">
          <DashboardStatusAlert
            v-if="welcomeAlert"
            class="mb-5"
            v-bind="welcomeAlert"
            @dismiss="dismissWelcome"
            @action="hideWelcome"
          />
          <slot />
        </div>
      </div>
      <panel-bottom-navigation />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAppTheme } from "~/composables/useAppTheme";
import DashboardStatusAlert from "~/pages/dashboard/components/DashboardStatusAlert.vue";
import { paths } from "~/routes";

const route = useRoute();
const { fetchMenu, sidebarMenu } = usePanelConfig();
const { collapsed } = useDashboardSidebar();
const { isDark } = useAppTheme();
const { user } = useCurrentUser();
const { userId } = useAccountAuth();
const { isAuthenticated } = useSanctumAuth();
const { needsRoleSelection } = useRoleGate();
const { welcomeAlert, dismissWelcome, initWelcome } = useFirstVisitWelcome();

function hideWelcome() {
  if (welcomeAlert.value?.actionTo) return;
  welcomeAlert.value = null;
}

onMounted(() => {
  initWelcome();
});
//allowed
watch(
  user,
  (value) => {
    if (value?.id != null) userId.value = String(value.id);
  },
  { immediate: true },
);

if (!isAuthenticated.value) {
  await navigateTo(paths.login, { replace: true });
} else if (!needsRoleSelection.value) {
  await fetchMenu();
} else {
  // Role guard runs in dashboard-auth middleware; this is a safety net only.
  await navigateTo(
    { path: paths.login, query: { step: "5", redirect: route.fullPath } },
    { replace: true },
  );
}
</script>
