<template>
  <div class="overflow-x-clip bg-white text-brand-text">
    <section class="bg-brand-gradient-from">
      <div
        class="mx-auto flex w-full max-w-[1136px] flex-col gap-8 px-5 pb-12 pt-8 xl:flex-row xl:items-start xl:gap-7 xl:px-0 xl:pb-[50px] xl:pt-[50px]"
      >
        <div
          class="flex w-full min-w-0 flex-col items-stretch text-start xl:w-[561px] xl:max-w-[561px] xl:shrink-0 xl:pt-[67px]"
        >
          <span
            class="inline-flex h-8 w-fit items-center self-start rounded-brand-xl bg-brand-primary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-primary"
          >
            ساخت رزومه در کمتر از ۵ دقیقه
          </span>
          <h1
            class="mt-4 font-yb-extraBold text-[28px] leading-normal text-brand-gray-light sm:text-[34px]"
          >
            با رزومه‌ساز حسابداری رایگان،
            <br />
            <span class="text-brand-primary">مهارت‌هایت</span>
            را کامل نشان بده
          </h1>
          <p
            class="mt-2 max-w-[492px] self-start text-base font-semibold leading-[1.7] text-brand-gray-medium sm:text-lg"
          >
            مهارت‌ها، نرم‌افزارها و تجربه حسابداری‌ات را در یک رزومه تخصصی ثبت
            کن و شانس دیده‌شدنت توسط کارفرما را بیشتر کن.
          </p>
          <div
            class="mt-8 flex w-full flex-col gap-2 sm:flex-row sm:justify-start"
          >
            <IntentLink
              to="/dashboard/cv"
              role="job_seeker"
              class="btn btn-brand-cyan w-full sm:w-[226px]"
            >
              ساخت رزومه
            </IntentLink>
            <IntentLink
              to="/dashboard/my-resume"
              role="job_seeker"
              class="btn btn-brand-primary-outline w-full sm:w-[226px]"
            >
              مشاهده نمونه رزومه
            </IntentLink>
          </div>
          <ul
            class="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-between sm:gap-6"
          >
            <li
              v-for="item in highlights"
              :key="item.title"
              class="text-start sm:max-w-[198px]"
            >
              <p
                class="text-lg font-semibold leading-[1.7] text-brand-gray-medium"
              >
                {{ item.title }}
              </p>
              <p
                class="text-sm font-semibold leading-[1.7] text-brand-text-passive"
              >
                {{ item.body }}
              </p>
            </li>
          </ul>
        </div>

        <img
          :src="heroResume"
          alt="نمونه رزومه حسابداری ساخته‌شده در های‌حساب"
          width="1096"
          height="1168"
          class="mx-auto h-auto w-full min-w-0 max-w-[548px] xl:mx-0 xl:w-[548px] xl:max-w-[548px] xl:shrink-0"
        />
      </div>
    </section>

    <section class="bg-white px-5 py-6 xl:px-0">
      <div
        class="mx-auto flex w-full max-w-[1136px] flex-col items-center gap-6 rounded-brand-3xl bg-brand-primary-8 p-6"
      >
        <div class="flex flex-col items-center gap-3 text-center">
          <span
            class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
          >
            رزومه ساز تخصصی
          </span>
          <div class="flex max-w-[764px] flex-col gap-2">
            <h2
              class="font-yb-bold text-2xl leading-[1.7] text-brand-secondary sm:text-[28px]"
            >
              چرا حسابدار به رزومه تخصصی نیاز دارد ؟
            </h2>
            <p
              class="text-base font-normal leading-[1.7] text-brand-text-tertiary sm:text-lg"
            >
              با رزومه تخصصی می‌توانید توانایی‌ها و تجربه کاری خود را بهتر
              معرفی کنید و شانس بیشتری برای دیده‌شدن توسط کارفرمایان داشته
              باشید
            </p>
          </div>
        </div>

        <div class="grid w-full grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          <article
            v-for="card in featureCards"
            :key="card.title"
            class="flex flex-col items-center gap-3 rounded-brand-2xl border-[3px] border-brand-primary-16 bg-brand-gray-light p-3 text-center"
          >
            <span
              class="flex size-20 items-center justify-center rounded-brand-2xl border border-brand-primary-focus bg-[#e6f8fc]"
            >
              <img :src="card.icon" alt="" width="50" height="50" />
            </span>
            <h3
              class="font-yb-bold text-[22px] leading-[1.7] text-[#1d1f4e] sm:text-[25px]"
            >
              {{ card.title }}
            </h3>
            <p
              class="max-w-[265px] text-base font-semibold leading-[1.7] text-brand-text-secondary sm:text-lg"
            >
              {{ card.body }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-10 w-full max-w-[1136px] px-5 xl:mt-[86px] xl:px-0">
      <div
        class="flex flex-col items-stretch gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[42px]"
      >
        <div class="flex w-full flex-col items-start gap-4 text-start lg:w-[463px] lg:shrink-0">
          <span
            class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
          >
            رزومه‌ساز های‌حساب
          </span>
          <h2
            class="font-yb-bold text-2xl leading-[1.7] text-brand-secondary sm:text-[28px]"
          >
            رزومه‌ساز های‌حساب چطور به پیدا کردن فرصت‌های شغلی بهتر کمک می‌کند؟
          </h2>
          <IntentLink
            to="/dashboard/cv"
            role="job_seeker"
            class="btn btn-brand-primary w-full sm:w-[179px]"
          >
            رایگان رزومه بساز
          </IntentLink>
        </div>

        <div class="flex w-full flex-col items-center gap-6 lg:w-[611px] lg:shrink-0">
          <article class="relative w-full rounded-[22px] bg-[#eef1f8] px-6 pb-8 pt-28 sm:pt-8">
            <div
              class="absolute -top-2 end-6 size-[100px] sm:end-8 sm:size-[124px]"
              aria-hidden="true"
            >
              <span
                class="absolute left-0 top-7 size-[88px] -rotate-[15deg] rounded-[22px] border border-dashed border-brand-secondary sm:size-[102px]"
              />
              <span
                class="absolute left-3 top-3 size-[88px] rounded-[22px] bg-brand-secondary-16 sm:size-[102px]"
              />
              <template v-if="activeSlide.illustration === 'resume'">
                <img
                  :src="carouselHands"
                  alt=""
                  width="74"
                  height="68"
                  class="absolute left-3 top-7 h-[60px] w-[66px] sm:h-[68px] sm:w-[74px]"
                />
                <img
                  :src="carouselHand"
                  alt=""
                  width="33"
                  height="40"
                  class="absolute left-[78px] top-14 hidden sm:block"
                />
                <img
                  :src="carouselPen"
                  alt=""
                  width="28"
                  height="28"
                  class="absolute left-[76px] top-4 size-7"
                />
                <img
                  :src="carouselUser"
                  alt=""
                  width="18"
                  height="18"
                  class="absolute left-10 top-12 size-[18px] -rotate-6"
                />
              </template>
              <span
                v-else
                class="absolute left-3 top-3 flex size-[88px] items-center justify-center text-brand-primary sm:size-[102px]"
              >
                <Icon :name="activeSlide.icon" size="40" />
              </span>
            </div>
            <div class="text-start sm:pe-[140px]">
              <h3
                class="font-yb-bold text-xl leading-[1.7] text-primary-900 sm:text-[23px]"
              >
                {{ activeSlide.title }}
              </h3>
              <p
                class="mt-2 text-justify text-base font-semibold leading-[1.7] text-brand-text-tertiary sm:text-lg"
              >
                {{ activeSlide.body }}
              </p>
            </div>
          </article>

          <div class="flex items-center gap-4">
            <button
              type="button"
              class="flex size-10 items-center justify-center rounded-brand-lg bg-[#4a4a4a14] text-brand-text-tertiary"
              aria-label="اسلاید بعدی"
              @click="showNextSlide"
            >
              <Icon name="lucide:arrow-right" size="22" />
            </button>
            <div class="flex items-center gap-2">
              <button
                v-for="(slide, index) in slides"
                :key="slide.title"
                type="button"
                class="size-1.5 rounded-[2px]"
                :class="
                  index === activeSlideIndex
                    ? 'bg-brand-primary'
                    : 'bg-text-muted'
                "
                :aria-label="`اسلاید ${index + 1}`"
                @click="activeSlideIndex = index"
              />
            </div>
            <button
              type="button"
              class="flex size-10 items-center justify-center rounded-brand-lg bg-[#4a4a4a14] text-brand-text-tertiary"
              aria-label="اسلاید قبلی"
              @click="showPreviousSlide"
            >
              <Icon name="lucide:arrow-left" size="22" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-14 w-full max-w-[944px] px-5 xl:mt-16 xl:px-0">
      <div class="flex flex-col items-center gap-4 text-center">
        <span
          class="inline-flex h-8 items-center rounded-brand-xl bg-brand-primary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-primary"
        >
          رزومه‌ساز های‌حساب
        </span>
        <h2 class="font-yb-bold text-2xl leading-[1.7] text-black sm:text-[28px]">
          رزومه‌ات در چند مرحله آماده است؟
        </h2>
      </div>

      <div class="mt-6 flex flex-col gap-8 xl:mt-6 xl:gap-[63px]">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          class="flex flex-col items-center gap-4 rounded-brand-2xl px-5 py-6 sm:flex-row sm:justify-center sm:gap-10 xl:gap-[176px] xl:px-20"
          :class="index === 0 ? 'bg-brand-border' : ''"
        >
          <div class="flex items-center gap-6">
            <span
              class="inline-flex h-[94px] w-7 items-center justify-center rounded-full text-sm font-semibold text-white [writing-mode:vertical-rl] rotate-180"
              :class="index === 0 ? 'bg-brand-primary' : 'bg-[#dbdbdb]'"
            >
              {{ step.label }}
            </span>
            <span class="relative size-20 shrink-0">
              <span
                class="absolute start-1 top-0 size-20 rounded-[29px]"
                :class="index === 0 ? 'bg-brand-primary' : 'bg-[#ebebeb]'"
              />
              <span
                class="absolute start-0 top-[3px] flex size-20 items-center justify-center rounded-[29px]"
                :class="index === 0 ? 'bg-brand-primary' : 'bg-brand-primary-8'"
              >
                <img :src="step.icon" alt="" width="44" height="44" />
              </span>
            </span>
          </div>
          <div class="w-full max-w-[315px] text-start">
            <p
              class="font-yb-bold text-lg leading-[1.7]"
              :class="index === 0 ? 'text-brand-text' : 'text-brand-text-passive'"
            >
              {{ step.title }}
            </p>
            <p
              class="mt-[3px] text-base leading-[1.7]"
              :class="
                index === 0 ? 'text-brand-text-tertiary' : 'text-brand-text-passive'
              "
            >
              {{ step.body }}
            </p>
          </div>
        </article>
      </div>

      <div class="mt-10 flex justify-center xl:mt-[63px]">
        <IntentLink
          to="/dashboard/cv"
          role="job_seeker"
          class="btn btn-brand-primary w-full sm:w-[179px]"
        >
          ساخت رزومه
        </IntentLink>
      </div>
    </section>

    <section class="mx-auto mt-12 w-full max-w-[1136px] px-5 xl:mt-[25px] xl:px-0">
      <div
        class="flex flex-col-reverse items-center gap-8 lg:flex-row lg:items-center lg:justify-between"
      >
        <div class="relative w-[200px] shrink-0 sm:w-[220px]">
          <img
            :src="phone"
            alt="نمونه رزومه حسابداری در موبایل"
            width="1105"
            height="1423"
            class="h-auto w-full"
          />
          <div
            class="absolute bottom-4 start-2 flex w-[190px] items-start gap-2 rounded-md bg-[#d5efe5] p-2 shadow-sm"
          >
            <img :src="iconSuccess" alt="" width="36" height="36" />
            <div class="min-w-0 flex-1 text-start text-[#005033]">
              <p class="font-yb-bold text-[12px] leading-[1.7]">های‌حساب</p>
              <p class="text-[9px] leading-[1.7]">
                رزومه شما توسط کارفرما تایید شد
              </p>
            </div>
            <img :src="iconClose" alt="" width="11" height="11" class="mt-1" />
          </div>
        </div>

        <div
          class="w-full rounded-[28px] bg-[#e8eef6] px-6 py-8 text-start sm:px-10 sm:py-10 lg:max-w-[720px]"
        >
          <h2
            class="font-yb-bold text-2xl leading-[1.7] text-brand-secondary sm:text-[28px]"
          >
            رزومه‌ساز های‌حساب
          </h2>
          <p
            class="mt-6 text-justify text-base font-semibold leading-[1.7] text-brand-text sm:text-lg"
          >
            با توجه به معیارهای استخدام حسابداران طراحی شده است؛ بنابراین
            به‌جای ارائه یک قالب عمومی، به شما کمک می‌کند سوابق و تخصص‌های خود
            را به‌شکلی ثبت کنید که کارفرمایان بتوانند توانایی‌های حرفه‌ای شما
            را بهتر ارزیابی کنند.
          </p>
          <IntentLink
            to="/dashboard/cv"
            role="job_seeker"
            class="btn btn-brand-cyan mt-2 h-8! min-h-8! w-fit gap-1 rounded-md px-3 text-sm"
          >
            ساخت رزومه
            <img :src="iconChevron" alt="" width="20" height="20" />
          </IntentLink>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-16 w-full max-w-[1136px] px-5 xl:mt-[124px] xl:px-0">
      <div class="mx-auto flex max-w-[748px] flex-col items-center gap-2 text-center">
        <h2
          class="font-yb-bold text-2xl leading-[1.7] text-brand-secondary sm:text-[28px]"
        >
          های‌حساب چه خدماتی به حسابداران و کسب‌وکارها ارائه می‌دهد؟
        </h2>
        <p class="text-base font-semibold leading-[1.7] text-brand-text-tertiary sm:text-lg">
          یک شبکه تخصصی برای حسابداران و کسب‌وکارها
        </p>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="service in services"
          :key="service.title"
          class="flex flex-col items-start gap-6 rounded-brand-2xl border border-brand-primary-16 px-4 py-6 text-start"
          :class="
            service.featured
              ? 'bg-[linear-gradient(160deg,#2b2f44_42%,#0faae2_100%)] text-brand-gray-light'
              : 'bg-brand-gray-surface text-brand-secondary'
          "
        >
          <div class="flex w-full flex-col items-start gap-1">
            <span
              class="inline-flex h-6 items-center rounded-brand-lg bg-brand-info-bg px-1 text-[13px] font-semibold leading-[1.7] text-brand-info"
            >
              {{ service.badge }}
            </span>
            <h3 class="font-yb-bold text-[19px] leading-[1.7]">
              {{ service.title }}
            </h3>
            <p
              class="text-[13px] font-semibold leading-[1.7]"
              :class="service.featured ? 'text-brand-gray-light' : 'text-brand-text-tertiary'"
            >
              {{ service.body }}
            </p>
          </div>
          <IntentLink
            v-if="service.role"
            :to="service.to"
            :role="service.role"
            class="btn mt-auto h-10 w-full max-w-[206px] gap-1 self-center"
            :class="
              service.featured
                ? 'btn-brand-cyan'
                : 'btn-brand-secondary-outline'
            "
          >
            {{ service.action }}
            <img :src="service.icon" alt="" width="24" height="24" />
          </IntentLink>
          <NuxtLink
            v-else
            :to="service.to"
            class="btn btn-brand-secondary-outline mt-auto h-10 w-full max-w-[206px] gap-1 self-center"
          >
            {{ service.action }}
            <img :src="service.icon" alt="" width="24" height="24" />
          </NuxtLink>
        </article>
      </div>
    </section>

    <section class="mx-auto mt-16 w-full max-w-[1136px] px-5 xl:mt-[101px] xl:px-0">
      <div
        class="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between"
      >
        <div class="flex w-full max-w-[600px] flex-col items-start gap-6 text-start">
          <span
            class="inline-flex h-8 items-center rounded-brand-xl bg-brand-secondary-8 px-2 text-sm font-semibold leading-[1.7] text-brand-secondary"
          >
            مزیت ثبت آگهی در های‌حساب
          </span>
          <h2
            class="font-yb-extraBold text-[28px] leading-normal text-brand-secondary sm:text-[34px]"
          >
            آگهی شما را جلوی چشم حسابدارها می‌بریم
          </h2>
          <p
            class="max-w-[494px] text-base font-semibold leading-[1.7] text-brand-secondary sm:text-lg"
          >
            برای افزایش دیده شدن و جذب سریع حسابدار آگهی استخدام و پروژه شما در
            شبکه‌های اجتماعی های‌حساب نیز معرفی می‌شود.
          </p>
          <ul class="flex w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-start">
            <li
              v-for="channel in channels"
              :key="channel.label"
              class="flex h-11 w-full items-center justify-start gap-2 rounded-brand-lg bg-brand-primary-16 px-2 text-base font-semibold leading-[1.7] text-brand-secondary sm:w-[200px]"
            >
              {{ channel.label }}
              <img :src="channel.icon" alt="" width="30" height="28" />
            </li>
          </ul>
        </div>
        <img
          :src="socialPreview"
          alt="معرفی آگهی استخدام در تلگرام، بله و های‌حساب"
          width="512"
          height="435"
          class="h-auto w-full max-w-[512px]"
        />
      </div>
    </section>

    <FaqSection
      class="mt-12 xl:mt-[58px]"
      tone="brand"
      :show-patterns="false"
      title="سؤالات متداول درباره خدمات رزومه ساز"
      subtitle="برای یافتن پاسخ، می‌توانید از دسته‌بندی‌های زیر استفاده کنید"
      :categories="faqCategories"
      :items="faqItems"
    />
  </div>
</template>

<script setup lang="ts">
import type { AccountRole } from "~/features/account/types";
import FaqSection from "~/components/Elements/FaqSection.vue";
import { FAQ_TYPE, faqCategoriesByType, faqsByType } from "~/data/faqs";
import carouselHand from "~/assets/images/pages/resume-builder/carousel-hand.svg";
import carouselHands from "~/assets/images/pages/resume-builder/carousel-hands.svg";
import carouselPen from "~/assets/images/pages/resume-builder/carousel-pen.svg";
import carouselUser from "~/assets/images/pages/resume-builder/carousel-user.svg";
import heroResume from "~/assets/images/pages/resume-builder/hero-resume.png";
import iconChart from "~/assets/images/pages/resume-builder/icon-chart.svg";
import iconChevron from "~/assets/images/pages/resume-builder/icon-chevron.svg";
import iconClose from "~/assets/images/pages/resume-builder/icon-close.svg";
import iconCompare from "~/assets/images/pages/resume-builder/icon-compare.svg";
import iconInstagram from "~/assets/images/pages/resume-builder/icon-instagram.svg";
import iconNotepad from "~/assets/images/pages/resume-builder/icon-notepad.svg";
import iconResume from "~/assets/images/pages/resume-builder/icon-resume.svg";
import iconSearch from "~/assets/images/pages/resume-builder/icon-search.svg";
import iconSplit from "~/assets/images/pages/resume-builder/icon-split.svg";
import iconSuccess from "~/assets/images/pages/resume-builder/icon-success.svg";
import iconTelegram from "~/assets/images/pages/resume-builder/icon-telegram.svg";
import iconUserCheck from "~/assets/images/pages/resume-builder/icon-user-check.svg";
import iconUsers from "~/assets/images/pages/resume-builder/icon-users.svg";
import iconWork from "~/assets/images/pages/resume-builder/icon-work.svg";
import phone from "~/assets/images/pages/resume-builder/phone.png";
import socialPreview from "~/assets/images/pages/resume-builder/social-preview.png";
import { paths } from "~/routes";

definePageMeta({ layout: "landing" });

const highlights = [
  {
    title: "ساخت و دریافت رزومه",
    body: "بدون پرداخت هزینه",
  },
  {
    title: "خروجی PDF",
    body: "دریافت رزومه آماده ارسال",
  },
  {
    title: "تخصصی",
    body: "ویژه مهارت‌ها و سوابق حسابداران",
  },
];

const featureCards = [
  {
    title: "معرفی تجربه‌های کاری",
    body: "مسئولیت‌ها و فعالیت‌های خود را در موقعیت‌های شغلی قبلی شرح دهید",
    icon: iconSplit,
  },
  {
    title: "نمایش میزان تسلط",
    body: "سطح تسلط خود به نرم‌افزارها و ابزارهای حسابداری را مشخص کنید",
    icon: iconSearch,
  },
  {
    title: "معرفی دقیق تخصص‌ها",
    body: "مهارت‌های حسابداری خود را در حوزه‌های مختلف به‌صورت مشخص ثبت کنید",
    icon: iconChart,
  },
];

const slides = [
  {
    title: "رزومه‌ای که برای حرفه حسابداری ساخته شده",
    body: "در رزومه‌ساز های‌حساب، اطلاعاتی ثبت می‌کنی که مستقیماً به استخدام در حوزه حسابداری مربوط‌اند؛ نه فقط یک عنوان شغلی و چند خط توضیح.",
    illustration: "resume",
    icon: "lucide:pen-line",
  },
  {
    title: "مهارت در نرم‌افزارهای حسابداری",
    body: "نرم‌افزارهایی که با آن‌ها کار کرده‌ای را ثبت کن و سطح مهارتت را مشخص کن؛ از Excel تا نرم‌افزارهای تخصصی حسابداری مثل سپیدار، همکاران سیستم و سایر ابزارهایی که در تجربه کاری‌ات استفاده کرده‌ای.",
    illustration: "icon",
    icon: "lucide:scan-eye",
  },
  {
    title: "مهارت‌های تخصصی حسابداری",
    body: "تجربه‌ات در حوزه‌هایی مثل تهیه و ثبت اسناد حسابداری، صورت‌های مالی، بهای تمام‌شده و سایر فعالیت‌های تخصصی را دقیق‌تر نشان بده.",
    illustration: "icon",
    icon: "lucide:layers",
  },
  {
    title: "مالیات و سامانه مؤدیان",
    body: "تجربه‌ات در تنظیم اظهارنامه، کار با سامانه مؤدیان و سایر فرایندهای مالیاتی را جداگانه و دقیق نمایش بده.",
    illustration: "icon",
    icon: "lucide:landmark",
  },
  {
    title: "بیمه، حقوق و دستمزد",
    body: "تجربه‌ات در محاسبه حقوق و دستمزد، ارسال لیست بیمه و سایر فرایندهای مرتبط را در بخشی مجزا نمایش بده.",
    illustration: "icon",
    icon: "lucide:shield-check",
  },
];

const activeSlideIndex = ref(0);
const activeSlide = computed(() => slides[activeSlideIndex.value]!);

function showPreviousSlide() {
  activeSlideIndex.value =
    (activeSlideIndex.value - 1 + slides.length) % slides.length;
}

function showNextSlide() {
  activeSlideIndex.value = (activeSlideIndex.value + 1) % slides.length;
}

const steps = [
  {
    title: "۱. اطلاعات و سابقه کاری‌ات را وارد کن",
    body: "اطلاعات پایه، تحصیلات، سوابق شغلی و تجربه‌های مرتبطت را ثبت کن.",
    label: "مرحله اول",
    icon: iconUserCheck,
  },
  {
    title: "۲. مهارت های حسابداری ات را مشخص کن",
    body: "نرم افزار ها و مهارت های تخصصی ای که در آنها تجربه داری را انتخاب کن و سطح مهارتت را مشخص کن.",
    label: "مرحله دوم",
    icon: iconCompare,
  },
  {
    title: "۳. رزومه ات را کامل کن",
    body: "اطلاعاتت در یک ساختار تخصصی و منظم قرار میگیرد و رزومه ات برای استفاده در فرصت های شغلی آماده می شود.",
    label: "مرحله سوم",
    icon: iconResume,
  },
];

const services: {
  badge: string;
  title: string;
  body: string;
  action: string;
  icon: string;
  to: string;
  role?: AccountRole;
  featured?: boolean;
}[] = [
  {
    badge: "پروژه حسابداری",
    title: "پروژه حسابداری و مالیاتی",
    body: "پروژه حسابداری، امور مالی و اظهارنامه مالیاتی الکترونیکی خود را به مشاوران و حسابداران تاییدشده بسپارید.",
    action: "ایجاد پروژه",
    icon: iconNotepad,
    to: paths.employer.projectsCreate,
    role: "employer",
  },
  {
    badge: "استخدام حسابدار",
    title: "استخدام و جذب حسابدار",
    body: "برای استخدام حسابدار و جذب نیرو، آگهی استخدام ثبت کنید و رزومه حسابداران متخصص را بررسی کنید.",
    action: "جذب نیرو",
    icon: iconUsers,
    to: paths.employer.adsCreate,
    role: "employer",
  },
  {
    badge: "فرصت های شغلی",
    title: "فرصت های شغلی حسابداری",
    body: "جدیدترین فرصت های شغلی حسابداری را مشاهده کنید و رزومه خود را برای شرکت ها و کسب وکارهای فعال ارسال کنید.",
    action: "مشاهده فرصت ها",
    icon: iconWork,
    to: paths.jobs.root,
  },
  {
    badge: "رزومه ساز",
    title: "رزومه ساز حسابداری",
    body: "با رزومه ساز حسابداری، رزومه حرفه ای و استاندارد خود را بسازید و برای فرصت های شغلی حسابداری اقدام کنید.",
    action: "ساخت رزومه",
    icon: iconWork,
    to: "/dashboard/cv",
    role: "job_seeker",
    featured: true,
  },
];

const channels = [
  { label: "پست در کانال بله", icon: iconTelegram },
  { label: "پست در کانال تلگرام", icon: iconTelegram },
  { label: "استوری در اینستاگرام", icon: iconInstagram },
];

const faqCategories = faqCategoriesByType(FAQ_TYPE.resume, FAQ_TYPE.general);
const faqItems = faqsByType(FAQ_TYPE.resume, FAQ_TYPE.general);

useSeoMeta({
  title: "رزومه ساز حسابداری، تخصصی و رایگان | های‌حساب",
  description:
    "با رزومه‌ساز تخصصی حسابداری، مهارت و تجربه‌تان را شفاف به کارفرما نشان دهید و شانس استخدامتان را بیشتر کنید؛ همین حالا رزومه‌تان را بسازید.",
});
</script>
