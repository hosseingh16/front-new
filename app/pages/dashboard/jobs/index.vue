<template>
  <div class="pb-10">
    <section>
      <div
        class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex min-w-0 flex-wrap items-center gap-2">
          <h1
            class="text-[23px] font-yb-bold leading-10 text-text-primary lg:text-h1 lg:leading-[1.7]"
          >
            فرصت های شغلی حسابداری
          </h1>
          <div
            v-if="initialized"
            class="rounded-full border border-gray-default px-2 py-0.5 text-sm text-text-passive"
          >
            {{ toPersianDigits(totalCount) }} آگهی
          </div>
        </div>

        <AdsSortToggle v-model="sort" class="shrink-0 self-start" />
      </div>
    </section>

    <div
      class="mt-4 grid min-w-0 items-start gap-4 md:grid-cols-[302px_minmax(0,1fr)]"
    >
      <JobFiltersSidebar
        v-model="jobFilters"
        appearance="brand"
        class="col-span-full min-w-0 md:col-auto md:w-[302px]"
      />

      <div id="ads-results" class="col-span-full min-w-0 md:col-auto">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <template v-if="loading">
            <OpportunityCard
              v-for="n in 6"
              :key="`skeleton-${n}`"
              variant="job"
              loading
            />
          </template>

          <p
            v-else-if="error"
            class="col-span-full py-12 text-center text-sm text-error"
          >
            {{ error }}
          </p>

          <NoResult
            v-else-if="initialized && !opportunities.length"
            wrapper-class="col-span-full"
          />

          <OpportunityCard
            v-for="opportunity in opportunities"
            v-else
            :key="`${opportunity.type}-${opportunity.item.id}`"
            :variant="opportunity.type === 'project' ? 'project' : 'job'"
            :item="opportunity.item"
          />
        </div>

        <div v-if="lastPage > 1" class="mt-4 flex justify-center">
          <Pagination
            :current-page="page"
            :last-page="lastPage"
            @update:current-page="onPageChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import OpportunityCard from "~/components/Elements/OpportunityCard.vue";
import JobFiltersSidebar from "~/components/Elements/JobFiltersSidebar.vue";
import NoResult from "~/components/Elements/NoResult.vue";
import Pagination from "~/components/Elements/Pagination.vue";
import { toPersianDigits } from "~/composables/useCountUp";
import AdsSortToggle from "./components/AdsSortToggle.vue";
import {
  adsFiltersToRouteQuery,
  routeQueryToAdsFilters,
  type AdsSort,
} from "~/utils/ads-filters-query";
import { areRouteQueriesEqual } from "~/utils/job-filters-query";
import {
  useJobFilterProvinceOptions,
  useResolveProvinceFiltersFromRoute,
} from "~/composables/useJobFilterProvinceOptions";

definePageMeta({
  layout: "dashboard",
});

const route = useRoute();
const router = useRouter();
const provinceOptions = useJobFilterProvinceOptions();

const initialState = routeQueryToAdsFilters(route.query, provinceOptions.value);
const jobFilters = ref(initialState.filters);
const page = ref(initialState.page);
const sort = ref<AdsSort>(initialState.sort);

useResolveProvinceFiltersFromRoute(
  jobFilters,
  provinceOptions,
  (query, provinces) => routeQueryToAdsFilters(query, provinces).filters,
);

const { opportunities, lastPage, total, loading, initialized, error } = useJobAds(
  jobFilters,
  page,
  sort,
);

let urlSyncTimer: ReturnType<typeof setTimeout> | null = null;
let syncingFromRoute = false;

const totalCount = computed(
  () => total.value || opportunities.value.length,
);

function syncRouteQuery() {
  if (syncingFromRoute) return;

  const nextQuery = adsFiltersToRouteQuery(
    jobFilters.value,
    page.value,
    sort.value,
    provinceOptions.value,
  );
  if (areRouteQueriesEqual(route.query, nextQuery)) return;

  syncingFromRoute = true;
  router.replace({ path: route.path, query: nextQuery });
}

function onPageChange(nextPage: number) {
  page.value = nextPage;
}

watch(page, () => {
  syncRouteQuery();
  nextTick(() => {
    const el = document.getElementById("ads-results");
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top: y, behavior: "smooth" });
  });
});

watch(sort, () => {
  if (!syncingFromRoute && page.value !== 1) {
    page.value = 1;
  }
  syncRouteQuery();
});

watch(
  jobFilters,
  (value, oldValue) => {
    if (
      !syncingFromRoute &&
      JSON.stringify(value) !== JSON.stringify(oldValue) &&
      page.value !== 1
    ) {
      page.value = 1;
    }

    if (urlSyncTimer) clearTimeout(urlSyncTimer);
    urlSyncTimer = setTimeout(syncRouteQuery, 300);
  },
  { deep: true },
);

watch(
  () => route.query,
  () => {
    if (syncingFromRoute) {
      syncingFromRoute = false;
      return;
    }

    const next = routeQueryToAdsFilters(route.query, provinceOptions.value);
    const filtersJson = JSON.stringify(next.filters);
    const currentJson = JSON.stringify(jobFilters.value);

    if (
      filtersJson === currentJson &&
      next.page === page.value &&
      next.sort === sort.value
    ) {
      return;
    }

    syncingFromRoute = true;
    jobFilters.value = next.filters;
    page.value = next.page;
    sort.value = next.sort;
    nextTick(() => {
      syncingFromRoute = false;
    });
  },
);

watch(lastPage, (value) => {
  if (page.value > value) page.value = value;
});

onUnmounted(() => {
  if (urlSyncTimer) clearTimeout(urlSyncTimer);
});

useSeoMeta({
  title: "فرصت های شغلی",
});
</script>
