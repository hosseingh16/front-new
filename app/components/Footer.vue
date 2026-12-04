<template>
  <footer class="relative">
    <!-- Light band starts below the blue card so the card sits higher and overflows it. -->
    <div
      class="pointer-events-none absolute inset-x-0 top-[137px] bottom-0 bg-[#e0e0e2]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 top-[137px] h-[479px] bg-linear-to-t from-[#e0e0e2] to-[#f4f4f5] to-[67.823%]"
      aria-hidden="true"
    />

    <div
      class="relative mx-auto w-full max-w-[1536px] px-5 pt-[45px] pb-8 min-[1536px]:px-0 min-[1536px]:pb-[25px]"
    >
      <div
        class="mx-auto flex w-full max-w-[1130px] flex-col items-center gap-6 min-[1536px]:mx-0 min-[1536px]:me-[186px] min-[1536px]:ms-auto min-[1536px]:w-[1130px]"
      >
        <section
          class="flex w-full flex-col items-end gap-4 rounded-brand-3xl bg-[linear-gradient(262.96deg,var(--color-brand-secondary)_12.966%,var(--color-brand-gradient-to)_135.18%)] px-4 py-6 lg:min-h-[193px]"
        >
          <h2
            class="w-full text-center font-yb-extraBold text-[22px] leading-normal text-brand-primary sm:text-[28px] lg:text-[34px]"
          >
            های‌حساب؛ اولین شبکه تخصصی حسابداران ایران
          </h2>
          <p
            class="w-full text-right text-[18px] leading-[1.7] text-brand-gray-light lg:px-2.5"
          >
            های حساب بستری تخصصی برای استخدام حسابدار، خدمات مالی و مالیاتی، پروژه های حسابداری، اظهارنامه مالیاتی الکترونیکی و همکاری میان حسابداران و کسب وکارهاست.
          </p>
        </section>

        <nav
          class="flex w-full max-w-[810px] flex-col items-start gap-8 px-2 py-4 md:flex-row md:justify-between md:gap-6"
          aria-label="پیوندهای پاورقی"
        >
          <div
            v-for="column in columns"
            :key="column.title"
            class="flex flex-col items-start gap-2"
          >
            <h3
              class="font-yb-bold text-[21px] leading-[1.7] text-brand-secondary"
            >
              {{ column.title }}
            </h3>
            <div class="flex flex-col items-start gap-2">
              <template v-for="link in column.links" :key="link.label">
                <IntentLink
                  v-if="link.role"
                  :to="link.to"
                  :role="link.role"
                  :query="link.query"
                  :class="linkClass"
                >
                  {{ link.label }}
                </IntentLink>
                <NuxtLink
                  v-else
                  :to="link.to"
                  :target="link.blank ? '_blank' : undefined"
                  :rel="link.blank ? 'noopener noreferrer' : undefined"
                  :external="link.blank || undefined"
                  :class="linkClass"
                >
                  {{ link.label }}
                </NuxtLink>
              </template>
            </div>
          </div>
        </nav>

        <div class="h-px w-full max-w-[1112.5px] bg-brand-primary-hover" />

        <div
          class="flex w-full max-w-[810px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"
        >
          <div class="flex flex-col items-start gap-2">
            <h3
              class="font-yb-bold text-[21px] leading-[1.7] text-brand-secondary"
            >
              راه های ارتباطی
            </h3>
            <div class="flex flex-col">
              <a
                v-for="phone in contactPhones"
                :key="phone"
                :href="phoneHref(phone)"
                class="text-right text-[18px] leading-[1.7] text-brand-text-secondary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              >
                {{ formatPhone(phone) }}
              </a>
            </div>
          </div>

          <div class="flex items-center gap-2" dir="ltr">
            <NuxtLink
              v-for="item in socials"
              :key="item.name"
              :to="item.href"
              :aria-label="item.label"
              target="_blank"
              rel="noopener noreferrer"
              external
              class="transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
              :class="
                item.button
                  ? 'flex size-[42px] items-center justify-center rounded-brand-lg bg-white drop-shadow-[0_0_2px_rgba(16,185,129,0.15)]'
                  : '-ms-1 shrink-0'
              "
            >
              <img
                :src="item.src"
                alt=""
                :width="item.width"
                :height="item.height"
              />
            </NuxtLink>
          </div>

          <div class="flex items-center gap-[11px]" dir="ltr">
            <NuxtLink
              v-for="badge in badges"
              :key="badge.src"
              to="/licenses"
              :aria-label="badge.alt"
              class="shrink-0 rounded-brand-xl transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            >
              <span
                v-if="badge.framed"
                class="flex h-[92px] w-[84.459px] items-center justify-center rounded-brand-xl bg-white"
              >
                <img
                  :src="badge.src"
                  alt=""
                  class="h-[67.037px] w-[58.82px] object-contain"
                />
              </span>
              <img
                v-else
                :src="badge.src"
                alt=""
                class="h-[92px] rounded-brand-xl object-cover"
                :class="badge.widthClass"
              />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import type { AccountRole } from "~/features/account/types"
import { paths } from "~/routes"

interface FooterLink {
  label: string
  to: string
  role?: AccountRole
  query?: Record<string, string>
  blank?: boolean
}

const { contactPhones } = useSettings()

const linkClass =
  "text-[16px] font-semibold leading-[1.7] text-brand-text-tertiary transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary md:whitespace-nowrap"

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "حسابداران",
    links: [
      { label: "جستجوی پروژه های شغلی", to: "/projects" },
      { label: "جست‌وجوی فرصت‌های‌ شغلی", to: paths.jobs.root },
      { label: "ساخت رزومه حسابداری", to: "/resume-builder" },
    ],
  },
  {
    title: "کارفرمایان",
    links: [
      {
        label: "ثبت آگهی استخدام",
        to: paths.employer.adsCreate,
        role: "employer",
      },
      {
        label: "ثبت پروژه حسابداری",
        to: paths.employer.projectsCreate,
        role: "employer",
      },
      { label: "تنظیم و ارسال اظهارنامه مالیاتی", to: paths.taxReturn.root },
    ],
  },
  {
    title: "های حساب",
    links: [
      { label: "درباره ما", to: "/about-us" },
      { label: "وبلاگ", to: "/blog/", blank: true },
      { label: "سوالات متداول", to: "/faq" },
      { label: "تماس با ما", to: "/contact" },
      { label: "قوانین مقررات", to: "/terms-and-conditions" },
      { label: "حریم خصوصی", to: "/privacy-policy" },
    ],
  },
]

const persianDigits = "۰۱۲۳۴۵۶۷۸۹"

function toLatinDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
}

function toPersianDigits(value: string) {
  return value.replace(/\d/g, (digit) => persianDigits[Number(digit)] ?? digit)
}

function phoneHref(phone: string) {
  const digits = toLatinDigits(phone).replace(/[^\d+]/g, "")
  return `tel:${digits}`
}

function formatPhone(phone: string) {
  const match = toLatinDigits(phone).match(/^(0\d{2,3})[-\s]?(\d+)$/)
  if (!match) return toPersianDigits(toLatinDigits(phone))
  return `${toPersianDigits(match[2])} (${toPersianDigits(match[1])})`
}

const socials = [
  {
    name: "instagram",
    label: "اینستاگرام",
    href: "https://www.instagram.com/hi.hesab",
    src: "/images/footer/social-instagram.svg",
    width: 30,
    height: 28,
    button: true,
  },
  {
    name: "linkedin",
    label: "لینکدین",
    href: "https://www.linkedin.com/company/hihesab",
    src: "/images/footer/social-linkedin.svg",
    width: 28,
    height: 28,
    button: true,
  },
  {
    name: "telegram",
    label: "تلگرام",
    href: "https://t.me/hihesabchannel",
    src: "/images/footer/social-telegram.svg",
    width: 50,
    height: 50,
    button: false,
  },
] as const

const badges = [
  {
    src: "/images/footer/badge-enamad.png",
    alt: "نماد اعتماد الکترونیکی",
    widthClass: "w-[85.213px]",
    framed: false,
  },
  {
    src: "/images/footer/badge-samandehi.jpg",
    alt: "نشان ملی ثبت رسانه‌های دیجیتال",
    widthClass: "w-[82.951px]",
    framed: false,
  },
  {
    src: "/images/footer/badge-logo.png",
    alt: "نماد",
    widthClass: "",
    framed: true,
  },
] as const
</script>
