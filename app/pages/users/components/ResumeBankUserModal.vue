<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="modal-backdrop fixed inset-0 z-100 flex items-center justify-center p-6 md:p-10"
      dir="rtl"
      @keydown.escape="handleClose"
      @click.self="handleClose"
    >
      <div class="relative w-full max-w-[1580px]" @click.stop>
        <button
          type="button"
          class="absolute left-0 top-1/2 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 md:h-11 md:w-11"
          aria-label="رزومه قبلی"
          :disabled="!canGoPrev || loading"
          @click="goPrev"
        >
          <Icon name="lucide:chevron-left" size="20" />
        </button>

        <button
          type="button"
          class="absolute right-0 top-1/2 z-20 flex h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 md:h-11 md:w-11"
          aria-label="رزومه بعدی"
          :disabled="!canGoNext || loading"
          @click="goNext"
        >
          <Icon name="lucide:chevron-right" size="20" />
        </button>

        <div
          class="relative flex h-[92vh] w-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-bank-modal-title"
        >
          <header
            class="shrink-0 border-b border-surface-200 px-4 py-4 md:px-6"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="flex min-w-0 items-center gap-1">
                <span
                  class="h-1 w-2 shrink-0 rounded-full bg-linear-to-b from-[#3B6EF8] to-primary-500"
                  aria-hidden="true"
                />
                <h2
                  id="resume-bank-modal-title"
                  class="font-yb-bold text-base text-text-tertiary md:text-lg"
                >
                  جزئیات رزومه
                </h2>
              </div>

              <div class="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  class="flex h-9 items-center gap-1.5 rounded-lg border-2 border-gray-default bg-white px-3 text-sm text-text-tertiary transition-opacity hover:opacity-80 disabled:opacity-60"
                  :disabled="!resumeFileUrl"
                  @click="handleDownload"
                >
                  <Icon name="lucide:download" size="16" />
                  <span class="hidden sm:inline">دانلود رزومه</span>
                </button>

                <button
                  type="button"
                  class="btn btn-primary hidden h-9 px-3 text-sm font-semibold sm:inline-flex"
                  @click="emit('invite')"
                >
                  ارسال درخواست همکاری
                </button>

                <BookmarkToggleButton
                  v-if="userId"
                  :target-id="userId"
                  type="users"
                  label="نشان کردن"
                  :initial-bookmarked="Boolean(isBookmarked)"
                  @update:bookmarked="onBookmarkChange"
                />

                <button
                  type="button"
                  class="flex h-9 w-9 items-center justify-center rounded-lg text-text-tertiary transition-opacity hover:opacity-80"
                  aria-label="بستن"
                  @click="handleClose"
                >
                  <Icon name="svg:close" size="20" />
                </button>
              </div>
            </div>
          </header>

          <div class="min-h-0 flex-1 overflow-hidden px-4 py-4 md:px-6">
            <div
              class="h-full min-h-0 overflow-y-auto overscroll-contain rounded-xl p-4 scrollbar-gutter-stable scrollbar-thin [scrollbar-color:var(--color-surface-200)_transparent] md:p-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-surface-200 [&::-webkit-scrollbar-track]:bg-transparent"
            >
              <p v-if="userError" class="py-12 text-center text-sm text-error">
                {{ userError }}
              </p>

              <UserResumeDetailContent
                v-else
                :user="user"
                :loading="userLoading"
                hide-contact
                embedded
              />
            </div>
          </div>

          <div class="border-t border-gray-default p-4 sm:hidden">
            <button
              type="button"
              class="btn btn-primary h-11 w-full text-sm font-semibold"
              @click="emit('invite')"
            >
              ارسال درخواست همکاری
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import BookmarkToggleButton from "~/components/Elements/BookmarkToggleButton.vue";
import UserResumeDetailContent from "~/pages/users/components/UserResumeDetailContent.vue";
import type { ResumeBankUser } from "~/types/resume-bank";
import { resolveResumeAttachment } from "~/pages/users/utils/user-resume";

const props = defineProps<{
  open: boolean;
  user: ResumeBankUser | null;
  users?: ResumeBankUser[];
}>();

const emit = defineEmits<{
  "update:open": [value: boolean];
  "update:user": [value: ResumeBankUser];
  bookmarkChange: [userId: number, bookmarked: boolean];
  invite: [];
}>();

const { $toast } = useNuxtApp();

const userId = computed(() => props.user?.id ?? 0);
const isBookmarked = computed(() => Boolean(props.user?.is_bookmarked));
const { user, loading: userLoading, error: userError } = useUser(userId);

const currentIndex = computed(() => {
  if (!props.user) return -1;
  return (props.users ?? []).findIndex((item) => item.id === props.user?.id);
});

const canGoPrev = computed(() => currentIndex.value > 0);
const canGoNext = computed(
  () =>
    currentIndex.value >= 0 &&
    currentIndex.value < (props.users?.length ?? 0) - 1,
);

const loading = computed(() => userLoading.value);

const resumeFileUrl = computed(() => {
  const attachment = resolveResumeAttachment(user.value);
  return attachment?.url ?? null;
});

function handleClose() {
  emit("update:open", false);
}

function goPrev() {
  if (!canGoPrev.value || !props.users?.length) return;
  const prevUser = props.users[currentIndex.value - 1];
  if (prevUser) emit("update:user", prevUser);
}

function goNext() {
  if (!canGoNext.value || !props.users?.length) return;
  const nextUser = props.users[currentIndex.value + 1];
  if (nextUser) emit("update:user", nextUser);
}

function onBookmarkChange(value: boolean) {
  if (!props.user) return;
  props.user.is_bookmarked = value;
  emit("bookmarkChange", props.user.id, value);
}

function handleDownload() {
  if (!resumeFileUrl.value) {
    $toast.error("فایل رزومه برای دانلود موجود نیست");
    return;
  }

  if (!import.meta.client) return;
  window.open(resumeFileUrl.value, "_blank", "noopener,noreferrer");
}

watch(
  () => props.open,
  (isOpen) => {
    if (!import.meta.client) return;
    document.body.style.overflow = isOpen ? "hidden" : "";
  },
);

onUnmounted(() => {
  if (!import.meta.client) return;
  document.body.style.overflow = "";
});
</script>
