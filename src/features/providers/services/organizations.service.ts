import {
  apiRequest,
  apiRequestEnvelope,
  type ApiPagination,
} from "@/lib/http/api-client";
import { cachedGet, clearClientGetCache } from "@/lib/http/client-get-cache";
import type { Result } from "@/types/common";
import { normalizeOrganizationDetail } from "../lib/normalize-organization-detail";
import { normalizeOrganizationList } from "../lib/normalize-organization-list";
import type { OrganizationListItem, ProviderKind, ProviderProfile } from "../types";

/** Backend `GET /organizations` `sortBy` values. */
export const ORG_SORT_OPTIONS = [
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
] as const;

export type OrgSortBy = (typeof ORG_SORT_OPTIONS)[number]["value"];

export function parseOrgSortBy(value: string | null | undefined): OrgSortBy {
  const match = ORG_SORT_OPTIONS.find((option) => option.value === value);
  return match?.value ?? "rating";
}

/** Maps marketplace kind → Backend `type` query. */
export function orgApiTypeForKind(kind: ProviderKind): "school" | "center" {
  return kind === "school" ? "school" : "center";
}

export interface FetchOrganizationsQuery {
  kind: ProviderKind;
  q?: string;
  page?: number;
  limit?: number;
  sortBy?: OrgSortBy;
  country?: string;
  city?: string;
  educationLevelId?: number;
  facilityId?: number;
  examId?: number;
}

export interface OrganizationListPage {
  data: ProviderProfile[];
  pagination?: ApiPagination;
}

const ORG_CACHE_PREFIX = "organizations:";

/** Drops Web client caches for public organization list / detail GETs. */
export function clearOrganizationClientCaches(): void {
  clearClientGetCache(ORG_CACHE_PREFIX);
}

/**
 * `GET /api/v1/organizations` — public school / center search.
 */
export function fetchOrganizations(
  query: FetchOrganizationsQuery,
): Promise<Result<OrganizationListPage>> {
  const params = new URLSearchParams();
  params.set("type", orgApiTypeForKind(query.kind));

  const q = query.q?.trim();
  if (q) params.set("q", q);
  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.sortBy) params.set("sortBy", query.sortBy);

  const country = query.country?.trim();
  if (country) params.set("country", country);
  const city = query.city?.trim();
  if (city) params.set("city", city);
  if (query.educationLevelId !== undefined) {
    params.set("educationLevelId", String(query.educationLevelId));
  }
  if (query.facilityId !== undefined) params.set("facilityId", String(query.facilityId));
  if (query.examId !== undefined) params.set("examId", String(query.examId));

  const path = `/organizations?${params.toString()}`;

  return cachedGet(`${ORG_CACHE_PREFIX}GET ${path}`, async () => {
    const result = await apiRequestEnvelope<OrganizationListItem[]>(path);
    if (!result.ok) return result;

    return {
      ok: true,
      data: {
        data: normalizeOrganizationList(result.data.data, query.kind),
        pagination: result.data.pagination,
      },
    };
  });
}

export interface OrgFilterOption {
  id: number;
  name: string;
}

export interface OrgFilterOptions {
  facilities: OrgFilterOption[];
}

/** Public exam facet from Backend `GET /organizations/exams`. */
export type OrgCenterExamFacet = {
  id: number;
  name: string;
  centerCount: number;
};

/** Public education-level facet from Backend `GET /organizations/education-levels`. */
export type OrgEducationLevelFacet = {
  id: number;
  name: string;
  schoolCount: number;
};

export interface FetchOrganizationExamsQuery {
  q?: string;
  page?: number;
  limit?: number;
}

export type FetchOrganizationEducationLevelsQuery = FetchOrganizationExamsQuery;

export interface OrganizationExamsPage {
  exams: OrgCenterExamFacet[];
  allCenterCount: number;
  pagination?: ApiPagination;
}

export interface OrganizationEducationLevelsPage {
  educationLevels: OrgEducationLevelFacet[];
  allSchoolCount: number;
  pagination?: ApiPagination;
}

function normalizeNamedOptions(rows: unknown): OrgFilterOption[] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    if (typeof row !== "object" || row === null) return [];
    const item = row as Record<string, unknown>;
    if (typeof item.id !== "number" || typeof item.name !== "string") return [];
    const name = item.name.trim();
    if (!name) return [];
    return [{ id: item.id, name }];
  });
}

/** Facility catalog options for the school directory sidebar. */
export function fetchOrgFilterOptions(): Promise<Result<OrgFilterOptions>> {
  return cachedGet(`${ORG_CACHE_PREFIX}GET filter-options`, async () => {
    const facilitiesResult = await apiRequestEnvelope<unknown>(
      "/catalogs?type=facility&limit=50",
    );

    if (!facilitiesResult.ok) return facilitiesResult;

    return {
      ok: true,
      data: {
        facilities: normalizeNamedOptions(facilitiesResult.data.data),
      },
    };
  });
}

/**
 * `GET /api/v1/organizations/exams` — exams offered by public test centers
 * (`org_center_exams`), ordered by center count.
 */
export function fetchOrganizationExams(
  query: FetchOrganizationExamsQuery = {},
): Promise<Result<OrganizationExamsPage>> {
  const params = new URLSearchParams();
  const q = query.q?.trim();
  if (q) params.set("q", q);
  if (query.page !== undefined) params.set("page", String(query.page));
  params.set("limit", String(query.limit ?? 50));

  const qs = params.toString();
  const path = `/organizations/exams?${qs}`;

  return cachedGet(`${ORG_CACHE_PREFIX}GET ${path}`, async () => {
    const result = await apiRequestEnvelope<OrgCenterExamFacet[]>(path);
    if (!result.ok) return result;

    const allCenterCount =
      typeof result.data.extra?.allCenterCount === "number"
        ? result.data.extra.allCenterCount
        : 0;

    return {
      ok: true,
      data: {
        exams: Array.isArray(result.data.data) ? result.data.data : [],
        allCenterCount,
        pagination: result.data.pagination,
      },
    };
  });
}

/**
 * `GET /api/v1/organizations/education-levels` — levels offered by public schools
 * (`org_school_cat_education_levels`), ordered by school count.
 */
export function fetchOrganizationEducationLevels(
  query: FetchOrganizationEducationLevelsQuery = {},
): Promise<Result<OrganizationEducationLevelsPage>> {
  const params = new URLSearchParams();
  const q = query.q?.trim();
  if (q) params.set("q", q);
  if (query.page !== undefined) params.set("page", String(query.page));
  params.set("limit", String(query.limit ?? 50));

  const qs = params.toString();
  const path = `/organizations/education-levels?${qs}`;

  return cachedGet(`${ORG_CACHE_PREFIX}GET ${path}`, async () => {
    const result = await apiRequestEnvelope<OrgEducationLevelFacet[]>(path);
    if (!result.ok) return result;

    const allSchoolCount =
      typeof result.data.extra?.allSchoolCount === "number"
        ? result.data.extra.allSchoolCount
        : 0;

    return {
      ok: true,
      data: {
        educationLevels: Array.isArray(result.data.data) ? result.data.data : [],
        allSchoolCount,
        pagination: result.data.pagination,
      },
    };
  });
}

/**
 * `GET /api/v1/organizations/:userId` plus reviews for the profile page.
 */
export function fetchOrganizationById(
  organizationUserId: number,
  preferredKind?: ProviderKind,
): Promise<Result<ProviderProfile>> {
  return cachedGet(
    `${ORG_CACHE_PREFIX}GET /organizations/${organizationUserId}+reviews:${preferredKind ?? "any"}`,
    async () => {
      const [orgResult, reviewsResult] = await Promise.all([
        apiRequest<unknown>(`/organizations/${organizationUserId}`),
        apiRequestEnvelope<unknown>(
          `/reviews?organizationId=${organizationUserId}&limit=20`,
        ),
      ]);

      if (!orgResult.ok) return orgResult;

      const reviews = reviewsResult.ok ? reviewsResult.data.data : [];
      const provider = normalizeOrganizationDetail(orgResult.data, reviews, preferredKind);

      if (!provider) {
        return {
          ok: false,
          error: {
            status: 404,
            code: "organization_not_found",
            message: "Organization not found",
          },
        };
      }

      return { ok: true, data: provider };
    },
  );
}
