<template>
  <div :dir="direction" class="w-full bg-white text-brand-text">
    <section class="pb-6 pt-6 lg:pb-8 lg:pt-9">
      <div class="custom-pad mx-auto w-full max-w-[1536px]">
      <nav class="flex items-center gap-2 text-[13px] leading-[1.7] text-brand-text-passive">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 transition-colors hover:text-brand-primary"
        >
          <Icon name="svg:home" size="16" />
          خانه
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <span>خدمات</span>
        <span aria-hidden="true">/</span>
        <span class="text-brand-text-tertiary">کارفرمایان</span>
      </nav>

      <div class="mx-auto mt-6 flex max-w-[828px] flex-col items-center gap-6 lg:mt-4">
        <div class="flex flex-col items-center gap-4">
          <span
            class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
          >
            بستر تخصصی جذب و همکاری با حسابداران
          </span>
          <div class="flex flex-col items-center gap-2 text-center">
            <h1
              class="font-yb-bold text-[28px] leading-normal text-brand-secondary lg:text-[36px]"
            >
              پلی میان کسب‌وکارها و متخصصان حسابداری و مالی
            </h1>
            <p
              class="text-base font-semibold leading-8 text-black lg:text-xl lg:leading-[35px]"
            >
              در های‌حساب می‌توانید برای جذب نیروی حسابداری آگهی منتشر کنید و
              پروژه‌های حسابداری و تنظیم اظهارنامه مالیاتی خود را به متخصصان
              بسپارید.
            </p>
          </div>
        </div>
        <div class="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center">
          <IntentLink
            :to="paths.employer.taxReturnCreate"
            role="employer"
            class="btn btn-brand-secondary-outline w-full px-4 text-base sm:w-auto"
          >
            درخواست اظهارنامه مالیاتی
          </IntentLink>
          <IntentLink
            :to="paths.employer.adsCreate"
            role="employer"
            class="btn btn-brand-primary w-full px-4 text-base sm:w-[179px]"
          >
            ثبت آگهی جدید
          </IntentLink>
        </div>
      </div>

      <img
        :src="heroIllustration"
        alt="نمای همکاری کارفرما با حسابداران در های‌حساب"
        width="1137"
        height="252"
        class="mx-auto mt-8 h-auto w-full max-w-[1137px]"
      />
      </div>
    </section>

    <!--
    <section
      class="bg-[linear-gradient(90deg,rgba(0,176,224,0.08),rgba(0,17,91,0.08))] py-6"
    >
      <div class="custom-pad mx-auto flex w-full max-w-[1536px] flex-col items-center gap-10">
        <h2
          class="text-center font-yb-bold text-2xl leading-[1.7] text-brand-secondary lg:text-[28px]"
        >
          های‌حساب ، مورد اعتماد بهترین سازمان‌ها در جذب حرفه ای ها
        </h2>
        <div
          class="flex w-full flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between"
          dir="ltr"
        >
          <div class="flex w-full gap-3 overflow-x-auto lg:w-auto">
            <article
              v-for="company in companies"
              :key="company.logo"
              class="flex w-[92px] shrink-0 flex-col items-center gap-2 rounded-lg border border-brand-secondary-16 bg-white p-2"
            >
              <img
                :src="company.logo"
                alt=""
                :width="company.width"
                :height="company.height"
                class="h-12 w-auto"
              />
              <div class="text-center" dir="rtl">
                <p class="text-xs font-semibold leading-normal text-black">
                  بانک سامان
                </p>
                <p class="text-[10px] font-semibold leading-normal text-[#7b8290]">
                  5 فرصت شغلی
                </p>
              </div>
            </article>
          </div>
          <div class="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 lg:flex lg:w-auto">
            <div
              v-for="stat in trustStats"
              :key="stat.label"
              class="flex h-[94px] min-w-[146px] flex-col items-center justify-center gap-2 rounded border border-brand-border px-4 py-2 text-center"
            >
              <p class="font-yb-extraBold text-[34px] leading-none text-brand-secondary">
                {{ stat.value }}
              </p>
              <p class="text-lg font-semibold leading-[1.7] text-brand-text-tertiary">
                {{ stat.label }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    -->

    <section class="bg-brand-gray-light py-10 lg:py-16">
      <div class="custom-pad mx-auto w-full max-w-[1536px]">
        <div class="mx-auto flex max-w-[976px] flex-col items-center gap-6">
          <div class="flex flex-col items-center gap-4 text-center">
            <span
              class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
            >
              ارزش ها
            </span>
            <h2
              class="font-yb-bold text-xl leading-[1.7] text-brand-secondary lg:text-[23px]"
            >
              های‌حساب برای کارفرما چه کاری انجام می‌دهد؟
            </h2>
          </div>

          <article
            v-for="card in serviceCards"
            :key="card.title"
            class="flex w-full flex-col gap-6 rounded-lg bg-white p-4 lg:flex-row lg:items-center lg:gap-10 lg:p-8"
          >
            <div
              class="flex min-w-0 flex-1 flex-col gap-4"
              :class="card.featureFirst ? 'order-2' : 'order-2 lg:order-1'"
            >
              <div class="flex flex-col gap-1">
                <div
                  v-for="(point, index) in card.points"
                  :key="point"
                  class="flex items-center gap-2.5"
                >
                  <div class="flex w-7 shrink-0 flex-col items-center">
                    <span
                      v-if="index < card.points.length - 1"
                      class="inline-flex h-8 w-7 items-center justify-center rounded-brand-xl bg-brand-primary-8 font-yb-bold text-[21px] leading-[1.7] text-brand-secondary"
                    >
                      {{ index + 1 }}
                    </span>
                    <span
                      v-else
                      class="inline-flex h-8 w-7 items-center justify-center rounded-brand-xl bg-[#009f6514]"
                    >
                      <img :src="iconCheck" alt="" width="24" height="24" />
                    </span>
                    <span
                      v-if="index < card.points.length - 1"
                      class="mt-1 h-2.5 w-px bg-brand-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p class="min-w-0 flex-1 text-start text-base font-semibold leading-[1.7] text-brand-text">
                    {{ point }}
                  </p>
                </div>
              </div>
              <IntentLink
                :to="card.to"
                role="employer"
                class="inline-flex h-10 w-full items-center justify-center gap-1 rounded-lg bg-brand-primary-8 px-4 text-base font-semibold leading-[1.7] text-brand-primary transition-colors hover:bg-brand-primary-16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary active:bg-brand-primary-16"
              >
                {{ card.action }}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  class="shrink-0"
                >
                  <path
                    d="M14 6L8 12L14 18"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </IntentLink>
            </div>

            <div
              class="flex h-[207px] w-full shrink-0 flex-col items-center justify-center gap-2.5 rounded-lg px-6 text-center shadow-[0px_4px_7.5px_rgba(0,0,0,0.05)] lg:w-[368px]"
              :class="[card.panelClass, card.featureFirst ? 'order-1' : 'order-1 lg:order-2']"
            >
              <div class="relative size-20">
                <div
                  class="absolute inset-0 rounded-2xl border"
                  :class="card.iconTileClass"
                />
                <img
                  :src="card.icon"
                  alt=""
                  width="50"
                  height="50"
                  class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <p class="font-yb-bold text-[21px] leading-[1.7]" :class="card.titleClass">
                {{ card.title }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="py-10 lg:py-16">
      <div class="custom-pad mx-auto w-full max-w-[1536px]">
      <div class="relative mx-auto max-w-[1136px]">
        <div class="relative overflow-hidden rounded-2xl px-4 pb-28 pt-8 lg:px-10">
          <img
            :src="resumeBackground"
            alt=""
            width="1136"
            height="445"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div class="relative mx-auto flex max-w-[972px] flex-col items-center gap-2 text-center">
            <span
              class="inline-flex h-8 items-center rounded-brand-xl bg-brand-primary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-primary"
            >
              بانک رزومه
            </span>
            <h2 class="font-yb-bold text-2xl leading-[1.7] text-[#f2f2f2] lg:text-[28px]">
              استفاده از بانک رزومه حسابداران
            </h2>
            <p class="font-yb-bold text-base leading-[1.7] text-[#f2f2f2] lg:text-lg">
              به رزومه حسابداران آماده همکاری دسترسی داشته باشید و بر اساس مهارت، سابقه، شهر و نوع همکاری، گزینه مناسب را پیدا کنید.
            </p>
            <img
              :src="resumePreview"
              alt="نمونه فیلتر و کارت‌های بانک رزومه"
              width="567"
              height="201"
              class="mt-6 h-auto w-full max-w-[567px]"
            />
          </div>
        </div>
        <div class="relative z-10 -mt-16 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <article
            v-for="feature in resumeFeatures"
            :key="feature.title"
            class="rounded-lg border-s-[3px] border-brand-primary bg-white p-4"
          >
            <h3
              class="flex h-8 items-center justify-center border-s-2 border-brand-primary bg-brand-primary-8 px-2 text-center text-base font-bold leading-[1.7] text-[#001926]"
            >
              {{ feature.title }}
            </h3>
            <p class="mt-2 text-justify text-sm font-semibold leading-[1.7] text-brand-text">
              {{ feature.description }}
            </p>
          </article>
        </div>
      </div>
      </div>
    </section>

    <section class="bg-white py-10 lg:py-16">
      <div class="custom-pad mx-auto w-full max-w-[1536px]">
        <div class="mx-auto flex max-w-[1016px] flex-col items-center gap-10">
          <div class="flex max-w-[750px] flex-col items-center gap-2 text-center">
            <span
              class="inline-flex h-8 items-center rounded-brand-xl bg-[#e8edf7] px-2 text-sm font-semibold leading-[1.7] text-brand-primary"
            >
              فرآیندکار
            </span>
            <h2 class="font-yb-bold text-2xl leading-[1.7] text-black lg:text-[28px]">
              فرایند استفاده از خدمات های‌حساب برای کارفرمایان چگونه است؟
            </h2>
          </div>

          <div class="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div class="order-2 flex w-full flex-col gap-6 lg:order-1 lg:w-[560px]">
              <div
                v-for="(step, index) in processSteps"
                :key="step.title"
                class="overflow-hidden rounded-lg"
              >
                <button
                  type="button"
                  class="flex h-16 w-full items-center justify-between gap-3 px-4 text-start"
                  :class="
                    expandedProcessStep === index
                      ? 'bg-brand-secondary text-white'
                      : 'bg-white text-brand-text-secondary'
                  "
                  :aria-expanded="expandedProcessStep === index"
                  @click="toggleProcessStep(index)"
                >
                  <span class="flex min-w-0 flex-1 items-center justify-start gap-3">
                    <span class="shrink-0 text-base leading-none" aria-hidden="true">
                      {{ expandedProcessStep === index ? "−" : "+" }}
                    </span>
                    <span class="text-lg font-semibold leading-[1.7]">
                      {{ index + 1 }} : {{ step.title }}
                    </span>
                  </span>
                  <icons-chevron
                    :color="expandedProcessStep === index ? 'white' : '#1c1c1c'"
                    class="size-6 shrink-0 transition-transform"
                    :class="expandedProcessStep === index ? 'rotate-180' : ''"
                  />
                </button>
                <div
                  v-if="expandedProcessStep === index"
                  class="bg-white px-4 py-4 text-base leading-[1.7] text-brand-text-secondary"
                >
                  {{ step.description }}
                </div>
              </div>
            </div>

            <div
              class="relative order-1 flex h-[320px] w-full max-w-[320px] items-center justify-center lg:order-2"
            >
              <div
                class="absolute size-[250px] rounded-full border border-dashed border-brand-primary/40"
                aria-hidden="true"
              />
              <div
                class="absolute size-[190px] rounded-full border border-dashed border-[#4864e1]/30"
                aria-hidden="true"
              />
              <img
                :src="processBuilding"
                alt=""
                width="126"
                height="143"
                class="relative"
              />
              <span
                class="absolute top-10 inline-flex size-10 items-center justify-center rounded-2xl bg-brand-primary-8 font-yb-bold text-[28px] leading-none text-brand-secondary"
              >
                {{ activeProcessNumber }}
              </span>
              <div
                class="pointer-events-none absolute inset-x-8 bottom-0 h-24 bg-linear-to-b from-transparent to-white"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 lg:py-12">
      <div class="custom-pad mx-auto w-full max-w-[1536px]">
      <div
        class="mx-auto flex w-full max-w-[1136px] flex-col items-center gap-8 hd:flex-row hd:items-center hd:justify-between"
      >
        <div class="flex w-full max-w-[616px] shrink-0 flex-col items-start gap-6">
          <div class="flex w-full max-w-[600px] flex-col items-start gap-2">
            <span
              class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
            >
              مزیت ثبت آگهی در ها‌ی‌حساب
            </span>
            <h2
              class="w-full text-start font-yb-extraBold text-[28px] leading-normal text-brand-secondary lg:text-[34px]"
            >
              آگهی شما را جلوی چشم حسابدارها می‌بریم
            </h2>
            <p class="max-w-[494px] text-start text-lg font-semibold leading-[1.7] text-brand-secondary">
              برای افزایش دیده شدن و جذب سریع حسابدار آگهی استخدام و پروژه شما در شبکه های اجتمائی های‌حساب نیز معرفی می‌شود.
            </p>
          </div>
          <div class="flex w-full flex-col gap-2 min-[680px]:flex-row min-[680px]:flex-nowrap">
            <div
              v-for="channel in channels"
              :key="channel.label"
              class="flex h-11 w-full shrink-0 items-center justify-start gap-2 rounded-lg bg-brand-primary-16 px-2 py-1 min-[680px]:w-[200px]"
            >
              <img :src="channel.icon" alt="" width="30" height="28" class="shrink-0" />
              <span class="whitespace-nowrap text-start text-base font-semibold leading-[1.7] text-brand-secondary">
                {{ channel.label }}
              </span>
            </div>
          </div>
        </div>
        <img
          :src="socialIllustration"
          alt="معرفی آگهی در تلگرام، بله و های‌حساب"
          width="512"
          height="435"
          class="h-auto w-full max-w-[512px] hd:min-w-0 hd:shrink"
        />
      </div>
      </div>
    </section>

    <FaqSection
      class="mt-4"
      tone="brand"
      :show-patterns="false"
      title="سوالی دارید ؟ ما پاسخگو هستیم"
      :categories="faqCategories"
      :items="faqs"
    />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: "landing", direction: "rtl" });

const direction = usePageDirection();

import heroIllustration from "~/assets/images/employers/hero.jpg";
import resumeBackground from "~/assets/images/employers/resume-bg.svg";
import resumePreview from "~/assets/images/employers/resume-preview.svg";
import socialIllustration from "~/assets/images/employers/social-illustration.png";
import processBuilding from "~/assets/images/employers/icon-building.svg";
import iconCheck from "~/assets/images/employers/icon-check.svg";
import iconWorkBlue from "~/assets/images/employers/icon-work-blue.svg";
import iconWorkOrange from "~/assets/images/employers/icon-work-orange.svg";
import iconNewspaper from "~/assets/images/employers/icon-newspaper.svg";
import iconTelegram from "~/assets/images/employers/icon-telegram.svg";
import iconInstagram from "~/assets/images/employers/icon-instagram.svg";
// import logoIranZamin from "~/assets/images/employers/logo-iranzamin.svg";
// import logoEghtesad from "~/assets/images/employers/logo-eghtesad.svg";
// import logoDey from "~/assets/images/employers/logo-dey.svg";
// import logoBlu from "~/assets/images/employers/logo-blu.svg";
// import logoMarkazi from "~/assets/images/employers/logo-markazi.svg";
import FaqSection from "~/components/Elements/FaqSection.vue";
import { FAQ_TYPE, faqsByType } from "~/data/faqs";
import { paths } from "~/routes";

// const companies = [
//   { logo: logoIranZamin, width: 48, height: 48 },
//   { logo: logoEghtesad, width: 48, height: 48 },
//   { logo: logoDey, width: 48, height: 47 },
//   { logo: logoBlu, width: 68, height: 47 },
//   { logo: logoMarkazi, width: 48, height: 48 },
// ];

// const trustStats = [
//   { value: "+2 میلیون", label: "کسب و کار در شبکه" },
//   { value: "+24,000", label: "پروژه و آگهی" },
//   { value: "+24,000", label: "حسابدار حرفه ای" },
// ];

const serviceCards = [
  {
    title: "آگهی استخدام‌تان را ثبت کنید",
    action: "ثبت آگهی استخدام",
    to: paths.employer.adsCreate,
    icon: iconWorkBlue,
    featureFirst: false,
    panelClass:
      "bg-[radial-gradient(120%_140%_at_72%_18%,#00b0e0_0%,#73d4ee_48%,#e6f8fc_100%)]",
    iconTileClass: "border-brand-primary-focus bg-[#e6f8fc]",
    titleClass: "text-brand-secondary",
    points: [
      "تعیین تخصص و مهارت‌های موردنیاز برای جذب هدفمندتر",
      "دیده‌شدن آگهی در میان حسابداران با تخصص‌ها و سوابق متنوع",
      "مقایسه آسان رزومه‌ها با قالب یکسان و دسته‌بندی تخصصی",
      "انتخاب توانمندترین حسابدار",
    ],
  },
  {
    title: "پروژه حسابداری‌تان را ثبت کنید",
    action: "ایجاد پروژه حسابداری",
    to: paths.employer.projectsCreate,
    icon: iconWorkOrange,
    featureFirst: true,
    panelClass:
      "bg-[radial-gradient(120%_140%_at_72%_18%,#d09258_0%,#e3bd99_52%,#f5e8db_100%)]",
    iconTileClass: "border-[#b95c04] bg-[#f5e8db]",
    titleClass: "text-[#3e1f01]",
    points: [
      "مشخص‌کردن نوع پروژه و شرایط همکاری حضوری یا غیرحضوری",
      "دیده‌شدن پروژه توسط حسابداران مسلط به حوزه تخصصی موردنیاز",
      "دریافت و بررسی درخواست‌های همکاری متقاضیان",
      "انتخاب حسابدار متناسب با تخصص و نیاز پروژه",
    ],
  },
  {
    title: "درخواست انجام اظهارنامه مالیاتی",
    action: "درخواست ارسال اظهارنامه",
    to: paths.employer.taxReturnCreate,
    icon: iconNewspaper,
    featureFirst: false,
    panelClass:
      "bg-[radial-gradient(120%_140%_at_72%_18%,#35b385_0%,#6bc7a5_46%,#d5efe5_100%)]",
    iconTileClass: "border-[#009f65] bg-[#d5efe5]",
    titleClass: "text-[#003522]",
    points: [
      "انتخاب مشاور متناسب با شرایط پرونده مالیاتی",
      "کاهش احتمال خطا با بررسی تخصصی مدارک مالیاتی",
      "تعیین هزینه متناسب با شرایط و جزئیات پرونده",
      "تنظیم و ارسال اظهارنامه با همراهی مشاور متخصص",
    ],
  },
];

const resumeFeatures = [
  {
    title: "صرفه‌جویی در زمان استخدام",
    description:
      "بدون نیاز به انتشار آگهی جدید، مستقیماً از بین رزومه‌های آماده و مرتبط انتخاب کنید.",
  },
  {
    title: "دسترسی به نیروهای منتخب",
    description:
      "رزومه های منتخب را ذخیره کنید و هر زمان که نیاز داشتید سریع وارد همکاری شوید.",
  },
  {
    title: "انتخاب آگاهانه و کم ریسک",
    description:
      "با مقایسه مهارت ها ، سوابق و تخصص ها ، بهترین گزینه را با اطمینان بیشتر انتخاب کنید.",
  },
];

const processSteps = [
  {
    title: "انتخاب خدمت موردنظر",
    description:
      "متناسب با نیازتان، از میان استخدام حسابدار، ثبت پروژه حسابداری و درخواست تنظیم اظهارنامه مالیاتی انتخاب کنید.",
  },
  {
    title: "ثبت آگهی یا درخواست",
    description:
      "جزئیات آگهی استخدام، پروژه حسابداری یا درخواست اظهارنامه را تکمیل و ثبت کنید.",
  },
  {
    title: "بررسی متقاضیان و هماهنگی‌های لازم",
    description:
      "رزومه‌ها و درخواست‌های رسیده را بررسی کنید و هماهنگی لازم را با متقاضی انجام دهید.",
  },
  {
    title: "انتخاب متخصص و شروع همکاری",
    description: "متخصص مناسب را انتخاب کنید و همکاری را آغاز کنید.",
  },
];

const channels = [
  { label: "استوری در اینستاگرام", icon: iconInstagram },
  { label: "پست در کانال تلگرام", icon: iconTelegram },
  { label: "پست در کانال بله", icon: iconTelegram },
];

const faqCategories = [
  { id: FAQ_TYPE.hiring, label: "کارفرمایان" },
  { id: FAQ_TYPE.general, label: "عمومی" },
];
const faqs = faqsByType(FAQ_TYPE.hiring, FAQ_TYPE.general);

const expandedProcessStep = ref(0);

const activeProcessNumber = computed(() =>
  expandedProcessStep.value < 0 ? 1 : expandedProcessStep.value + 1,
);

function toggleProcessStep(index: number) {
  expandedProcessStep.value = expandedProcessStep.value === index ? -1 : index;
}

useSeoMeta({
  title: "تأمین نیروی حسابداری تا خدمات مالی کسب‌وکار شما|های‌حساب",
  description:
    "از استخدام حسابدار تا برون‌سپاری پروژه‌های مالی و تنظیم و ارسال اظهارنامه، نیازهای حسابداری کسب‌وکارتان را در های‌حساب مدیریت کنید.",
});
</script>
