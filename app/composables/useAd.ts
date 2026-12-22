import type { MaybeRef } from 'vue'
import type { ApiResponse } from '~/types/api'
import type { Ad, AdList } from '~/types/ad'
import type { Opportunity } from '~/types/opportunity'

function getFetchErrorMessage(err: unknown): string {
  if (err && typeof err === 'object' && 'message' in err) {
    return String((err as { message?: string }).message)
  }
  return 'خطا در دریافت اطلاعات آگهی'
}

function viewerCacheKey(raw: unknown) {
  if (!raw || typeof raw !== "object") return "guest"
  const root = raw as Record<string, unknown>
  const data =
    root.data && typeof root.data === "object"
      ? (root.data as Record<string, unknown>)
      : root
  const id = data.id
  return id == null || id === "" ? "guest" : String(id)
}

export function useAd(id: MaybeRef<string | number>) {
  const api = useApi()
  const idRef = toRef(id)
  const sanctumUser = useSanctumUser<unknown>()
  const viewerKey = computed(() => viewerCacheKey(sanctumUser.value))

  const { data, pending, error: fetchError, status, refresh } = useCachedAsyncData(
    () => `ad-${idRef.value}-${viewerKey.value}`,
    async () => {
      try {
        const result = await api.get<ApiResponse<Ad>>(`/ads/${idRef.value}`)
        return result.data ?? null
      } catch (err: unknown) {
        const statusCode =
          err && typeof err === 'object' && 'status' in err
            ? Number((err as { status?: number }).status)
            : undefined

        if (statusCode === 404) {
          throw createError({ statusCode: 404, statusMessage: 'آگهی یافت نشد' })
        }

        throw err
      }
    },
    {
      watch: [idRef, viewerKey],
    },
  )

  const ad = computed(() => data.value ?? null)

  const error = computed(() =>
    fetchError.value ? getFetchErrorMessage(fetchError.value) : null,
  )

  const initialized = computed(
    () => status.value === 'success' || status.value === 'error',
  )

  function setHasApplied(value: boolean) {
    if (!data.value) return
    data.value = {
      ...data.value,
      has_applied: value,
      my_application: value ? data.value.my_application : null,
    }
  }

  function setMyApplication(application: Ad['my_application']) {
    if (!data.value) return
    data.value = {
      ...data.value,
      has_applied: Boolean(application),
      my_application: application ?? null,
    }
  }

  return {
    ad,
    loading: pending,
    initialized,
    error,
    setHasApplied,
    setMyApplication,
    refresh,
  }
}

export function useSimilarAds(excludeId: MaybeRef<string | number>) {
  const api = useApi()
  const { paginationSimilarAds } = useSettings()
  const excludeIdRef = toRef(excludeId)

  const { data, pending } = useCachedAsyncData(
    () => `similar-ads-${excludeIdRef.value}`,
    () =>
      api
        .get<ApiResponse<Opportunity[]>>('/opportunities', {
          query: { per_page: paginationSimilarAds.value, type: 'ad' },
        })
        .then((result) =>
          (result.data ?? []).filter(
            (item) =>
              item.type === 'ad' && item.item.id !== Number(excludeIdRef.value),
          ),
        ),
    {
      default: () => [] as Opportunity[],
      watch: [excludeIdRef, paginationSimilarAds],
    },
  )

  return {
    similarAds: computed(() => data.value ?? []),
    loadingSimilar: pending,
  }
}

export function useCompanyAds(
  companyName: MaybeRef<string | null | undefined>,
  excludeId?: MaybeRef<string | number | null | undefined>,
  options?: { enabled?: MaybeRef<boolean> },
) {
  const api = useApi()
  const companyNameRef = toRef(companyName)
  const excludeIdRef = toRef(excludeId)
  const enabledRef = toRef(options?.enabled ?? true)

  const normalizedCompanyName = computed(
    () => companyNameRef.value?.trim() || '',
  )

  const {
    data,
    pending,
    error: fetchError,
    execute,
  } = useCachedAsyncData(
    () =>
      `company-ads-${normalizedCompanyName.value}-${excludeIdRef.value ?? 'all'}`,
    async () => {
      const name = normalizedCompanyName.value
      if (!name) return [] as AdList[]

      const result = await api.get<ApiResponse<AdList[]>>('/ads', {
        query: { company_name: name },
      })

      const exclude = Number(excludeIdRef.value)
      return (result.data ?? []).filter(
        (item) => !exclude || item.id !== exclude,
      )
    },
    {
      default: () => [] as AdList[],
      immediate: false,
      watch: [normalizedCompanyName, excludeIdRef],
    },
  )

  watch(
    [enabledRef, normalizedCompanyName],
    ([enabled, name]) => {
      if (enabled && name) {
        execute({ cause: 'initial' })
      }
    },
    { immediate: true },
  )

  const error = computed(() =>
    fetchError.value
      ? getFetchErrorMessage(fetchError.value) ||
        'خطا در دریافت آگهی‌های شرکت'
      : null,
  )

  return {
    companyAds: computed(() => data.value ?? []),
    loadingCompanyAds: pending,
    companyAdsError: error,
  }
}
