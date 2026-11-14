import { authApiRequest, authService, getAccessToken } from "@/features/auth";
import { uploadFile } from "@/lib/http/upload-client";
import type { Result } from "@/types/common";

export interface OrgDetailsInput {
  name: string;
  organizationType: string;
  description: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
}

export interface OrgProfileSnapshot {
  detailsSubmitted?: boolean;
  programSubmitted?: boolean;
  name?: string | null;
  organizationType?: string | null;
  description?: string | null;
  country?: string | null;
  city?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  logo?: string | null;
}

function asOptionalString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function parseOrgProfile(raw: unknown): Result<OrgProfileSnapshot> {
  if (typeof raw !== "object" || raw === null) {
    return {
      ok: false,
      error: {
        status: 500,
        code: "invalid_org_profile",
        message: "Organization profile response was invalid.",
      },
    };
  }

  const row = raw as Record<string, unknown>;
  const nested =
    typeof row.organization === "object" && row.organization !== null
      ? (row.organization as Record<string, unknown>)
      : row;

  return {
    ok: true,
    data: {
      detailsSubmitted: Boolean(
        nested.detailsSubmitted ?? nested.details_submitted,
      ),
      programSubmitted: Boolean(
        nested.programSubmitted ?? nested.program_submitted,
      ),
      name: asOptionalString(nested.name ?? nested.organizationName),
      organizationType: asOptionalString(
        nested.organizationType ?? nested.organization_type ?? nested.type,
      ),
      description: asOptionalString(
        nested.description ?? nested.about,
      ),
      country: asOptionalString(nested.country),
      city: asOptionalString(nested.city),
      address: asOptionalString(nested.address),
      phone: asOptionalString(nested.phone ?? nested.contactPhone),
      email: asOptionalString(nested.email ?? nested.contactEmail),
      website: asOptionalString(nested.website ?? nested.contactWeb),
      logo: asOptionalString(nested.logo ?? nested.logoPath ?? nested.crestImage),
    },
  };
}

/** `GET /organizations/me` — prefill organization onboarding details. */
export async function fetchMyOrganizationProfile(): Promise<
  Result<OrgProfileSnapshot>
> {
  const result = await authApiRequest<unknown>("/organizations/me", {
    method: "GET",
  });
  if (!result.ok) {
    return result;
  }
  return parseOrgProfile(result.data);
}

/** `PUT /organizations/me/onboarding/details` */
export async function saveOrgDetails(
  input: OrgDetailsInput,
): Promise<Result<OrgProfileSnapshot>> {
  const result = await authApiRequest<unknown>(
    "/organizations/me/onboarding/details",
    {
      method: "PUT",
      body: input,
    },
  );
  if (!result.ok) {
    return result;
  }
  return parseOrgProfile(result.data);
}

/** `POST /upload/image` → relative path for organization logo. */
export async function uploadOrgLogo(file: File): Promise<Result<string>> {
  const result = await uploadFile({
    path: "/upload/image",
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
