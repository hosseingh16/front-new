<template>
  <div :class="{ 'fixed left-4 right-4': expandedCvCompletion }">
    <CvIncompleteBanner
      v-if="showCvIncompleteBanner"
      class="mb-5"
      @dismiss="dismissCvIncompleteBanner"
    />

    <div class="flex justify-between items-center gap-3">
      <p class="font-yb-bold text-2xl">رزومه من</p>
      <NuxtLink
        to="/dashboard/cv/import"
        class="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-gray-default bg-white px-4 text-sm font-semibold text-primary-500 transition-opacity hover:opacity-80"
      >
        <Icon name="lucide:file-up" size="18" />
        وارد کردن PDF
      </NuxtLink>
    </div>
    <div class="grid lg:grid-cols-8 gap-4 mt-5">
      <div class="lg:col-span-6">
        <div class="flex items-center border-b-2 border-gray-default">
          <button
            class="btn text-sm border-0 rounded-none border-primary-500 font-normal"
            :class="{ 'border-b-2 text-primary-500 font-semibold': tab === 1 }"
            @click="tab = 1"
          >
            <div
              class="flex justify-center items-center w-6 h-6 rounded-full p-1"
              :class="tab === 1 ? 'bg-primary-500/8 text-primary-500' : 'bg-[#4A4A4A14] text-text-primary'"
            >
              <Icon name="svg:user-outline" size="16" />
            </div>
            اطلاعات پایه
          </button>

          <button
            class="btn text-sm border-0 rounded-none border-primary-500 font-normal"
            :class="{ 'border-b-2 text-primary-500 font-semibold': tab === 2 }"
            @click="tab = 2"
          >
            <div
              class="flex justify-center items-center w-6 h-6 rounded-full p-1"
              :class="tab === 2 ? 'bg-primary-500/8 text-primary-500' : 'bg-[#4A4A4A14] text-text-primary'"
            >
              <Icon name="svg:briefcase-outline" size="16" />
            </div>
            اطلاعات شغلی
          </button>
        </div>

        <Tab1 v-if="tab === 1" />
        <Tab2 v-if="tab === 2" />
      </div>
      <aside class="space-y-4 lg:col-span-2 lg:sticky lg:top-24">
        <div
          class="rounded-2xl border border-gray-default bg-white p-4 max-lg:hidden"
        >
          <CvCompletion :user="user" @select="goToSection" />
        </div>
        <div class="rounded-2xl border border-gray-default bg-white p-4">
          <Titr>آدرس رزومه‌ی شما</Titr>
          <p class="mt-3 text-sm leading-7 text-text-passive">
            به کمک این آدرس یکتا می‌توانید رزومه خود را با دیگران به اشتراک
            بگذارید.
          </p>
          <div
            v-if="cvShareUrl"
            class="mt-3 flex items-center justify-end gap-2 text-sm font-semibold text-primary-500"
          >
            <Icon
              name="svg:copy"
              class="cursor-pointer"
              @click="copyCvShareUrl"
            />
            <NuxtLink
              :to="cvSharePath"
              dir="ltr"
              class="cursor-pointer hover:underline"
            >
              {{ cvShareUrl }}
            </NuxtLink>
          </div>
          <p v-else class="mt-3 text-sm text-text-muted">
            آدرس اختصاصی رزومه شما در حال آماده‌سازی است.
          </p>
          <button
            type="button"
            class="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 text-sm font-yb-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="downloadingPdf"
            @click="downloadPdf"
          >
            <Icon
              :name="
                downloadingPdf ? 'lucide:loader-circle' : 'lucide:download'
              "
              size="18"
              class="text-white"
              :class="{ 'animate-spin': downloadingPdf }"
            />
            <span>{{
              downloadingPdf ? "در حال آماده‌سازی..." : "دانلود رزومه"
            }}</span>
          </button>
        </div>
      </aside>

      <div
        v-if="expandedCvCompletion"
        class="lg:hidden hero-overlay fixed top-0 right-0"
        @click="expandedCvCompletion = false"
      ></div>
      <div
        v-if="!showBottomMenu"
        class="lg:hidden fixed bottom-18 right-0 w-full bg-white px-5 py-4 border-t-2 border-gray-default rounded-t-2xl transition-all overflow-y-auto"
        :class="expandedCvCompletion ? 'h-125' : 'h-14'"
      >
        <div
          class="flex justify-between items-center"
          @click="expandedCvCompletion = !expandedCvCompletion"
        >
          <div class="flex items-center gap-1">
            <div
              v-if="!expandedCvCompletion"
              class="flex justify-center items-center h-6 w-8 text-caption rounded-lg"
              :class="
                totalPercent > 0
                  ? 'bg-success/10 text-success'
                  : 'bg-[#EF403514] text-danger-500'
              "
            >
              {{ totalPercent }}%
            </div>
            <span v-if="!expandedCvCompletion" class="text-text-passive"
              >رزومه تکمیل شده</span
            >
            <Titr v-else class="!mb-0">میزان تکمیل رزومه</Titr>
          </div>
          <icons-chevron
            class="transition-all"
            :class="{ 'rotate-180': expandedCvCompletion }"
          />
        </div>
        <CvCompletion
          v-if="expandedCvCompletion"
          :user="user"
          :show-title="false"
          @select="goToSection"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import CvCompletion from "@/features/panel/cv/CvCompletion.vue";
import CvIncompleteBanner from "@/features/panel/cv/CvIncompleteBanner.vue";
import Tab1 from "~/features/panel/cv/Tab1.vue";
import Tab2 from "~/features/panel/cv/Tab2.vue";
import Titr from "~/features/panel/cv/Titr.vue";
import type { CvCompletionItem } from "~/composables/useCvCompletion";
import { isResumeBasicInfoComplete } from "~/utils/api-error";
import { copyToClipboard } from "~/utils/clipboard";

definePageMeta({
  layout: "dashboard",
});

const BANNER_STORAGE_KEY = "cv-incomplete-banner-dismissed";

// Variables
const route = useRoute();
const tab = ref(1);
const { user, ensureFullProfile } = useCurrentUser();
const { isWelcomeVisible } = useFirstVisitWelcome();
const { totalPercent } = useCvCompletion(user);
const api = useApi();
const { $toast } = useNuxtApp();
const downloadingPdf = ref(false);
const expandedCvCompletion = useState(
  "expandedCvCompletion_state",
  () => false,
);
const showBottomMenu = useState("showBottomMenu_state");
const cvIncompleteBannerDismissed = ref(false);

watch(
  () => route.query.edit,
  (edit) => {
    if (edit === "basic") tab.value = 1;
  },
  { immediate: true },
);

const cvSlug = computed(() => {
  const value = user.value?.cv_slug;
  return typeof value === "string" && value.trim() ? value.trim() : "";
});

const requestURL = useRequestURL();

const cvSharePath = computed(() => (cvSlug.value ? `/cv/${cvSlug.value}` : ""));

const cvShareUrl = computed(() =>
  cvSlug.value ? `${requestURL.host}/cv/${cvSlug.value}` : "",
);

const showCvIncompleteBanner = computed(
  () =>
    !isResumeBasicInfoComplete(user.value) &&
    !cvIncompleteBannerDismissed.value &&
    !isWelcomeVisible.value,
);

onMounted(async () => {
  if (!import.meta.client) return;
  cvIncompleteBannerDismissed.value =
    localStorage.getItem(BANNER_STORAGE_KEY) === "1";

  await ensureFullProfile();
});

function dismissCvIncompleteBanner() {
  cvIncompleteBannerDismissed.value = true;
  if (import.meta.client) {
    localStorage.setItem(BANNER_STORAGE_KEY, "1");
  }
}

watch(
  () => isResumeBasicInfoComplete(user.value),
  (complete) => {
    if (!complete || !import.meta.client) return;
    cvIncompleteBannerDismissed.value = false;
    localStorage.removeItem(BANNER_STORAGE_KEY);
  },
);

async function goToSection(item: CvCompletionItem) {
  tab.value = item.tab;
  expandedCvCompletion.value = false;
  await nextTick();
  document
    .getElementById(`section-${item.key}`)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function copyCvShareUrl() {
  if (!cvShareUrl.value) return;
  try {
    await copyToClipboard(cvShareUrl.value);
    $toast.success("آدرس کپی شد");
  } catch {
    // clipboard unavailable
  }
}

async function downloadPdf() {
  if (downloadingPdf.value || !import.meta.client) return;

  downloadingPdf.value = true;
  try {
    const blob = await api.get<Blob>("/cv/pdf-link", {
      responseType: "blob",
      headers: {
        Accept: "application/pdf",
      },
    });

    if (!(blob instanceof Blob) || blob.size === 0) {
      $toast.error("دانلود رزومه ممکن نشد");
      return;
    }

    if (
      blob.type.includes("json") ||
      blob.type.includes("text") ||
      blob.type.includes("html")
    ) {
      $toast.error("دانلود رزومه ممکن نشد");
      return;
    }

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = "resume.pdf";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    $toast.error("دانلود رزومه ممکن نشد");
  } finally {
    downloadingPdf.value = false;
  }
}
</script>
