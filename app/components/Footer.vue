<template>
  <footer class="bg-surface-100">
    <div class="max-w-384 w-full m-auto">
      <section class="custom-pad mt-16 bg-surface-100 pt-4">
        <div
          :class="
            isHome
              ? 'p-6 rounded-brand-3xl bg-[linear-gradient(262.96deg,var(--color-brand-secondary)_12.966%,var(--color-brand-gradient-to)_135.18%)]'
              : 'bg-primary-500 p-6 rounded-lg text-white'
          "
        >
          <h2
            :class="
              isHome
                ? 'text-2xl font-yb-bold max-sm:text-center text-brand-primary'
                : 'text-2xl font-yb-bold max-sm:text-center'
            "
          >
            های‌حساب؛ اولین شبکه تخصصی حسابداران ایران
          </h2>
          <p
            :class="
              isHome
                ? 'mt-5 text-brand-gray-light leading-8'
                : 'mt-5 text-surface-50 leading-8'
            "
          >
            های‌حساب فراتر از یک سایت استخدام، فضایی برای شکل‌گیری هویت حرفه‌ای
            حسابداران و همکاری‌های تخصصی با کسب‌وکارهاست. جایی که سوابق و تخصص
            حسابداران دیده می‌شود و کسب‌وکارها نیروی متناسب با نیاز خود را پیدا
            می‌کنند؛ شبکه‌ای که با حضور هر عضو، فرصت‌های بیشتری برای همه شکل
            می‌گیرد.
          </p>
        </div>
      </section>

      <!-- Desktop footer -->
      <div
        class="custom-pad bg-surface-100 pt-12 text-sm font-semibold grid md:grid-cols-6 gap-8 pb-20 max-md:hidden"
      >
        <div
          v-for="column in columns"
          :key="column.title"
          class="flex flex-col gap-3"
        >
          <template v-for="link in column.links" :key="link.label">
            <IntentLink
              v-if="link.role"
              :to="link.to"
              :role="link.role"
              :query="link.query"
              :class="isHome ? 'text-brand-text-tertiary' : undefined"
            >
              {{ link.label }}
            </IntentLink>
            <NuxtLink
              v-else
              :to="link.to"
              :target="link.blank ? '_blank' : undefined"
              :rel="link.blank ? 'noopener noreferrer' : undefined"
              :external="link.blank || undefined"
              :class="isHome ? 'text-brand-text-tertiary' : undefined"
            >
              {{ link.label }}
            </NuxtLink>
          </template>
        </div>

        <div class="flex flex-col items-start gap-3">
          <p :class="isHome ? 'text-brand-secondary' : undefined">
            راه های ارتباطی
          </p>
          <a
            v-for="phone in contactPhones"
            :key="phone"
            :href="phoneHref(phone)"
            dir="ltr"
            :class="isHome ? 'text-brand-text-tertiary' : undefined"
          >
            {{ phone }}
          </a>
        </div>

        <div class="flex flex-col items-start gap-3">
          <p :class="isHome ? 'text-brand-secondary' : undefined">
            شبکه های اجتماعی
          </p>
          <div class="flex items-center gap-1">
            <NuxtLink
              v-for="item in socials"
              :key="item.name"
              :to="item.href"
              :aria-label="item.name"
              target="_blank"
              rel="noopener noreferrer"
              external
              class="h-8 w-8 flex justify-center items-center bg-white rounded-lg"
            >
              <Icon :name="`svg:${item.name}`" />
            </NuxtLink>
          </div>
        </div>

        <div class="min-w-0">
          <div class="flex gap-2 w-full">
            <NuxtLink
              v-for="img in badgeImages"
              :key="img.src"
              to="/licenses"
              class="min-w-0 flex-1"
              :aria-label="img.alt"
            >
              <NuxtImg
                :src="img.src"
                :alt="img.alt"
                class="h-auto w-full object-contain"
              />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Mobile footer -->
      <div class="custom-pad bg-surface-100 pt-8 pb-16 md:hidden">
        <div class="space-y-2">
          <div
            v-for="(section, index) in mobileSections"
            :key="section.title"
            class="cursor-pointer rounded-lg bg-surface-200 px-4 py-4 text-sm text-text-tertiary"
            @click="toggleSection(index)"
          >
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <Icon name="svg:plus" size="16" />
                <p
                  :class="
                    isHome
                      ? 'font-semibold text-brand-secondary'
                      : 'font-semibold'
                  "
                >
                  {{ section.title }}
                </p>
              </div>
              <icons-chevron
                color="currentColor"
                class="shrink-0 transition-transform"
                :class="expandedIndex === index ? 'rotate-180' : ''"
              />
            </div>
            <div
              class="flex flex-col gap-3 font-semibold leading-7 transition-all"
              :class="
                expandedIndex === index ? 'mt-4 h-fit' : 'h-0 overflow-hidden'
              "
            >
              <template v-for="link in section.links" :key="link.label">
                <IntentLink
                  v-if="link.role"
                  :to="link.to"
                  :role="link.role"
                  :query="link.query"
                  :class="
                    isHome ? 'text-brand-text-tertiary' : 'text-text-passive'
                  "
                  @click.stop
                >
                  {{ link.label }}
                </IntentLink>
                <NuxtLink
                  v-else
                  :to="link.to"
                  :class="
                    isHome ? 'text-brand-text-tertiary' : 'text-text-passive'
                  "
                  :target="link.blank ? '_blank' : undefined"
                  :rel="link.blank ? 'noopener noreferrer' : undefined"
                  :external="link.blank || undefined"
                  @click.stop
                >
                  {{ link.label }}
                </NuxtLink>
              </template>
            </div>
          </div>
        </div>

        <div class="mt-10 flex flex-col items-center gap-3">
          <p
            :class="
              isHome
                ? 'text-sm font-semibold text-brand-secondary'
                : 'text-sm font-semibold text-text-tertiary'
            "
          >
            شبکه های اجتماعی
          </p>
          <div class="flex items-center justify-center gap-2">
            <NuxtLink
              v-for="item in socials"
              :key="item.name"
              :to="item.href"
              :aria-label="item.name"
              target="_blank"
              rel="noopener noreferrer"
              external
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-white"
            >
              <Icon :name="`svg:${item.name}`" />
            </NuxtLink>
          </div>
        </div>

        <div class="mt-8 flex gap-2 justify-center">
          <NuxtLink
            v-for="img in badgeImages"
            :key="img.src"
            to="/licenses"
            class="flex h-20 w-20 items-center justify-center rounded-xl bg-white p-2"
            :aria-label="img.alt"
          >
            <NuxtImg
              :src="img.src"
              :alt="img.alt"
              class="h-full w-full object-contain"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import type { AccountRole } from "~/features/account/types";
import { paths } from "~/routes";

interface FooterLink {
  label: string;
  to: string;
  role?: AccountRole;
  query?: Record<string, string>;
  blank?: boolean;
}

const route = useRoute();
const isHome = computed(() => route.path === "/");

const { contactPhones } = useSettings();

const jobseekerLinks: FooterLink[] = [
  { label: "جستجوی فرصت‌های شغلی", to: paths.jobs.root },
  { label: "جستجوی پروژه‌های حسابداری", to: "/projects" },
  { label: "ساخت رزومه حسابداری", to: "/resume-builder" },
];

const businessLinks: FooterLink[] = [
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
];

const aboutLinks: FooterLink[] = [
  { label: "درباره ما", to: "/about-us" },
  { label: "وبلاگ", to: "/blog/", blank: true },
  { label: "سوالات متداول", to: "/faq" },
  { label: "تماس با ما", to: "/contact" },
  { label: "قوانین و مقررات", to: "/terms-and-conditions" },
  { label: "حریم خصوصی", to: "/privacy-policy" },
];

const columns = [
  { title: "حسابدار", links: jobseekerLinks },
  { title: "کسب و کار", links: businessLinks },
  { title: "درباره ما", links: aboutLinks },
];

function phoneHref(phone: string) {
  const digits = phone
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[^\d+]/g, "");

  return `tel:${digits}`;
}

const socials = [
  { name: "telegram", href: "https://t.me/hihesabchannel" },
  { name: "linkedin", href: "https://www.linkedin.com/company/hihesab" },
  { name: "instagram", href: "https://www.instagram.com/hi.hesab" },
] as const;

const badgeImages = [
  { src: "/images/footer-img-1.webp", alt: "نماد اعتماد الکترونیکی" },
  { src: "/images/footer-img-2.webp", alt: "نشان ملی ثبت رسانه‌های دیجیتال" },
  { src: "/images/footer-img-3.webp", alt: "نماد اعتماد الکترونیکی" },
];

const mobileSections = [
  { title: "بخش کارجویان", links: jobseekerLinks },
  { title: "بخش کسب و کار", links: businessLinks },
  { title: "درباره های‌حساب", links: aboutLinks },
];

const expandedIndex = ref<number | null>(null);

function toggleSection(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index;
}
</script>
