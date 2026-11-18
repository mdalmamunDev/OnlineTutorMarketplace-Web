import {
  apiRequest,
  apiRequestEnvelope,
  type ApiPagination,
} from "@/lib/http/api-client";
import { cachedGet, clearClientGetCache } from "@/lib/http/client-get-cache";
import type { Result } from "@/types/common";
import { normalizeTutorDetail } from "../lib/normalize-tutor-detail";
import type { Tutor, TutorListItem, TutorSubjectFacet } from "../types";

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

const TUTOR_CACHE_PREFIX = "tutors:";

/** Drops Web client caches for public tutor list / subjects / detail GETs. */
export function clearTutorClientCaches(): void {
  clearClientGetCache(TUTOR_CACHE_PREFIX);
}

/**
 * `GET /api/v1/tutors` — public tutor search/list.
 * Cached in-memory (same idea as Admin RTK Query list GETs).
 */
export function fetchTutors(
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

  return cachedGet(`${TUTOR_CACHE_PREFIX}GET ${path}`, async () => {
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

  return cachedGet(`${TUTOR_CACHE_PREFIX}GET ${path}`, async () => {
    const result = await apiRequestEnvelope<TutorSubjectFacet[]>(path);

    if (!result.ok) {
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
}

/**
 * `GET /api/v1/tutors/:userId` plus `GET /api/v1/reviews?tutorId=` for the profile page.
 */
export function fetchTutorById(tutorUserId: number): Promise<Result<Tutor>> {
  return cachedGet(`${TUTOR_CACHE_PREFIX}GET /tutors/${tutorUserId}+reviews`, async () => {
    const [tutorResult, reviewsResult] = await Promise.all([
      apiRequest<unknown>(`/tutors/${tutorUserId}`),
      apiRequestEnvelope<unknown>(`/reviews?tutorId=${tutorUserId}&limit=20`),
    ]);

    if (!tutorResult.ok) {
      return tutorResult;
    }

    const reviews = reviewsResult.ok ? reviewsResult.data.data : [];
    const tutor = normalizeTutorDetail(tutorResult.data, reviews);

    if (!tutor) {
      return {
        ok: false,
        error: {
          status: 404,
          code: "tutor_not_found",
          message: "Tutor not found",
        },
      };
    }

    return { ok: true, data: tutor };
  });
}
