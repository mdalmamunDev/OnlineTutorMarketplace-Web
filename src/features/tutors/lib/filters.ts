/** Sidebar filters that map 1:1 onto Backend `GET /tutors` query params. */

export const TUTOR_PRICE_OPTIONS = [
  { id: "under-20", label: "Under $20", minPrice: undefined, maxPrice: 20 },
  { id: "20-40", label: "$20 - $40", minPrice: 20, maxPrice: 40 },
  { id: "40-60", label: "$40 - $60", minPrice: 40, maxPrice: 60 },
  { id: "60-plus", label: "$60+", minPrice: 60, maxPrice: undefined },
] as const;

export const TUTOR_MODE_OPTIONS = [
  { value: "online", label: "Online" },
  { value: "in-person", label: "In-person" },
] as const;

export const TUTOR_EXPERIENCE_OPTIONS = [
  { value: "0-1", label: "0-1 years" },
  { value: "1-3", label: "1-3 years" },
  { value: "3-5", label: "3-5 years" },
  { value: "5-10", label: "5-10 years" },
  { value: "10+", label: "10+ years" },
] as const;

export const TUTOR_RATING_OPTIONS = [
  { value: 4.5, label: "4.5 & above" },
  { value: 4.0, label: "4.0 & above" },
  { value: 3.5, label: "3.5 & above" },
] as const;

export type TutorModeFilter = (typeof TUTOR_MODE_OPTIONS)[number]["value"];
export type TutorExperienceFilter = (typeof TUTOR_EXPERIENCE_OPTIONS)[number]["value"];
export type TutorPriceFilterId = (typeof TUTOR_PRICE_OPTIONS)[number]["id"];

export interface TutorListFilters {
  mode?: TutorModeFilter;
  experience?: TutorExperienceFilter;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

const SIDEBAR_KEYS = ["mode", "experience", "minPrice", "maxPrice", "minRating"] as const;

function parsePositiveNumber(value: string | null): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

/** Reads sidebar filter params from the current URL search params. */
export function parseTutorListFilters(
  params: URLSearchParams | { get(name: string): string | null },
): TutorListFilters {
  const modeRaw = params.get("mode");
  const mode = TUTOR_MODE_OPTIONS.find((option) => option.value === modeRaw)?.value;

  const experienceRaw = params.get("experience");
  const experience = TUTOR_EXPERIENCE_OPTIONS.find((option) => option.value === experienceRaw)?.value;

  const minPrice = parsePositiveNumber(params.get("minPrice"));
  const maxPrice = parsePositiveNumber(params.get("maxPrice"));
  const minRating = parsePositiveNumber(params.get("minRating"));

  const rating = TUTOR_RATING_OPTIONS.find((option) => option.value === minRating)?.value;

  return {
    ...(mode ? { mode } : {}),
    ...(experience ? { experience } : {}),
    ...(minPrice !== undefined ? { minPrice } : {}),
    ...(maxPrice !== undefined ? { maxPrice } : {}),
    ...(rating !== undefined ? { minRating: rating } : {}),
  };
}

/** True when any sidebar filter is active. */
export function hasTutorListFilters(filters: TutorListFilters): boolean {
  return (
    filters.mode !== undefined ||
    filters.experience !== undefined ||
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.minRating !== undefined
  );
}

/** Active price bucket id, if the URL matches a known preset. */
export function priceFilterIdFromFilters(filters: TutorListFilters): TutorPriceFilterId | undefined {
  const match = TUTOR_PRICE_OPTIONS.find(
    (option) => option.minPrice === filters.minPrice && option.maxPrice === filters.maxPrice,
  );
  return match?.id;
}

/** Writes sidebar filters onto a URLSearchParams clone (mutates and returns it). */
export function applyTutorListFilters(
  params: URLSearchParams,
  filters: TutorListFilters,
): URLSearchParams {
  for (const key of SIDEBAR_KEYS) {
    params.delete(key);
  }

  if (filters.mode) params.set("mode", filters.mode);
  if (filters.experience) params.set("experience", filters.experience);
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
  if (filters.minRating !== undefined) params.set("minRating", String(filters.minRating));

  return params;
}

/** Clears only sidebar filter keys; keeps q/subject/sortBy/page. */
export function clearTutorListFilters(params: URLSearchParams): URLSearchParams {
  for (const key of SIDEBAR_KEYS) {
    params.delete(key);
  }
  return params;
}

/** Flat record for search form hidden fields / subject chip query parts. */
export function tutorListFiltersToRecord(filters: TutorListFilters): Record<string, string> {
  const record: Record<string, string> = {};
  if (filters.mode) record.mode = filters.mode;
  if (filters.experience) record.experience = filters.experience;
  if (filters.minPrice !== undefined) record.minPrice = String(filters.minPrice);
  if (filters.maxPrice !== undefined) record.maxPrice = String(filters.maxPrice);
  if (filters.minRating !== undefined) record.minRating = String(filters.minRating);
  return record;
}
