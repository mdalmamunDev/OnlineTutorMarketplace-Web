/** Sidebar filters that map onto Backend `GET /organizations` query params.
 * Top chips own `examId` / `educationLevelId` separately (like tutor `subject`).
 */

export interface OrgListFilters {
  country?: string;
  city?: string;
  facilityId?: number;
}

const SIDEBAR_KEYS = ["country", "city", "facilityId"] as const;

function parsePositiveInt(value: string | null): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

/** Reads sidebar filter params from the current URL search params. */
export function parseOrgListFilters(
  params: URLSearchParams | { get(name: string): string | null },
): OrgListFilters {
  const country = params.get("country")?.trim() || undefined;
  const city = params.get("city")?.trim() || undefined;
  const facilityId = parsePositiveInt(params.get("facilityId"));

  return {
    ...(country ? { country } : {}),
    ...(city ? { city } : {}),
    ...(facilityId !== undefined ? { facilityId } : {}),
  };
}

/** True when any sidebar filter is active. */
export function hasOrgListFilters(filters: OrgListFilters): boolean {
  return Boolean(filters.country) || Boolean(filters.city) || filters.facilityId !== undefined;
}

/** Writes sidebar filters onto a URLSearchParams clone (mutates and returns it). */
export function applyOrgListFilters(
  params: URLSearchParams,
  filters: OrgListFilters,
): URLSearchParams {
  for (const key of SIDEBAR_KEYS) {
    params.delete(key);
  }

  if (filters.country) params.set("country", filters.country);
  if (filters.city) params.set("city", filters.city);
  if (filters.facilityId !== undefined) {
    params.set("facilityId", String(filters.facilityId));
  }

  return params;
}

/** Clears only sidebar filter keys; keeps q/sortBy/page/examId/educationLevelId. */
export function clearOrgListFilters(params: URLSearchParams): URLSearchParams {
  for (const key of SIDEBAR_KEYS) {
    params.delete(key);
  }
  return params;
}

/** Flat record for search form hidden fields / chip extraQuery. */
export function orgListFiltersToRecord(filters: OrgListFilters): Record<string, string> {
  const record: Record<string, string> = {};
  if (filters.country) record.country = filters.country;
  if (filters.city) record.city = filters.city;
  if (filters.facilityId !== undefined) {
    record.facilityId = String(filters.facilityId);
  }
  return record;
}
