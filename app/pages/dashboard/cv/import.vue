<template>
  <div class="mx-auto max-w-2xl">
    <div class="flex items-center justify-between gap-3">
      <p class="font-yb-bold text-2xl">وارد کردن رزومه</p>
      <NuxtLink
        to="/dashboard/cv"
        class="inline-flex h-10 items-center gap-1 text-sm font-semibold text-primary-500 transition-opacity hover:opacity-80"
      >
        بازگشت به رزومه
        <Icon name="lucide:arrow-left" size="16" />
      </NuxtLink>
    </div>

    <div class="mt-5 rounded-2xl border border-gray-default bg-white p-4">
      <p class="text-sm leading-7 text-text-passive">
        فایل PDF رزومه خود را بارگذاری کنید. متن رزومه خوانده می‌شود و
        اطلاعات آن در رزومه شما ثبت می‌شود.
      </p>

      <m-upload-box
        v-model="file"
        class="mt-4"
        title="برای انتخاب فایل PDF کلیک کنید"
        subtitle="یا فایل را بکشید و در این محل رها کنید"
        svg-icon-name="uploading"
        :max-size="maxMb"
        :accept="['pdf']"
        :is-image="false"
        show-error
      />

      <p v-if="errorMessage" class="mt-3 text-sm text-danger-500">
        {{ errorMessage }}
      </p>

      <div class="mt-6 flex items-center justify-end gap-2">
        <button
          v-if="file"
          type="button"
          class="btn btn-ghost h-10 rounded-lg text-sm text-text-passive"
          :disabled="importing"
          @click="file = null"
        >
          حذف فایل
        </button>
        <m-button
          class="btn-primary h-10 rounded-lg px-6 text-sm"
          type="button"
          :loading="importing"
          :disabled="!file"
          @click="importResume"
        >
          <Icon name="lucide:file-up" size="18" />
          {{ importing ? "در حال خواندن رزومه..." : "وارد کردن رزومه" }}
        </m-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getApiErrorMessage } from "~/utils/api-error";

definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "وارد کردن رزومه",
});

const api = useApi();
const { $toast } = useNuxtApp();
const { refreshUser } = useCurrentUser();
const { uploadCvFileMaxMb } = useSettings();

const file = ref<File | null>(null);
const importing = ref(false);
const errorMessage = ref<string | null>(null);

const maxMb = computed(() => uploadCvFileMaxMb.value);

async function importResume() {
  const selected = file.value;
  if (!selected || importing.value) return;

  const isPdf =
    selected.type === "application/pdf" ||
    selected.name.toLowerCase().endsWith(".pdf");

  if (!isPdf) {
    errorMessage.value = "فقط فایل PDF مجاز است";
    return;
  }

  if (selected.size > maxMb.value * 1024 * 1024) {
    errorMessage.value = `حجم فایل نباید بیشتر از ${maxMb.value} مگابایت باشد`;
    return;
  }

  importing.value = true;
  errorMessage.value = null;

  try {
    const formData = new FormData();
    formData.append("file", selected);

    await api.post("cv/ocr-import", formData);
    await refreshUser();
    $toast.success("رزومه با موفقیت وارد شد");
    await navigateTo("/dashboard/cv");
  } catch (error) {
    errorMessage.value = getApiErrorMessage(
      error,
      "وارد کردن رزومه ممکن نشد",
    );
  } finally {
    importing.value = false;
  }
}
</script>
