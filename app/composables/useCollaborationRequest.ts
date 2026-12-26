import type { ApiResponse } from "~/types/api";
import { getApiErrorMessage } from "~/utils/api-error";

export function useCollaborationRequest() {
  const api = useApi();
  const { $toast } = useNuxtApp();
  const sending = ref(false);

  async function sendCollaborationRequest(
    adId: number | string,
    jobseekerId: number | string,
  ) {
    sending.value = true;
    try {
      const result = await api.post<ApiResponse<{ id: number }>>(
        `/employers/ads/${adId}/jobseekers/${jobseekerId}/collaboration-request`,
      );
      $toast.success(
        result.message ||
          "درخواست همکاری ارسال شد و پیامک برای کارجو فرستاده شد.",
      );
      return result.data ?? null;
    } catch (err: unknown) {
      $toast.error(
        getApiErrorMessage(err, "ارسال درخواست همکاری با خطا مواجه شد"),
      );
      throw err;
    } finally {
      sending.value = false;
    }
  }

  return {
    sending,
    sendCollaborationRequest,
  };
}
