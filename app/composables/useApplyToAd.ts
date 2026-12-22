import type { ApiResponse } from '~/types/api'
import {
  getApiErrorMessage,
  isResumeBasicInfoRequiredError,
} from '~/utils/api-error'

export type AdApplicationPayload = {
  id: number
  resume_source?: "hihesab" | "attachment" | null
  resume_attachment_name?: string | null
  created_at?: string | null
  requested_at?: string | null
}

/**
 * Jobseeker apply — send resume/request to an ad.
 * POST /ads/{ad}/apply
 */
export function useApplyToAd() {
  const api = useApi()
  const { $toast } = useNuxtApp()
  const loading = ref(false)
  const cancelling = ref(false)

  async function applyToAd(
    adId: string | number,
    options?: { resumeSource?: "hihesab" | "attachment" },
  ) {
    if (!adId) {
      $toast.error('شناسه آگهی یافت نشد')
      throw new Error('ad_id missing')
    }

    loading.value = true
    try {
      const body = options?.resumeSource
        ? { resume_source: options.resumeSource }
        : undefined
      const result = await api.post<ApiResponse<AdApplicationPayload>>(
        `/ads/${adId}/apply`,
        body,
      )
      return result.data ?? null
    } catch (err: any) {
      if (!isResumeBasicInfoRequiredError(err)) {
        $toast.error(getApiErrorMessage(err, 'ارسال درخواست با خطا مواجه شد'))
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  async function cancelApplication(applicationId: string | number) {
    if (!applicationId) {
      $toast.error('شناسه درخواست یافت نشد')
      throw new Error('application_id missing')
    }

    cancelling.value = true
    try {
      try {
        await api.delete(`/ads/requests/${applicationId}`)
      } catch (err: unknown) {
        const status =
          err && typeof err === 'object' && 'status' in err
            ? Number((err as { status?: number }).status)
            : 0
        if (status !== 404) throw err
      }
      $toast.success('درخواست با موفقیت لغو شد')
      return true
    } catch (err: unknown) {
      $toast.error(getApiErrorMessage(err, 'لغو درخواست با خطا مواجه شد'))
      throw err
    } finally {
      cancelling.value = false
    }
  }

  return {
    loading,
    cancelling,
    applyToAd,
    cancelApplication,
  }
}
