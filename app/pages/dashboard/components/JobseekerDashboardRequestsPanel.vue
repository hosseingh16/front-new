<template>
  <div class="flex flex-col gap-1 overflow-x-auto rounded-2xl bg-surface-100 p-1">
    <div
      class="hidden min-w-[1120px] gap-2 px-3 md:grid md:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)_220px_minmax(0,1fr)_240px]"
    >
      <div
        v-for="column in columns"
        :key="column.key"
        class="flex w-full items-center justify-start gap-1 p-2 text-right text-sm leading-[1.7] whitespace-nowrap"
        :class="
          column.key === 'salary' ? 'text-text-primary' : 'text-brand-text-tertiary'
        "
      >
        {{ column.label }}
        <Icon
          v-if="column.sortable"
          name="svg:sort"
          size="20"
          class="size-5 shrink-0"
        />
      </div>
    </div>

    <div class="rounded-xl bg-white p-3">
      <div v-if="loading" class="space-y-3">
        <div
          v-for="n in 3"
          :key="`skeleton-${n}`"
          class="h-[52px] animate-pulse rounded-lg bg-surface-50"
        />
      </div>

      <div v-else-if="requests.length" class="space-y-3">
        <div
          v-for="request in requests"
          :key="`${request.type}-${request.id}`"
          class="flex flex-col gap-3 rounded-lg bg-surface-50 p-2 md:grid md:h-[52px] md:min-w-[1096px] md:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)_220px_minmax(0,1fr)_240px] md:items-center md:gap-2 md:p-0"
        >
          <div
            class="flex items-center justify-between gap-2 p-2 md:justify-start"
          >
            <span class="text-xs text-text-passive md:hidden">عنوان آگهی</span>
            <p
              class="truncate text-sm font-semibold leading-[1.7] text-text-primary"
              :title="request.job_title"
            >
              {{ request.job_title }}
            </p>
          </div>

          <div
            class="flex items-center justify-between gap-2 p-2 md:justify-start"
          >
            <span class="text-xs text-text-passive md:hidden">نوع آگهی</span>
            <span
              class="inline-flex h-8 items-center gap-1 rounded-xl px-2 text-sm leading-[1.7] text-brand-text-secondary"
              :class="employmentTypeMeta(request).className"
            >
              <Icon
                :name="employmentTypeMeta(request).icon"
                size="20"
                class="size-5 shrink-0"
              />
              {{ employmentTypeMeta(request).label }}
            </span>
          </div>

          <div
            class="flex items-center justify-between gap-2 p-2 md:justify-start"
          >
            <span class="text-xs text-text-passive md:hidden">نام شرکت</span>
            <p
              class="truncate text-sm leading-[1.7] text-text-primary"
              :title="request.company_name"
            >
              {{ request.company_name }}
            </p>
          </div>

          <div
            class="flex items-center justify-between gap-2 p-2 md:justify-start"
          >
            <span class="text-xs text-text-passive md:hidden">وضعیت</span>
            <span
              class="inline-flex h-8 items-center gap-0.5 rounded-xl px-2 text-sm font-semibold leading-[1.7]"
              :class="statusTone(request.status).className"
            >
              <span class="relative size-5 shrink-0" aria-hidden="true">
                <span
                  class="absolute inset-[35%] rounded-[2px]"
                  :class="statusTone(request.status).dotClassName"
                />
              </span>
              {{ statusTone(request.status).label }}
            </span>
          </div>

          <div
            class="flex items-center justify-between gap-2 p-2 md:justify-start"
          >
            <span class="text-xs text-text-passive md:hidden">قیمت</span>
            <span
              v-if="request.salary"
              class="inline-flex items-center gap-2 text-sm leading-[1.7] whitespace-nowrap text-text-primary"
            >
              {{ request.salary }}
              <Icon name="svg:ir" size="20" class="size-5 shrink-0" />
            </span>
            <span v-else class="text-sm leading-[1.7] text-text-passive">—</span>
          </div>

          <div class="flex items-center justify-end gap-2 p-2">
            <button
              type="button"
              class="inline-flex h-8 items-center gap-1 rounded-md px-3 text-sm font-semibold leading-[1.7] whitespace-nowrap text-danger-500 transition-opacity hover:opacity-80"
              @click="emit('cancel', request)"
            >
              <Icon name="svg:x-danger" size="20" class="size-5 shrink-0" />
              لغو درخواست
            </button>
            <button
              type="button"
              class="inline-flex h-8 items-center gap-1 rounded-md bg-brand-secondary-8 px-3 text-sm font-semibold leading-[1.7] whitespace-nowrap text-brand-secondary transition-opacity hover:opacity-80"
              @click="emit('details', request)"
            >
              جزئیات
              <Icon
                name="svg:chevron-left-secondary"
                size="20"
                class="size-5 shrink-0"
              />
            </button>
          </div>
        </div>
      </div>

      <NoResult
        v-else-if="initialized"
        title="درخواستی یافت نشد"
        description="هنوز درخواستی برای آگهی‌ها یا پروژه‌ها ارسال نکرده‌اید."
        icon="svg:no-jobs"
        action-label="فرصت‌های شغلی"
        action-icon="svg:jobs"
        action-to="/dashboard/jobs"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import NoResult from "~/components/Elements/NoResult.vue";
import type { MyRequest, MyRequestStatus } from "~/types/my-request";
import {
  getEmploymentTypeMeta,
  getMyRequestStatusMeta,
} from "~/pages/dashboard/utils/my-request";

defineProps<{
  requests: MyRequest[];
  loading?: boolean;
  initialized?: boolean;
}>();

const emit = defineEmits<{
  cancel: [request: MyRequest];
  details: [request: MyRequest];
}>();

const columns = [
  { key: "title", label: "عنوان آگهی", sortable: false },
  { key: "type", label: "نوع آگهی", sortable: true },
  { key: "company", label: "نام شرکت", sortable: false },
  { key: "status", label: "وضعیت", sortable: true },
  { key: "salary", label: "قیمت", sortable: true },
  { key: "actions", label: "", sortable: false },
] as const;

const STATUS_TONE: Record<
  MyRequestStatus,
  { className: string; dotClassName: string }
> = {
  sent: {
    className: "bg-[#4a4a4a14] text-[#4a4a4a]",
    dotClassName: "bg-[#4a4a4a]",
  },
  priority: {
    className: "bg-brand-info-bg text-info-500",
    dotClassName: "bg-info-500",
  },
  interview: {
    className: "bg-[#009f6514] text-[#009f65]",
    dotClassName: "bg-[#009f65]",
  },
  rejected: {
    className: "bg-[#ef403514] text-danger-500",
    dotClassName: "bg-danger-500",
  },
  pending: {
    className: "bg-[#b95c0414] text-warning-500",
    dotClassName: "bg-warning-500",
  },
};

function employmentTypeMeta(request: MyRequest) {
  return getEmploymentTypeMeta(request.employment_type || request.ad_type);
}

function statusTone(status: MyRequestStatus) {
  return {
    label: getMyRequestStatusMeta(status).label,
    ...STATUS_TONE[status],
  };
}
</script>
