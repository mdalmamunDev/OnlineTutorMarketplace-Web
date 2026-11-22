import { authApiRequest, authService, getAccessToken } from "@/features/auth";
import { uploadFile } from "@/lib/http/upload-client";
import { ensureIntroVideoDuration } from "@/lib/media/intro-video";
import type { Result } from "@/types/common";
import type { CatalogOption, MyOrganizationProfileResponse } from "../types";

export type { MyOrganizationProfileResponse } from "../types";

export interface OrgDetailsInput {
  name: string;
  description: string;
  introVideo: string;
  country: string;
  city: string;
  phone: string;
  address?: string;
  website?: string;
  profileImage?: string;
}

export interface OrgProgramsInput {
  admissionInfo?: string;
  educationLevelIds?: number[];
  facilityIds?: number[];
  examIds?: number[];
}

function asOptionalString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asCatalogOptions(rows: unknown): CatalogOption[] {
  if (!Array.isArray(rows)) {
    return [];
  }
  return rows.flatMap((row) => {
    if (typeof row !== "object" || row === null) {
      return [];
    }
    const item = row as Record<string, unknown>;
    if (typeof item.id !== "number" || typeof item.name !== "string") {
      return [];
    }
    return [
      {
        id: item.id,
        name: item.name,
        code: typeof item.code === "string" ? item.code : undefined,
      },
    ];
  });
}

function parseMyOrganizationProfile(
  raw: unknown,
): Result<MyOrganizationProfileResponse> {
  if (typeof raw !== "object" || raw === null) {
    return {
      ok: false,
      error: {
        status: 0,
        code: "invalid_response",
        message: "Organization profile response was empty.",
      },
    };
  }

  const envelope = raw as Record<string, unknown>;
  const userRaw = envelope.user;
  const profileRaw = envelope.profile;

  if (typeof userRaw !== "object" || userRaw === null) {
    return {
      ok: false,
      error: {
        status: 0,
        code: "invalid_response",
        message: "Organization profile response was missing the user.",
      },
    };
  }

  const user = userRaw as Record<string, unknown>;
  if (typeof user.id !== "number" || typeof user.name !== "string") {
    return {
      ok: false,
      error: {
        status: 0,
        code: "invalid_response",
        message: "Organization profile user fields were invalid.",
      },
    };
  }

  let profile: MyOrganizationProfileResponse["profile"] = null;
  if (typeof profileRaw === "object" && profileRaw !== null) {
    const p = profileRaw as Record<string, unknown>;
    profile = {
      type: asOptionalString(p.type),
      description: asOptionalString(p.description),
      introVideo: asOptionalString(p.introVideo),
      country: asOptionalString(p.country),
      city: asOptionalString(p.city),
      website: asOptionalString(p.website),
      admissionInfo: asOptionalString(p.admissionInfo),
      detailsSubmitted: p.detailsSubmitted === true,
      programSubmitted: p.programSubmitted === true,
      educationLevels: asCatalogOptions(p.educationLevels),
      facilities: asCatalogOptions(p.facilities),
      centerExams: asCatalogOptions(p.centerExams),
    };
  }

  return {
    ok: true,
    data: {
      user: {
        id: user.id,
        name: user.name,
        profileImage: asOptionalString(user.profileImage),
        emailVerified: user.emailVerified === true,
        email: asOptionalString(user.email),
        phone: asOptionalString(user.phone),
        address: asOptionalString(user.address),
      },
      profile,
    },
  };
}

async function uploadAuthenticatedFile(
  path: "/upload/image" | "/upload/video",
  file: File,
): Promise<Result<string>> {
  const result = await uploadFile({
    path,
    file,
    accessToken: getAccessToken(),
    onUnauthorized: async () => {
      const refreshed = await authService.refreshSession();
      return refreshed.ok ? refreshed.data.accessToken : null;
    },
  });

  if (!result.ok) {
    return result;
  }

  return { ok: true, data: result.data.path };
}

/** `GET /organizations/me/profile` — same `{ user, profile }` shape as tutors. */
export async function fetchMyOrganizationProfile(): Promise<
  Result<MyOrganizationProfileResponse>
> {
  const result = await authApiRequest<unknown>("/organizations/me/profile", {
    method: "GET",
  });
  if (!result.ok) {
    return result;
  }
  return parseMyOrganizationProfile(result.data);
}

/** `PUT /organizations/me/onboarding/details` */
export async function saveOrgDetails(
  input: OrgDetailsInput,
): Promise<Result<unknown>> {
  return authApiRequest<unknown>("/organizations/me/onboarding/details", {
    method: "PUT",
    body: input,
  });
}

/** `PUT /organizations/me/onboarding/programs` */
export async function saveOrgPrograms(
  input: OrgProgramsInput,
): Promise<Result<unknown>> {
  return authApiRequest<unknown>("/organizations/me/onboarding/programs", {
    method: "PUT",
    body: input,
  });
}

/** `POST /upload/image` → relative path for organization profile image. */
export async function uploadOrgLogo(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/image", file);
}

/** `POST /upload/video` → relative path for `introVideo` (≤30s, checked client-side). */
export async function uploadOrgIntroVideo(file: File): Promise<Result<string>> {
  const duration = await ensureIntroVideoDuration(file);
  if (!duration.ok) return duration;
  return uploadAuthenticatedFile("/upload/video", file);
}
