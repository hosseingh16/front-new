<template>
  <div class="bg-surface-50">
    <section
      class="bg-[url('/images/bg-6.png')] md:bg-[url('/images/bg-5.png')] bg-no-repeat bg-top md:bg-position-[center_-150px]"
    >
      <div class="custom-pad flex flex-col items-center gap-4">
        <h1
          class="font-yb-bold text-[23px] lg:text-[46px] lg:leading-[1.7] text-center text-brand-secondary mt-12 md:mt-28"
        >
          های‌حساب؛ نقطه اتصال
          <span class="text-brand-primary-focus">حسابداران</span>
          و کسب‌وکارها
        </h1>
        <p class="font-semibold text-[18px] leading-[1.7] text-center text-brand-text-tertiary">
          از جذب حسابدار متخصص و دریافت خدمات مالی تا فرصت‌های شغلی و پروژه‌های حسابداری
        </p>
        <div class="flex flex-wrap gap-2 mt-5 justify-center">
          <div class="flex w-brand-hero-cta max-w-full flex-col items-center justify-center">
            <span class="text-sm text-brand-text-passive py-2">برای کسب و کارها</span>
            <IntentLink
            :to="paths.employer.adsCreate"
            role="employer"
            class="btn btn-brand-primary w-full"
          >
            <Icon
              name="svg:work-history-2"
              mode="svg"
              size="24"
              class="[&_path]:stroke-white"
            />
            ثبت آگهی
          </IntentLink>
          </div>
          <div class="flex w-brand-hero-cta max-w-full flex-col items-center justify-center">
            <span class="text-sm text-brand-text-passive py-2">برای حسابداران</span>
            <m-button variant="secondary-outline" to="/jobs" class="w-full">
              <Icon
                name="svg:search-1"
                mode="svg"
                size="24"
                class="[&_path]:stroke-current"
              />
              فرصت های شغلی
            </m-button>
          </div>
        </div>
        <HomeSearchBox class="md:max-w-[747px]" />
      </div>
    </section>

    <!-- [START] Jobs -->
    <section class="custom-pad mt-28">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h2 class="text-brand-secondary font-semibold text-xl">
          جدیدترین فرصت‌های شغلی حسابداری
        </h2>
        <m-toggle
          v-model="jobType"
          tone="brand"
          :items="HOME_JOB_TYPE_OPTIONS"
        />
      </div>
      <div class="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <template v-if="opportunitiesLoading">
          <ItemBox
            v-for="n in HOME_OPPORTUNITIES_LIMIT"
            :key="`skeleton-${n}`"
            variant="ad"
            appearance="brand"
            loading
          />
        </template>
        <template v-else>
          <ItemBox
            v-for="opportunity in opportunities"
            :key="`${opportunity.type}-${opportunity.item.id}`"
            appearance="brand"
            :variant="opportunity.type === 'project' ? 'project' : 'ad'"
            :item="opportunity.item"
          />
        </template>
      </div>
      <div class="mt-6 flex justify-center">
        <button
          class="btn border-2 border-brand-secondary bg-transparent text-brand-secondary"
          @click="navigateTo('/jobs')"
        >
          مشاهده همه
          <icons-arrow color="#00115b" :size="15" class="mr-1" />
        </button>
      </div>
    </section>
    <!-- [END] Jobs -->

    <UiSeparator class="mt-16" />

    <!-- [START] Services -->
    <section class="custom-pad mt-16 flex flex-col items-center gap-6">
      <div
        class="flex w-full max-w-[748px] flex-col items-center gap-2 text-center"
      >
        <h2
          class="w-full font-yb-bold text-h1 leading-[1.7] text-brand-secondary"
        >
          های‌حساب چه خدماتی به حسابداران و کسب‌وکارها ارائه می‌دهد؟
        </h2>
        <p
          class="w-full text-lg font-semibold leading-[1.7] text-brand-text-tertiary"
        >
          یک شبکه تخصصی برای حسابداران و کسب‌وکارها
        </p>
      </div>
      <div
        class="grid w-full max-w-[1136px] grid-cols-1 items-stretch gap-4 md:max-[1439px]:grid-cols-2 min-[1440px]:grid-cols-4"
      >
        <article
          v-for="item in services"
          :key="item.title"
          class="group relative flex h-full flex-col items-center gap-6 overflow-hidden rounded-2xl border border-brand-primary-16 bg-brand-gray-surface px-4 py-6"
        >
          <div
            class="pointer-events-none absolute inset-0 bg-[linear-gradient(-50.124deg,var(--color-brand-gradient-from)_44.591%,var(--color-brand-gradient-to)_130.58%)] opacity-0 transition-opacity duration-200 ease-linear group-hover:opacity-100"
            aria-hidden="true"
          />
          <div class="relative flex w-full flex-col items-start gap-1">
            <span
              class="inline-flex h-6 items-center rounded-lg bg-brand-info-bg px-1 text-caption font-semibold leading-[1.7] text-brand-info"
            >
              {{ item.badge }}
            </span>
            <h3
              class="font-yb-bold text-[19px] leading-[1.7] text-brand-secondary transition-colors duration-200 ease-linear group-hover:text-brand-gray-light"
            >
              {{ item.title }}
            </h3>
            <p
              class="text-caption font-semibold leading-[1.7] text-brand-text-tertiary transition-colors duration-200 ease-linear group-hover:text-brand-gray-light"
            >
              {{ item.text }}
            </p>
          </div>
          <IntentLink
            v-if="item.role"
            :to="item.to"
            :role="item.role"
            :class="serviceButtonClass"
          >
            {{ item.btnText }}
            <img
              :src="item.icon"
              alt=""
              width="24"
              height="24"
              class="shrink-0"
            />
          </IntentLink>
          <NuxtLink v-else :to="item.to" :class="serviceButtonClass">
            {{ item.btnText }}
            <img
              :src="item.icon"
              alt=""
              width="24"
              height="24"
              class="shrink-0"
            />
          </NuxtLink>
        </article>
      </div>
    </section>
    <!-- [END] Services -->

    <!--
      [HIDDEN] Trust bar — partner logos and platform stats.
      Temporarily disabled; will be re-enabled once real partner data is available.
    -->
    <!-- <TrustBar /> -->

    <!--
      [HIDDEN] User testimonials section.
      Temporarily disabled; will be re-enabled with verified customer reviews.
    -->
    <!--
    <Testimonials
      badge="تجربه کاربران ما"
      title="آنچه کاربران درباره های‌حساب می‌گویند"
      subtitle="نظرات کارفرمایان و حسابدارانی که با های‌حساب همکاری داشته‌اند"
      :testimonials="testimonials"
      badge-class="mt-20"
    />
    -->

    <UiSeparator class="mt-12" />

    <!-- [START] FAQ -->
    <FaqSection
      class="mt-12"
      tone="brand"
      :show-patterns="false"
      title="پاسخ به رایج‌ترین سوالات درباره خدمات های‌حساب"
      subtitle="برای یافتن پاسخ، می‌توانید از دسته‌بندی‌های زیر استفاده کنید"
      :categories="homeFaqCategories"
      :items="homeFaqs"
    />
    <!-- [END] FAQ -->

    <UiSeparator class="mt-12" />

    <section class="custom-pad mt-8 flex flex-col items-center gap-6 pb-8">
      <div class="flex flex-col items-center gap-[9px] text-center">
        <h2 class="font-yb-bold text-[25px] leading-[1.7] text-brand-secondary">
          مقالات آموزشی و تخصصی حسابداری های‌حساب
        </h2>
        <p class="text-lg font-semibold leading-[1.7] text-brand-text-tertiary">
          آموزشی -خبری - مسیرشغلی
        </p>
      </div>
      <div
        class="grid w-full max-w-[932px] grid-cols-1 gap-6 md:grid-cols-[450fr_458fr]"
      >
        <article v-if="posts[0]" class="flex min-w-0 flex-col">
          <div class="relative h-[250px] overflow-hidden rounded-t-lg">
            <NuxtImg
              :src="posts[0].image"
              :alt="posts[0].alt_text || ''"
              class="size-full object-cover"
            />
            <img
              :src="blogFeatureFade"
              alt=""
              width="451"
              height="167"
              class="pointer-events-none absolute inset-x-0 bottom-0 h-[167px] w-full"
            />
            <img
              :src="blogFeatureLogo"
              alt=""
              width="40"
              height="24"
              class="pointer-events-none absolute bottom-[22px] left-1/2 -translate-x-1/2"
            />
          </div>
          <div
            class="flex flex-col gap-2 rounded-b-lg bg-brand-secondary px-3 py-4 text-right"
          >
            <span
              v-if="postCategory(posts[0])"
              class="inline-flex h-8 items-center self-start rounded-xl bg-brand-primary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-primary"
            >
              {{ postCategory(posts[0]) }}
            </span>
            <NuxtLink
              v-if="posts[0].link"
              :to="posts[0].link"
              target="_blank"
              class="font-yb-bold text-lg leading-[1.7] text-white hover:opacity-80"
            >
              {{ posts[0].title }}
            </NuxtLink>
            <p v-else class="font-yb-bold text-lg leading-[1.7] text-white">
              {{ posts[0].title }}
            </p>
            <p
              class="line-clamp-2 text-sm leading-[1.7] text-brand-gray-medium"
            >
              {{ postPlainText(posts[0].excerpt) }}
            </p>
            <div class="flex items-center justify-between gap-2">
              <span
                v-if="postReadingTime(posts[0])"
                class="flex min-w-0 items-center gap-1 text-caption leading-[1.7] text-brand-gray-medium"
              >
                <img
                  :src="blogTimerLight"
                  alt=""
                  width="16"
                  height="16"
                  class="shrink-0"
                />
                {{ postReadingTime(posts[0]) }}
              </span>
              <span v-else />
              <NuxtLink
                v-if="posts[0].link"
                :to="posts[0].link"
                target="_blank"
                class="flex h-10 shrink-0 items-center gap-1 rounded-lg px-4 text-base font-semibold leading-[1.7] text-brand-primary"
              >
                ادامه مطلب
                <img
                  :src="blogChevronLg"
                  alt=""
                  width="24"
                  height="24"
                  class="shrink-0"
                />
              </NuxtLink>
            </div>
          </div>
        </article>
        <div class="flex min-w-0 flex-col gap-6">
          <article
            v-for="post in posts.slice(1, 4)"
            :key="post.id || post.link"
            class="flex min-h-[136px] items-center gap-2 rounded-lg bg-white p-2"
          >
            <NuxtImg
              :src="post.image || '/images/img-16.png'"
              :alt="post.alt_text || ''"
              class="aspect-[162/119] w-[162px] max-w-[40%] shrink-0 rounded-lg object-cover"
            />
            <div class="flex min-w-0 flex-1 flex-col gap-2 text-right">
              <span
                v-if="postCategory(post)"
                class="inline-flex h-6 items-center self-start rounded-lg bg-brand-primary-8 px-1 text-caption font-semibold leading-[1.7] text-brand-primary"
              >
                {{ postCategory(post) }}
              </span>
              <NuxtLink
                v-if="post.link"
                :to="post.link"
                target="_blank"
                class="line-clamp-2 text-sm font-semibold leading-[1.7] text-brand-text hover:opacity-80"
              >
                {{ post.title }}
              </NuxtLink>
              <p
                v-else
                class="line-clamp-2 text-sm font-semibold leading-[1.7] text-brand-text"
              >
                {{ post.title }}
              </p>
              <div class="flex items-center justify-between gap-2">
                <span
                  v-if="postReadingTime(post)"
                  class="flex min-w-0 items-center gap-1 text-caption leading-[1.7] text-brand-text-passive"
                >
                  <img
                    :src="blogTimer"
                    alt=""
                    width="16"
                    height="16"
                    class="shrink-0"
                  />
                  {{ postReadingTime(post) }}
                </span>
                <span v-else />
                <NuxtLink
                  v-if="post.link"
                  :to="post.link"
                  target="_blank"
                  class="flex h-8 shrink-0 items-center gap-1 rounded-md px-3 text-sm font-semibold leading-[1.7] text-brand-primary"
                >
                  ادامه مطلب
                  <img
                    :src="blogChevron"
                    alt=""
                    width="20"
                    height="20"
                    class="shrink-0"
                  />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import HomeSearchBox from "~/components/Elements/HomeSearchBox.vue";
import blogChevron from "~/assets/images/home/blog-chevron.svg";
import blogChevronLg from "~/assets/images/home/blog-chevron-lg.svg";
import blogFeatureFade from "~/assets/images/home/blog-feature-fade.svg";
import blogFeatureLogo from "~/assets/images/home/blog-feature-logo.svg";
import blogTimer from "~/assets/images/home/blog-timer.svg";
import blogTimerLight from "~/assets/images/home/blog-timer-light.svg";
import serviceNotepadIcon from "~/assets/images/home/service-notepad.svg";
import serviceUsersIcon from "~/assets/images/home/service-users.svg";
import serviceWorkHistoryIcon from "~/assets/images/home/service-work-history.svg";
import ItemBox from "~/components/Elements/item-box.vue";
// import Testimonials from "~/components/Elements/Testimonials.vue";
// import TrustBar from "../components/Elements/TrustBar.vue";
// import type { Testimonial } from "~/components/Elements/Testimonials.vue";
import type { AdList } from "~/types";
import type { ApiResponse } from "~/types/api";
import type { Opportunity } from "~/types/opportunity";
import FaqSection from "~/components/Elements/FaqSection.vue";
import { FAQ_TYPE, faqs } from "~/data/faqs";
import type { AccountRole } from "~/features/account/types";
import { paths } from "~/routes";
import { matchesEmploymentType } from "~/utils/ad-seo";
import { asyncDataCacheKey } from "~/utils/async-data-cache-key";
import { buildHomeOrganizationWebsiteSchema } from "~/utils/ad-job-posting-schema";

type HomeJobType = "all" | "full_time" | "part_time" | "project_based";

const HOME_OPPORTUNITIES_LIMIT = 6;

const HOME_JOB_TYPE_OPTIONS: Array<{ title: string; value: HomeJobType }> = [
  { title: "همه", value: "all" },
  { title: "تمام وقت", value: "full_time" },
  { title: "پاره وقت", value: "part_time" },
  { title: "پروژه", value: "project_based" },
];

const jobType = ref<HomeJobType>("all");
// const testimonials: Testimonial[] = [
//   {
//     text: "ما دنبال یک حسابدار دقیق و با‌تجربه بودیم. در این سایت خیلی راحت آگهی گذاشتیم. رزومه‌هایی که دریافت کردیم دقیق و فیلترشده بودند و سریع به نتیجه رسیدیم.",
//     name: "فرزاد فرحزاد",
//     role: "مدیر منابع انسانی موسسه کاسپین",
//     image: "bank3.png",
//     avatarClass: "from-[#FFE68C] to-[#FFF5CC] p-0",
//   },
//   {
//     text: "فرآیند ثبت پروژه و دسترسی به نیروهای متخصص برای ما بسیار ساده و سریع بود. این پلتفرم کمک کرد در زمان کوتاه‌تری نیروی مناسب تیم مالی‌مان را پیدا کنیم.",
//     name: "مریم یاوری",
//     role: "مدیر ارشد منابع انسانی",
//     image: "bank1.png",
//     avatarClass: "from-[#AFAAD4] to-[#FFFFFF] p-2",
//     imageClass: "w-[80%]",
//   },
//   {
//     text: "با بانک رزومه های‌حساب توانستیم بدون آگهی‌نویسی، حسابدار مناسب شرکت را پیدا کنیم. فیلترهای تخصصی واقعاً در صرفه‌جویی زمان مؤثر بودند.",
//     name: "مسعود شاه‌مرادی",
//     role: "بنیان‌گذار خانومی",
//     image: "bank2.png",
//     avatarClass: "from-[#82E8F2] to-[#FFFFFF] p-2",
//   },
// ];
const HOME_FAQ_PROJECT = 5;

function faqAnswer(question: string) {
  return faqs.find((item) => item.question === question)?.answer ?? "";
}

type HomePost = {
  id?: number | string;
  link?: string;
  excerpt?: string;
  title?: string;
  alt_text?: string;
  image?: string;
  category?: string;
  category_name?: string;
  reading_time?: string | number;
  read_time?: string | number;
};

function postCategory(post: HomePost) {
  return post.category || post.category_name || "";
}

function postReadingTime(post: HomePost) {
  const value = post.reading_time ?? post.read_time;
  if (value == null || value === "") return "";
  return typeof value === "number" ? `${value} دقیقه مطالعه` : String(value);
}

function postPlainText(value: unknown) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\[&hellip;\]|&hellip;/g, "…")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const homeFaqCategories = [
  { id: FAQ_TYPE.general, label: "عمومی" },
  { id: FAQ_TYPE.hiring, label: "استخدام حسابدار" },
  { id: HOME_FAQ_PROJECT, label: "پروژه حسابداری" },
  { id: FAQ_TYPE.resume, label: "رزومه ساز" },
];

const homeFaqs = [
  {
    type: FAQ_TYPE.general,
    question: "های‌حساب چیست و چه خدماتی ارائه می‌دهد ؟",
    answer: faqAnswer("های‌حساب چیست؟"),
  },
  {
    type: FAQ_TYPE.general,
    question: "آیا استفاده از خدمات های‌حساب هزینه دارد ؟",
    answer: faqAnswer("آیا استفاده از سایت برای کاربران هزینه دارد؟"),
  },
  {
    type: FAQ_TYPE.general,
    question: "چه کسانی می‌توانند از خدمات های‌حساب استفاده کنند؟",
    answer: faqAnswer("چه کسانی می‌توانند از خدمات سایت استفاده کنند؟"),
  },
  ...faqs
    .filter((item) => item.type === FAQ_TYPE.hiring)
    .map((item) => ({ ...item })),
  ...faqs
    .filter(
      (item) =>
        item.type === FAQ_TYPE.hiring && item.question.includes("پروژه"),
    )
    .map((item) => ({ ...item, type: HOME_FAQ_PROJECT })),
  ...faqs
    .filter((item) => item.type === FAQ_TYPE.resume)
    .map((item) => ({ ...item })),
];

const serviceButtonClass =
  "btn btn-brand-secondary-outline relative mt-auto h-10 w-[206px] max-w-full group-hover:border-brand-primary! group-hover:bg-brand-primary! group-hover:text-brand-secondary!";

const services: {
  badge: string;
  title: string;
  text: string;
  btnText: string;
  to: string;
  icon: string;
  role?: AccountRole;
}[] = [
  {
    badge: "رزومه ساز",
    title: "رزومه ساز حسابداری",
    text: "با رزومه ساز حسابداری، رزومه حرفه ای و استاندارد خود را بسازید و برای فرصت های شغلی حسابداری اقدام کنید.",
    btnText: "ساخت رزومه",
    to: "/dashboard/cv",
    role: "job_seeker",
    icon: serviceWorkHistoryIcon,
  },
  {
    badge: "استخدام حسابدار",
    title: "استخدام و جذب حسابدار",
    text: "برای استخدام حسابدار و جذب نیرو، آگهی استخدام ثبت کنید و رزومه حسابداران متخصص را بررسی کنید.",
    btnText: "جذب نیرو",
    to: paths.employer.adsCreate,
    role: "employer",
    icon: serviceUsersIcon,
  },
  {
    badge: "فرصت های شغلی",
    title: "فرصت های شغلی حسابداری",
    text: "جدیدترین فرصت های شغلی حسابداری را مشاهده کنید و رزومه خود را برای شرکت ها و کسب و کارهای فعال ارسال کنید.",
    btnText: "مشاهده فرصت ها",
    to: "/jobs",
    icon: serviceWorkHistoryIcon,
  },
  {
    badge: "پروژه حسابداری",
    title: "پروژه حسابداری و مالیاتی",
    text: "پروژه حسابداری، امور مالی و اظهارنامه مالیاتی الکترونیکی خود را به مشاوران و حسابداران تایید شده بسپارید.",
    btnText: "ایجاد پروژه",
    to: paths.employer.projectsCreate,
    role: "employer",
    icon: serviceNotepadIcon,
  },
];

const api = useApi();

function filterOpportunities(
  items: Opportunity[],
  type: HomeJobType,
): Opportunity[] {
  if (type === "project_based") {
    return items.filter(
      (item) =>
        item.type === "project" ||
        (item.type === "ad" &&
          matchesEmploymentType(
            (item.item as AdList).employment_type,
            "project_based",
          )),
    );
  }

  if (type === "all") {
    return items;
  }

  return items.filter(
    (item) =>
      item.type === "ad" &&
      matchesEmploymentType((item.item as AdList).employment_type, type),
  );
}

const { data: opportunitiesData, pending: opportunitiesLoading } =
  useCachedAsyncData(
    () =>
      asyncDataCacheKey("home-opportunities", {
        type: jobType.value,
        count: HOME_OPPORTUNITIES_LIMIT,
      }),
    async () => {
      const type = jobType.value;
      const query: Record<string, string | number | undefined> = {
        count: HOME_OPPORTUNITIES_LIMIT,
      };

      if (type !== "all") {
        query.employment_type = type;
      }

      const result = await api.get<ApiResponse<Opportunity[]>>(
        "/opportunities",
        { query },
      );

      return filterOpportunities(result.data ?? [], type).slice(
        0,
        HOME_OPPORTUNITIES_LIMIT,
      );
    },
  );

const { data: postsData } = useCachedAsyncData(
  "home-posts",
  async () => {
    const result = await api.get<ApiResponse>("/posts");
    return Array.isArray(result.data) ? result.data : [];
  },
  { default: () => [] },
);

const opportunities = computed(() => opportunitiesData.value ?? []);
const posts = computed<HomePost[]>(() =>
  Array.isArray(postsData.value) ? (postsData.value as HomePost[]) : [],
);

useSeoMeta({
  title: "سایت استخدام حسابدار و خدمات حسابداری",
  description:
    "های‌حساب، پلی میان حسابداران و کارفرمایان؛ برای رشد حرفه‌ای حسابداران و پاسخ به نیازهای مالی و حسابداری کسب‌وکارها.",
});

const siteConfig = useSiteConfig();
useHead(() => ({
  script: [
    {
      key: "ld-org-website",
      type: "application/ld+json",
      innerHTML: JSON.stringify(
        buildHomeOrganizationWebsiteSchema(siteConfig.url || "https://hihesab.com"),
      ),
    },
  ],
}));
</script>
