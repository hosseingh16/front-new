<template>
  <header :class="headerClass">
    <div class="flex gap-12">
      <div class="flex items-center gap-2">
        <NuxtLink to="/" class="flex items-center">
          <img
            src="/images/brand/logo-mark-white.svg"
            alt="های‌حساب"
            class="h-8 w-auto lg:hidden"
          />
          <img
            src="/images/brand/logo-white.svg"
            alt="های‌حساب"
            class="hidden h-8 w-auto max-w-none shrink-0 lg:block"
          />
        </NuxtLink>
        <div class="mr-8 flex items-center gap-2 max-lg:hidden">
          <button
            type="button"
            class="header-action flex items-center justify-center rounded-lg pb-1 transition-opacity hover:opacity-80"
            :aria-label="collapsed ? 'باز کردن منو' : 'بستن منو'"
            :aria-pressed="collapsed"
            @click="toggle"
          >
            <Icon name="svg:panel-right" size="16" class="header-glyph" />
          </button>
          <span class="text-white/60">|</span>
          <NuxtLink to="/" class="text-sm hover:opacity-80">
            <Icon name="svg:home" size="16" class="header-glyph" />
          </NuxtLink>
          <template
            v-for="(crumb, index) in breadcrumbs"
            :key="`${crumb.label}-${index}`"
          >
            <span class="text-white/60">/</span>
            <NuxtLink
              v-if="crumb.to"
              :to="crumb.to"
              class="text-caption text-white hover:opacity-80"
            >
              {{ crumb.label }}
            </NuxtLink>
            <span v-else class="text-caption text-white">
              {{ crumb.label }}
            </span>
          </template>
        </div>
      </div>
    </div>
    <div class="flex items-center">
      <m-dropdown
        hide-caret
        content-class="max-lg:fixed max-lg:top-16.5 max-lg:right-0 max-lg:bottom-18 max-lg:left-0 max-lg:z-1001 max-lg:mt-0! max-lg:mb-0! max-lg:h-auto max-lg:w-auto max-lg:max-w-none max-lg:overflow-hidden max-lg:rounded-none max-lg:border-0 max-lg:shadow-none max-lg:left-0! max-lg:right-0!"
      >
        <template #btn>
          <button
            class="btn header-action relative h-12 w-12 p-0"
            aria-label="اعلان‌ها"
          >
            <Icon name="svg:bell" size="24" class="header-glyph" />
            <span
              v-if="unreadCount > 0"
              class="absolute top-2 left-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-500 px-1 text-[10px] font-semibold text-white"
            >
              {{ unreadCount > 99 ? "99+" : unreadCount }}
            </span>
          </button>
        </template>
        <template #content>
          <panel-notifications-menu />
        </template>
      </m-dropdown>
      <m-dropdown>
        <template #btn>
          <button class="btn header-action h-12 w-12 p-0 max-lg:hidden">
            <Avatar class="h-6 w-6" />
          </button>
        </template>
        <template #content>
          <panel-avatar-menu />
        </template>
      </m-dropdown>
      <NuxtLink
        v-if="isJobSeeker"
        to="/dashboard/cv"
        class="btn header-chip text-sm max-lg:h-9 max-lg:w-9 max-lg:p-2"
        aria-label="رزومه من"
      >
        <Icon name="svg:work-history-outline" size="16" />
        <span class="max-lg:hidden">رزومه من</span>
      </NuxtLink>
      <m-dropdown v-else>
        <template #btn>
          <button
            class="btn header-chip text-sm max-lg:h-9 max-lg:w-9 max-lg:p-2"
            tabindex="0"
          >
            <Icon name="svg:plus-blue" size="16" class="header-glyph" />
            <span class="max-lg:hidden">ایجاد کردن</span>
          </button>
        </template>
        <template #content>
          <ul class="min-w-56 p-2">
            <li v-for="item in createMenuItems" :key="item.title">
              <NuxtLink
                :to="item.to"
                class="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-100"
              >
                <Icon :name="item.icon" size="16" class="text-text-passive" />
                <span>{{ item.title }}</span>
              </NuxtLink>
            </li>
          </ul>
        </template>
      </m-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
const headerClass =
  "dashboard-header fixed top-0 right-0 left-0 z-1200 flex h-16 items-center justify-between bg-[linear-gradient(91.84deg,var(--color-brand-gradient-from)_0%,var(--color-brand-gradient-to)_145.63%)] px-4";

const { collapsed, toggle } = useDashboardSidebar();
const { unreadCount, fetchNotifications } = useNotifications();
const { breadcrumbs } = useDashboardBreadcrumbs();
const { isJobSeeker } = useCurrentUser();

onMounted(() => {
  fetchNotifications();
});

const createMenuItems = [
  // {
  //   title: "آگهی تمام وقت",
  //   to: "/dashboard/employer/ads/create?employment_type=full_time",
  //   icon: "svg:new-briefcase",
  // },
  // {
  //   title: "آگهی نیمه وقت",
  //   to: "/dashboard/employer/ads/create?employment_type=part_time",
  //   icon: "svg:new-briefcase",
  // },
  {
    title: "ایجاد آگهی",
    to: "/dashboard/employer/ads/create",
    icon: "svg:new-briefcase",
  },
  {
    title: "ایجاد پروژه",
    to: "/dashboard/employer/projects/create",
    icon: "svg:new-notepad-text",
  },
  {
    title: "درخواست اظهار نامه",
    to: "/tax-return/consultants",
    icon: "svg:new-notepad-text",
  },
];
</script>

<style scoped>
.dashboard-header :deep(.header-glyph) {
  filter: brightness(0) invert(1);
}

.header-action {
  border: none;
  background-color: transparent;
  color: white;
}

.header-action:hover {
  background-color: rgb(255 255 255 / 0.12);
}

.header-chip {
  border: none;
  background-color: rgb(255 255 255 / 0.14);
  color: white;
}

.header-chip:hover {
  background-color: rgb(255 255 255 / 0.22);
}
</style>
