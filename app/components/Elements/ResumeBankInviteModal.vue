<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-[1200] flex items-end justify-center p-0 md:items-center md:p-6"
      dir="rtl"
      @keydown.escape="close"
    >
      <div class="modal-backdrop absolute inset-0" @click="close" />

      <div
        class="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-2xl bg-white shadow-xl md:max-w-lg md:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-invite-title"
      >
        <header
          class="flex items-center justify-between border-b border-gray-default px-4 py-4"
        >
          <h2
            id="resume-invite-title"
            class="font-yb-bold text-base text-text-tertiary"
          >
            ارسال درخواست همکاری
          </h2>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary"
            aria-label="بستن"
            @click="close"
          >
            <Icon name="svg:close" size="20" />
          </button>
        </header>

        <div class="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <p class="text-sm leading-7 text-text-secondary">
            آگهی موردنظر را انتخاب کنید تا درخواست همکاری برای
            <span class="font-semibold text-text-tertiary">{{
              jobseekerName
            }}</span>
            ارسال شود. پس از ارسال، پیامک اطلاع‌رسانی برای کارجو فرستاده می‌شود.
          </p>

          <p v-if="loading" class="mt-6 text-center text-sm text-text-passive">
            در حال دریافت آگهی‌ها...
          </p>
          <p v-else-if="error" class="mt-6 text-center text-sm text-error">
            {{ error }}
          </p>
          <p
            v-else-if="!activeAds.length"
            class="mt-6 text-center text-sm text-text-passive"
          >
            برای ارسال درخواست همکاری باید حداقل یک آگهی منتشرشده داشته باشید.
          </p>
          <div v-else class="mt-4 space-y-2">
            <button
              v-for="ad in activeAds"
              :key="ad.id"
              type="button"
              class="flex w-full items-center justify-between rounded-xl border px-4 py-3 text-right text-sm transition-colors"
              :class="
                selectedAdId === ad.id
                  ? 'border-primary-500 bg-primary-50 text-text-tertiary'
                  : 'border-gray-default bg-white text-text-secondary hover:bg-surface-50'
              "
              @click="selectedAdId = ad.id"
            >
              <span class="font-semibold">{{ ad.title }}</span>
              <Icon
                v-if="selectedAdId === ad.id"
                name="lucide:check"
                size="16"
                class="text-primary-500"
              />
            </button>
          </div>
        </div>

        <footer class="border-t border-gray-default p-4">
          <button
            type="button"
            class="btn btn-primary h-11 w-full text-sm font-semibold"
            :disabled="!selectedAdId || sending || !activeAds.length"
            @click="submit"
          >
            {{ sending ? "در حال ارسال..." : "ارسال درخواست همکاری" }}
          </button>
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { ResumeBankUser } from "~/types/resume-bank";

const props = defineProps<{
  open: boolean;
  user: ResumeBankUser | null;
}>();

const emit = defineEmits<{
  "update:open": [value: boolean];
  sent: [];
}>();

const { adGroups, loading, error, fetchAds } = useEmployerAds({
  immediate: false,
});
const { sending, sendCollaborationRequest } = useCollaborationRequest();

const selectedAdId = ref<number | null>(null);
const activeAds = computed(() => adGroups.value.active);
const jobseekerName = computed(() => props.user?.name || "کارجو");

function close() {
  emit("update:open", false);
}

async function submit() {
  if (!props.user?.id || !selectedAdId.value) return;
  await sendCollaborationRequest(selectedAdId.value, props.user.id);
  emit("sent");
  close();
}

watch(
  () => props.open,
  async (isOpen) => {
    if (!import.meta.client) return;
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) {
      selectedAdId.value = null;
      return;
    }
    selectedAdId.value = null;
    await fetchAds();
    if (activeAds.value.length === 1) {
      selectedAdId.value = activeAds.value[0]?.id ?? null;
    }
  },
);

onUnmounted(() => {
  if (!import.meta.client) return;
  document.body.style.overflow = "";
});
</script>
