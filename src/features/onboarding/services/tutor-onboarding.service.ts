import { authApiRequest, authService, getAccessToken } from "@/features/auth";
import { apiRequestEnvelope } from "@/lib/http/api-client";
import { uploadFile } from "@/lib/http/upload-client";
import type { Result } from "@/types/common";
import type { TutorExperience, TutorMode } from "../data/tutor-expertise-options";
import type { AvailabilitySlotInput, ServiceMode } from "../data/tutor-service-options";

export const CATALOG_PAGE_SIZE = 20;

export interface TutorIntroInput {
  name?: string;
  about: string;
  introVideo: string;
}

export interface TutorExpertiseInput {
  mode: TutorMode;
  experience: TutorExperience;
  subjectIds: number[];
  examIds?: number[];
}

export interface CatalogOption {
  id: number;
  name: string;
  code?: string;
}

export interface TutorProfileSnapshot {
  introSubmitted?: boolean;
  expertiseSubmitted?: boolean;
  firstServiceCreated?: boolean;
  about?: string | null;
  introVideo?: string | null;
  mode?: string | null;
  experience?: string | null;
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

/** `PUT /tutors/me/onboarding/intro` */
export async function saveTutorIntro(
  input: TutorIntroInput,
): Promise<Result<TutorProfileSnapshot>> {
  return authApiRequest<TutorProfileSnapshot>("/tutors/me/onboarding/intro", {
    method: "PUT",
    body: input,
  });
}

/** `PUT /tutors/me/onboarding/expertise` */
export async function saveTutorExpertise(
  input: TutorExpertiseInput,
): Promise<Result<TutorProfileSnapshot>> {
  return authApiRequest<TutorProfileSnapshot>("/tutors/me/onboarding/expertise", {
    method: "PUT",
    body: input,
  });
}

export type CatalogKind = "subjects" | "exams";

export interface CatalogPageQuery {
  q?: string;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}

export interface CatalogPage {
  items: CatalogOption[];
  page: number;
  totalPages: number;
  totalCount: number;
  hasMore: boolean;
}

function normalizeCatalogRows(rows: unknown): CatalogOption[] {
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

/**
 * Public catalog page (`GET /subjects` or `GET /exams`).
 * Uses Backend `q` for name search and `page`/`limit` for infinite scroll.
 */
export async function fetchCatalogPage(
  kind: CatalogKind,
  query: CatalogPageQuery = {},
): Promise<Result<CatalogPage>> {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(100, Math.max(1, query.limit ?? CATALOG_PAGE_SIZE));
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const q = query.q?.trim();
  if (q) {
    params.set("q", q);
  }

  const result = await apiRequestEnvelope<unknown>(`/${kind}?${params.toString()}`, {
    signal: query.signal,
  });

  if (!result.ok) {
    return result;
  }

  const items = normalizeCatalogRows(result.data.data);
  const totalPages = result.data.pagination?.totalPages ?? 1;
  const totalCount = result.data.pagination?.totalCount ?? items.length;

  return {
    ok: true,
    data: {
      items,
      page: result.data.pagination?.currentPage ?? page,
      totalPages,
      totalCount,
      hasMore: page < totalPages,
    },
  };
}

/** `PUT /user/profile` — persist uploaded avatar path on the account. */
export async function saveTutorProfileImage(
  profileImage: string,
): Promise<Result<unknown>> {
  return authApiRequest("/user/profile", {
    method: "PUT",
    body: { profileImage },
  });
}

/** `POST /upload/image` → relative path for `profileImage`. */
export async function uploadProfileImage(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/image", file);
}

/** `POST /upload/video` → relative path for `introVideo`. */
export async function uploadIntroVideo(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/video", file);
}

export interface TutorServiceInput {
  title: string;
  description?: string;
  mode: ServiceMode;
  durationHours: number;
  pricePerHour: string;
}

/** `POST /tutor-services` — creates the first bookable service and sets the flag. */
export async function createTutorService(
  input: TutorServiceInput,
): Promise<Result<unknown>> {
  return authApiRequest("/tutor-services", {
    method: "POST",
    body: input,
  });
}

/** `PUT /availability/mine` — replace weekly availability slots. */
export async function saveTutorAvailability(
  slots: AvailabilitySlotInput[],
): Promise<Result<unknown>> {
  return authApiRequest("/availability/mine", {
    method: "PUT",
    body: { slots },
  });
}
