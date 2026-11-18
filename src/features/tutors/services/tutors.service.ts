import { apiRequestEnvelope, type ApiPagination } from "@/lib/http/api-client";
import type { Result } from "@/types/common";
import type { TutorListItem, TutorSubjectFacet } from "../types";

/** Backend `GET /tutors` `sortBy` values. */
export const TUTOR_SORT_OPTIONS = [
  { value: "rating", label: "Top Rated" },
  { value: "price", label: "Price: Low to High" },
  { value: "newest", label: "Newest" },
] as const;

export type TutorSortBy = (typeof TUTOR_SORT_OPTIONS)[number]["value"];

export function parseTutorSortBy(value: string | null | undefined): TutorSortBy {
  const match = TUTOR_SORT_OPTIONS.find((option) => option.value === value);
  return match?.value ?? "rating";
}

/** Query params accepted by Backend `GET /tutors`. */
export interface FetchTutorsQuery {
  q?: string;
  subjectId?: number;
  page?: number;
  limit?: number;
  sortBy?: TutorSortBy;
  mode?: "online" | "in-person";
  experience?: "0-1" | "1-3" | "3-5" | "5-10" | "10+";
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

export interface TutorListPage {
  data: TutorListItem[];
  pagination?: ApiPagination;
}

/** Shares identical in-flight GETs (Strict Mode remounts, overlapping effects). */
const inflightGets = new Map<string, Promise<unknown>>();

function dedupeGet<T>(key: string, run: () => Promise<T>): Promise<T> {
  const existing = inflightGets.get(key);
  if (existing) {
    return existing as Promise<T>;
  }

  const promise = run().finally(() => {
    if (inflightGets.get(key) === promise) {
      inflightGets.delete(key);
    }
  });

  inflightGets.set(key, promise);
  return promise;
}

/** Session cache so `/tutors/subjects` is not re-hit after the first success. */
const subjectsCache = new Map<string, Promise<Result<TutorSubjectsPage>>>();

/**
 * `GET /api/v1/tutors` — public tutor search/list.
 */
export async function fetchTutors(
  query: FetchTutorsQuery = {},
): Promise<Result<TutorListPage>> {
  const params = new URLSearchParams();

  const q = query.q?.trim();
  if (q) params.set("q", q);

  if (query.subjectId !== undefined) params.set("subjectId", String(query.subjectId));
  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.sortBy) params.set("sortBy", query.sortBy);
  if (query.mode) params.set("mode", query.mode);
  if (query.experience) params.set("experience", query.experience);
  if (query.minPrice !== undefined) params.set("minPrice", String(query.minPrice));
  if (query.maxPrice !== undefined) params.set("maxPrice", String(query.maxPrice));
  if (query.minRating !== undefined) params.set("minRating", String(query.minRating));

  const qs = params.toString();
  const path = qs ? `/tutors?${qs}` : "/tutors";

  return dedupeGet(`GET ${path}`, async () => {
    const result = await apiRequestEnvelope<TutorListItem[]>(path);

    if (!result.ok) {
      return result;
    }

    return {
      ok: true,
      data: {
        data: Array.isArray(result.data.data) ? result.data.data : [],
        pagination: result.data.pagination,
      },
    };
  });
}

export interface FetchTutorSubjectsQuery {
  q?: string;
  page?: number;
  /** Defaults to 50; backend caps at 100. */
  limit?: number;
}

export interface TutorSubjectsPage {
  subjects: TutorSubjectFacet[];
  /** Total public tutors for the "All" chip. */
  allTutorCount: number;
  pagination?: ApiPagination;
}

/**
 * `GET /api/v1/tutors/subjects` — subjects that have public tutors, ordered by count.
 * Paginated so a huge subjects catalog never loads in one response.
 */
export function fetchTutorSubjects(
  query: FetchTutorSubjectsQuery = {},
): Promise<Result<TutorSubjectsPage>> {
  const params = new URLSearchParams();
  const q = query.q?.trim();
  if (q) params.set("q", q);
  if (query.page !== undefined) params.set("page", String(query.page));
  params.set("limit", String(query.limit ?? 50));

  const qs = params.toString();
  const path = `/tutors/subjects?${qs}`;
  const cacheKey = `GET ${path}`;

  const existing = subjectsCache.get(cacheKey);
  if (existing) return existing;

  const promise = dedupeGet(cacheKey, async (): Promise<Result<TutorSubjectsPage>> => {
    const result = await apiRequestEnvelope<TutorSubjectFacet[]>(path);

    if (!result.ok) {
      subjectsCache.delete(cacheKey);
      return result;
    }

    const allTutorCount =
      typeof result.data.extra?.allTutorCount === "number"
        ? result.data.extra.allTutorCount
        : 0;

    return {
      ok: true,
      data: {
        subjects: Array.isArray(result.data.data) ? result.data.data : [],
        allTutorCount,
        pagination: result.data.pagination,
      },
    };
  });

  subjectsCache.set(cacheKey, promise);
  return promise;
}
