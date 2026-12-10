<template>
  <section
    class="custom-pad relative pb-12"
    :class="[sectionClass, isBrand ? 'flex flex-col items-center gap-2' : '']"
  >
    <BackgroundPattern
      v-if="showPatterns"
      position="left"
      side="-3.75rem"
      top="25%"
    />
    <BackgroundPattern
      v-if="showPatterns"
      position="right"
      side="-3.75rem"
      top="66.666667%"
    />

    <div
      class="relative z-10 flex flex-col items-center"
      :class="isBrand ? 'w-full gap-2 px-2.5 py-2.5' : ''"
    >
      <div
        class="flex w-full flex-col items-center"
        :class="isBrand ? 'max-w-[558px] gap-2' : ''"
      >
        <h2 :class="headingClass">
          {{ title }}
        </h2>
        <p v-if="subtitle" :class="subtitleClass">
          {{ subtitle }}
        </p>
      </div>
    </div>

    <div
      v-if="isBrand && categories.length > 1"
      class="relative z-10 flex min-h-11 w-full items-center justify-center overflow-x-auto px-2.5 py-2.5"
    >
      <div
        class="flex h-8 w-full min-w-[736px] max-w-[736px] items-stretch overflow-hidden rounded-lg opacity-80"
      >
        <template v-for="(category, index) in categories" :key="category.id">
          <button
            type="button"
            class="relative flex h-8 min-w-0 flex-1 items-center justify-center px-2 text-base font-semibold leading-[1.7]"
            :class="[
              faqType === category.id
                ? 'bg-brand-secondary-16 text-brand-secondary lg:w-[278.75px] lg:flex-none'
                : 'bg-brand-gray-medium text-brand-text-tertiary',
              index === 0 ? 'rounded-s-lg' : '',
              index === categories.length - 1 ? 'rounded-e-lg' : '',
            ]"
            @click="selectCategory(category.id)"
          >
            <span class="whitespace-nowrap">{{ category.label }}</span>
            <img
              v-if="faqType === category.id"
              :src="faqTabUnderline"
              alt=""
              width="237"
              height="4"
              class="absolute bottom-0"
            />
          </button>
          <img
            v-if="index < categories.length - 1"
            :src="faqTabDivider"
            alt=""
            width="1"
            height="31"
            class="shrink-0 self-center"
          />
        </template>
      </div>
    </div>
    <div
      v-else-if="categories.length > 1"
      class="relative z-10 mx-auto mt-8 grid max-w-xl grid-cols-2 gap-2 [&>.btn]:h-10 [&>.btn]:rounded-[8px] [&>.btn]:text-sm"
      :class="tabsClass"
    >
      <button
        v-for="category in categories"
        :key="category.id"
        class="btn"
        :class="
          faqType === category.id ? selectedTabClass : unselectedTabClass
        "
        @click="selectCategory(category.id)"
      >
        {{ category.label }}
      </button>
    </div>

    <div
      class="relative z-10 mx-auto space-y-2"
      :class="[isBrand ? 'w-full max-w-[1115px]' : 'mt-6', listClass]"
    >
      <div
        v-for="(item, index) in filteredItems"
        :key="item.question"
        :class="itemClass"
        @click="toggleItem(index)"
      >
        <div
          class="flex items-center gap-3"
          :class="isBrand ? 'justify-start' : 'justify-between'"
        >
          <template v-if="isBrand">
            <img
              :src="expandedIndex === index ? faqMinusIcon : faqPlusIcon"
              alt=""
              width="16"
              height="16"
              class="shrink-0"
            />
            <p :class="questionClass">{{ item.question }}</p>
          </template>
          <template v-else>
            <div class="flex items-center gap-3">
              <Icon name="svg:plus" size="16" />
              <p :class="questionClass">{{ item.question }}</p>
            </div>
            <icons-chevron
              color="currentColor"
              class="shrink-0 transition-transform"
              :class="expandedIndex === index ? 'rotate-180' : ''"
            />
          </template>
        </div>
        <div
          class="transition-all"
          :class="[
            isBrand
              ? 'text-base font-semibold leading-[1.7] text-brand-text-tertiary'
              : 'leading-7 text-text-passive',
            expandedIndex === index ? 'mt-4 h-fit' : 'h-0 overflow-hidden',
          ]"
        >
          {{ item.answer }}
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import faqMinusIcon from "~/assets/images/home/faq-minus.svg";
import faqPlusIcon from "~/assets/images/home/faq-plus.svg";
import faqTabDivider from "~/assets/images/home/faq-tab-divider.svg";
import faqTabUnderline from "~/assets/images/home/faq-tab-underline.svg";

export interface FaqCategory {
  id: number
  label: string
}

export interface FaqItem {
  type: number
  question: string
  answer: string
}

const props = withDefaults(
  defineProps<{
    categories: FaqCategory[]
    items: FaqItem[]
    title?: string
    subtitle?: string
    sectionClass?: string
    tabsClass?: string
    listClass?: string
    showPatterns?: boolean
    tone?: 'default' | 'brand'
  }>(),
  {
    title: 'سوالی دارید؟ ما پاسخگو هستیم',
    subtitle: 'برای یافتن پاسخ، می‌توانید از دسته‌بندی‌های زیر استفاده کنید',
    sectionClass: '',
    tabsClass: '',
    listClass: '',
    showPatterns: true,
    tone: 'default',
  },
)

const isBrand = computed(() => props.tone === 'brand')

const headingClass = computed(() =>
  isBrand.value
    ? 'w-full text-center font-yb-bold text-[25px] leading-[1.7] text-brand-text-secondary'
    : 'text-center font-yb-bold text-xl text-text-tertiary md:text-2xl',
)

const subtitleClass = computed(() =>
  isBrand.value
    ? 'w-full text-center text-lg font-semibold leading-[1.7] text-brand-text-tertiary'
    : 'mt-3 text-center text-sm text-text-passive md:text-base',
)

const selectedTabClass = computed(() =>
  isBrand.value
    ? 'border-t-0 border-x-0 border-b-2 border-brand-secondary bg-brand-secondary-16 text-brand-secondary'
    : 'btn-primary',
)

const unselectedTabClass = computed(() =>
  isBrand.value
    ? 'border-0 bg-brand-gray-medium text-brand-text-tertiary'
    : 'btn-outline border-primary-200 bg-surface-50 text-primary-500',
)

const itemClass = computed(() =>
  isBrand.value
    ? 'cursor-pointer rounded-lg bg-brand-gray-hover px-4 py-4'
    : 'cursor-pointer rounded-lg bg-surface-200 px-4 py-4 text-sm text-text-tertiary',
)

const questionClass = computed(() =>
  isBrand.value
    ? 'text-base font-semibold leading-[1.7] text-brand-secondary lg:whitespace-nowrap'
    : 'font-light text-text-tertiary',
)

const faqType = ref(props.categories[0]?.id ?? 1)
const expandedIndex = ref<number | null>(null)

const filteredItems = computed(() =>
  props.items.filter((item) => item.type === faqType.value),
)

function selectCategory(id: number) {
  faqType.value = id
  expandedIndex.value = null
}

function toggleItem(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index
}
</script>
