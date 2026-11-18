import { apiRequestEnvelope, type ApiPagination } from "@/lib/http/api-client";
import type { Result } from "@/types/common";
import type { TutorListItem } from "../types";

/** Query params accepted by Backend `GET /tutors`. */
export interface FetchTutorsQuery {
  q?: string;
  page?: number;
  limit?: number;
  sortBy?: "rating" | "price" | "newest";
}

export interface TutorListPage {
  data: TutorListItem[];
  pagination?: ApiPagination;
}

/**
 * `GET /api/v1/tutors` — public tutor search/list.
 */
export async function fetchTutors(
  query: FetchTutorsQuery = {},
): Promise<Result<TutorListPage>> {
  const params = new URLSearchParams();

  const q = query.q?.trim();
  if (q) params.set("q", q);

  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  if (query.sortBy) params.set("sortBy", query.sortBy);

  const qs = params.toString();
  const path = qs ? `/tutors?${qs}` : "/tutors";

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
}
