<template>
  <div class="w-full">
    <div
      v-if="uploading"
      class="upload-dropzone-bg relative h-[104px] overflow-hidden rounded-lg"
    >
      <div
        dir="ltr"
        class="absolute inset-0 flex items-center gap-2 rounded-lg border border-dashed border-[#E8E8E8] px-2"
      >
        <div class="flex min-w-0 flex-1 flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <button
              type="button"
              class="flex size-5 shrink-0 cursor-pointer items-center justify-center text-text-secondary"
              aria-label="لغو بارگذاری"
              @click="cancelUpload"
            >
              <Icon name="lucide:x" size="20" />
            </button>
            <span dir="rtl" class="flex min-w-0 items-center gap-1 text-[13px] leading-[1.7] text-[#484848]">
              <Icon name="lucide:file-check" size="16" class="shrink-0" />
              <span class="truncate">{{ pendingName }}</span>
            </span>
          </div>
          <div class="flex items-center gap-2">
            <div class="min-w-0 flex-1">
              <div class="flex h-6 items-center gap-2">
                <span class="text-sm leading-[1.7] text-[#484848]">{{ persianProgress }}</span>
                <span class="flex h-1.5 min-w-0 flex-1 justify-end rounded-full bg-[#009F6514]">
                  <span
                    class="block h-1.5 rounded-full bg-[#009F65]"
                    :style="{ width: `${progress}%` }"
                  />
                </span>
              </div>
              <p dir="rtl" class="text-right text-sm leading-[1.7] text-[#C7C7C7]">در حال بارگذاری</p>
            </div>
            <img :src="uploadArt" alt="" class="size-14 shrink-0" />
          </div>
        </div>
      </div>
    </div>

    <button
      v-else-if="errorKind"
      type="button"
      dir="ltr"
      class="upload-dropzone-bg flex h-[104px] w-full cursor-pointer items-center gap-2 rounded-lg border border-dashed border-danger-500 bg-white px-2"
      @click="openPicker"
    >
      <span dir="rtl" class="flex min-w-0 flex-1 flex-col items-end gap-1 text-right">
        <span class="flex items-center gap-1 text-sm font-semibold leading-[1.7] text-danger-500">
          آپلود مجدد
          <Icon name="lucide:image-down" size="20" />
        </span>
        <span class="text-[13px] leading-[1.7] text-danger-500">{{ errorText }}</span>
      </span>
      <img :src="uploadArt" alt="" class="size-14 shrink-0" />
    </button>

    <div
      v-else-if="hasAttachment"
      class="flex flex-col gap-0.5 rounded-lg border border-dashed border-[#24BBEC29] bg-[#E6F8FC80] p-2"
    >
      <div class="flex items-center gap-0.5">
        <button
          type="button"
          class="flex size-4 shrink-0 cursor-pointer items-center justify-center text-[#EF4035]"
          aria-label="حذف فایل"
          :disabled="removing"
          @click="onRemove"
        >
          <Icon name="lucide:trash-2" size="16" />
        </button>
        <span class="flex min-w-0 flex-1 items-center justify-end gap-0.5 text-[13px] leading-[1.7] text-[#484848]">
          <span class="truncate">{{ attachmentName || "resume.pdf" }}</span>
          <Icon name="lucide:file-check" size="16" class="shrink-0" />
        </span>
      </div>
      <button
        type="button"
        class="cursor-pointer text-right text-[13px] leading-[1.7] text-[#24BBEC]"
        @click="openPicker"
      >
        تغییر فایل
      </button>
    </div>

    <button
      v-else
      type="button"
      dir="ltr"
      class="upload-dropzone-bg flex h-[104px] w-full cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#CCCCCC] px-2"
      @click="openPicker"
    >
      <span dir="rtl" class="flex min-w-0 flex-1 flex-col items-end gap-1 text-right">
        <span class="flex items-center gap-1 text-sm font-semibold leading-[1.7] text-[#00B0E0]">
          برای آپلود فایل کلید کنید
          <Icon name="lucide:image-down" size="20" />
        </span>
        <span class="text-sm leading-[1.7] text-[#C7C7C7]">حداکثر سایز فایل: ۲۰MB</span>
      </span>
      <img :src="uploadArt" alt="" class="size-14 shrink-0" />
    </button>

    <input
      ref="inputRef"
      type="file"
      accept="application/pdf,.pdf"
      class="hidden"
      @change="onFile"
    />
  </div>
</template>

<script setup lang="ts">
import uploadArt from "~/assets/images/jobs/resume-upload.svg?url"
import { useResumeAttachment } from "~/composables/useResumeAttachment"

const emit = defineEmits<{
  "login-required": []
}>()

const { isAuthenticated } = useSanctumAuth()
const {
  attachmentName,
  hasAttachment,
  uploading,
  progress,
  pendingName,
  errorKind,
  upload,
  cancelUpload,
  remove,
} = useResumeAttachment()

const inputRef = ref<HTMLInputElement | null>(null)
const removing = ref(false)

const persianProgress = computed(() => {
  const digits = String(progress.value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit)
  return `${digits}%`
})

const errorText = computed(() =>
  errorKind.value === "failure" ? "بارگذاری فایل ناموفق بود" : "فرمت یا حجم فایل مجاز نیست",
)

function openPicker() {
  if (!isAuthenticated.value) {
    emit("login-required")
    return
  }
  inputRef.value?.click()
}

async function onFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ""
  if (!file) return
  await upload(file)
}

async function onRemove() {
  if (removing.value) return
  removing.value = true
  try {
    await remove()
  } finally {
    removing.value = false
  }
}
</script>
