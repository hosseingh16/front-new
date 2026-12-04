<template>
  <header
    class="sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300"
    :class="headerClass"
  >
    <div
      class="custom-pad mx-auto flex max-w-384 items-center justify-between px-5 py-4"
    >
      <div class="flex gap-12">
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-lg text-white lg:hidden"
            aria-label="باز کردن منو"
            :aria-expanded="isDrawerOpen"
            @click="openDrawer"
          >
            <Icon name="svg:menu" size="20" class="brightness-0 invert" />
          </button>
          <NuxtLink to="/" class="flex items-center">
            <NuxtImg
              src="/images/brand/logo-white.svg"
              alt="های‌حساب"
              class="h-5 w-auto max-w-none shrink-0 min-[380px]:h-8"
            />
          </NuxtLink>
        </div>
        <div class="flex items-center gap-12 max-lg:hidden">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            :target="link.blank ? '_blank' : undefined"
            :rel="link.blank ? 'noopener noreferrer' : undefined"
            class="relative whitespace-nowrap text-sm text-white hover:opacity-80"
          >
            {{ link.label }}
            <span
              v-if="link.badge"
              class="absolute -top-6 -left-4 z-10 -rotate-6 rounded-full bg-danger-100 px-1.5 py-0.5 text-[10px] font-semibold leading-4 text-danger-500"
            >
              {{ link.badge }}
            </span>
          </NuxtLink>
          <!-- #future
          <NuxtLink to="/companies" class="text-sm hover:opacity-80"
            >شرکت‌ها</NuxtLink
          >
          <NuxtLink to="/" class="flex text-sm hover:opacity-80"
            >رزومه‌های شغلی
            <icons-chevron />
          </NuxtLink>
          -->
        </div>
      </div>
      <div class="flex items-center gap-1">
        <!-- #future
        <button class="btn border-none">
          <icons-search2 color="#4A4A4A" />
        </button>
        -->

        <NuxtLink v-if="canAccessDashboard" to="/dashboard">
          <button :class="authButtonClass">
            <Icon name="lucide:home" size="16" />
            پیشخوان
          </button>
        </NuxtLink>

        <NuxtLink
          v-else-if="needsRoleSelection"
          :to="{ path: '/login', query: { step: '5' } }"
        >
          <button :class="authButtonClass">
            <Icon
              name="svg:user-plus-white"
              size="16"
              mode="svg"
              class="text-brand-secondary [&_path]:stroke-current"
            />
            تکمیل ثبت‌نام
          </button>
        </NuxtLink>

        <NuxtLink v-else to="/login">
          <button :class="authButtonClass">
            <Icon
              name="svg:user-plus-white"
              size="16"
              mode="svg"
              class="text-brand-secondary [&_path]:stroke-current"
            />
            ورود | ثبت نام
          </button>
        </NuxtLink>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="header-drawer">
      <div
        v-if="isDrawerOpen"
        class="fixed inset-0 z-100 lg:hidden"
        dir="rtl"
        @keydown.escape="closeDrawer"
      >
        <div
          class="modal-backdrop header-drawer-backdrop absolute inset-0"
          @click="closeDrawer"
        />
        <aside
          class="header-drawer-panel absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col bg-surface-50 shadow-xl"
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی"
        >
          <div
            class="flex items-center justify-between border-b border-gray-default px-4 py-4"
          >
            <div class="flex items-center gap-2">
              <NuxtImg src="/images/logo.png" alt="" class="h-10 w-8" />
              <p class="font-semibold text-sm">های‌حساب</p>
            </div>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary"
              aria-label="بستن منو"
              @click="closeDrawer"
            >
              <Icon name="svg:close" size="20" />
            </button>
          </div>

          <nav class="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.label"
              :to="link.to"
              :target="link.blank ? '_blank' : undefined"
              :rel="link.blank ? 'noopener noreferrer' : undefined"
              class="relative rounded-lg px-3 py-3 text-sm font-semibold transition-colors"
              :class="
                isActive(link.to)
                  ? 'bg-primary-50 text-primary-500'
                  : 'text-text-tertiary hover:bg-surface-100'
              "
              @click="closeDrawer"
            >
              <span class="relative">
                {{ link.label }}
                <span
                  v-if="link.badge"
                  class="absolute -top-6 left-0 z-10 -rotate-6 rounded-full bg-danger-100 px-1.5 py-0.5 text-[10px] font-semibold leading-4 text-danger-500"
                >
                  {{ link.badge }}
                </span>
              </span>
            </NuxtLink>
          </nav>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { resolvePrimaryRole } from "~/utils/user-role";

const route = useRoute();
const { isAuthenticated } = useSanctumAuth();
const { user } = useCurrentUser();
const { needsRoleSelection } = useRoleGate();

const navLinks: {
  label: string;
  to: string;
  blank: boolean;
  badge?: string;
}[] = [
  { label: "خانه", to: "/", blank: false },
  { label: "کارفرمایان", to: "/employers", blank: false },
  { label: "فرصت‌های شغلی", to: "/jobs", blank: false },
  { label: "مقالات", to: "/blog", blank: true },
  { label: "مشاوره مالیاتی", to: "/tax-return", blank: true, badge: "جدید" },
];

const isDrawerOpen = ref(false);

const headerClass =
  "border-b border-brand-border bg-[linear-gradient(91.84deg,var(--color-brand-gradient-from)_0%,var(--color-brand-gradient-to)_145.63%)]";

const authButtonClass = "btn bg-white text-brand-secondary border-none";

const canAccessDashboard = computed(
  () => isAuthenticated.value && resolvePrimaryRole(user.value) !== null,
);

function isActive(to: string) {
  if (to === "/") return route.path === "/";
  return route.path === to || route.path.startsWith(`${to}/`);
}

function openDrawer() {
  isDrawerOpen.value = true;
}

function closeDrawer() {
  isDrawerOpen.value = false;
}

function setBodyScrollLock(lock: boolean) {
  if (!import.meta.client) return;
  document.body.style.overflow = lock ? "hidden" : "";
}

watch(isDrawerOpen, (open) => {
  setBodyScrollLock(open);
});

watch(
  () => route.fullPath,
  () => {
    closeDrawer();
  },
);

onUnmounted(() => {
  setBodyScrollLock(false);
});
</script>
