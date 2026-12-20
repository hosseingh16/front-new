import { resolveAvatarUrl } from "~/libs/utils";
import { isDefaultCompanyLogo, resolveCompanyLogoDisplaySrc } from "~/utils/company-basic-info";
import {
  attachmentRevision,
  reconcileUserPayload,
} from "~/utils/reconcile-attachment";
import { isEmployerUser, isJobSeekerUser } from "~/utils/user-role";

/**
 * Resolves the authenticated user payload from nuxt-auth-sanctum.
 * API shape is usually `{ data: { name, ... } }` but may also be flat.
 */
let fullProfileInFlight: Promise<void> | null = null;

function hasLoadedResumePayload(
  user: Record<string, unknown> | null | undefined,
) {
  return (
    user != null && Object.prototype.hasOwnProperty.call(user, "resume_personal")
  );
}

/** Employer chrome uses the organization logo, not the personal account photo. */
function employerCompanyLogo(
  user: Record<string, unknown> | null | undefined,
): string | null {
  if (!user) return null;

  const company = user.company;
  if (company && typeof company === "object" && "logo" in company) {
    const logo = (company as { logo?: unknown }).logo;
    if (typeof logo === "string") return logo;
    if (logo == null) return null;
  }

  return typeof user.company_logo === "string" ? user.company_logo : null;
}

export function useCurrentUser() {
  const sanctumUser = useSanctumUser<any>();
  const config = useRuntimeConfig();

  const user = computed(() => {
    const raw = sanctumUser.value;
    if (!raw || typeof raw !== "object") return null;

    const root = raw as Record<string, unknown>;
    if (root.data && typeof root.data === "object") {
      return root.data as Record<string, unknown>;
    }

    return root;
  });

  const isEmployer = computed(() => isEmployerUser(user.value));
  const isJobSeeker = computed(() => isJobSeekerUser(user.value));

  const name = computed(() => {
    const personal = user.value?.resume_personal as
      | Record<string, unknown>
      | null
      | undefined;
    const accountName =
      typeof user.value?.name === "string" ? user.value.name.trim() : "";
    const resumeName =
      typeof personal?.name === "string" ? personal.name.trim() : "";
    // Job seekers rename themselves on the resume. The account name lags until
    // the full profile is saved or refreshed, so the sidebar follows the resume.
    const value = isJobSeeker.value ? resumeName || accountName : accountName;
    return value || "—";
  });

  const avatar = computed(() => {
    const baseUrl = config.public.baseUrl as string;

    if (isEmployer.value) {
      const logo = employerCompanyLogo(user.value);
      if (!logo || isDefaultCompanyLogo(logo)) return null;
      return resolveCompanyLogoDisplaySrc(logo, baseUrl);
    }

    const value =
      user.value?.avatar ??
      user.value?.profile_image ??
      user.value?.profileImage;
    return resolveAvatarUrl(value, baseUrl);
  });

  const cellphone = computed(() => {
    const value =
      user.value?.cellphone ??
      user.value?.phone ??
      user.value?.username ??
      user.value?.mobile;
    if (typeof value !== "string" && typeof value !== "number") return "—";
    const trimmed = String(value).trim();
    return trimmed || "—";
  });

  function applyUserPayload(payload: unknown, startedRevision = attachmentRevision()) {
    payload = reconcileUserPayload(payload, startedRevision);
    if (!payload || typeof payload !== "object") return;

    const root = payload as Record<string, unknown>;
    const current =
      sanctumUser.value && typeof sanctumUser.value === "object"
        ? (sanctumUser.value as Record<string, unknown>)
        : {};

    if (root.data && typeof root.data === "object") {
      const currentData =
        current.data && typeof current.data === "object"
          ? (current.data as Record<string, unknown>)
          : {};

      sanctumUser.value = {
        ...current,
        ...root,
        data: {
          ...currentData,
          ...(root.data as Record<string, unknown>),
        },
      };
      return;
    }

    const currentData =
      current.data && typeof current.data === "object"
        ? (current.data as Record<string, unknown>)
        : {};

    sanctumUser.value = {
      ...current,
      data: {
        ...currentData,
        ...root,
      },
    };
  }

  /** Shallow-merge fields into the current user `data` object. */
  function patchUser(fields: Record<string, unknown>) {
    const current = sanctumUser.value;
    if (!current || typeof current !== "object") {
      sanctumUser.value = { data: fields };
      return;
    }

    const root = current as Record<string, unknown>;
    if (root.data && typeof root.data === "object") {
      sanctumUser.value = {
        ...root,
        data: {
          ...(root.data as Record<string, unknown>),
          ...fields,
        },
      };
      return;
    }

    sanctumUser.value = {
      ...root,
      ...fields,
    };
  }

  async function refreshUser() {
    const api = useApi();
    const startedRevision = attachmentRevision();
    const startedId = user.value?.id ?? null;

    try {
      const result = await api.get<any>("/user");
      const currentId = user.value?.id ?? null;
      if (String(currentId ?? "") !== String(startedId ?? "")) return;
      applyUserPayload(result, startedRevision);
    } catch {
      // Keep the current user if refresh fails.
    }
  }

  /**
   * Sanctum identity is lightweight. CV / apply / my-resume still need the
   * full GET /api/v1/user payload — fetch it once when resume data is missing.
   */
  async function ensureFullProfile() {
    if (hasLoadedResumePayload(user.value)) return;

    if (!fullProfileInFlight) {
      fullProfileInFlight = refreshUser().finally(() => {
        fullProfileInFlight = null;
      });
    }

    await fullProfileInFlight;
  }

  return {
    sanctumUser,
    user,
    name,
    avatar,
    cellphone,
    isEmployer,
    isJobSeeker,
    applyUserPayload,
    patchUser,
    refreshUser,
    ensureFullProfile,
  };
}
