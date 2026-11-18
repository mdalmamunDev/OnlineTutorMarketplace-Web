import { authApiRequest, authService, getAccessToken } from "@/features/auth";
import { apiRequestEnvelope } from "@/lib/http/api-client";
import { cachedGet } from "@/lib/http/client-get-cache";
import { uploadFile } from "@/lib/http/upload-client";
import { store } from "@/store";
import {
  clearTutorProfile,
  setTutorProfile,
  tutorProfileError,
  tutorProfileLoading,
} from "@/store/tutor-profile-slice";
import type { Result } from "@/types/common";
import type { TutorExperience, TutorMode } from "../data/tutor-expertise-options";
import type { AvailabilitySlotInput, ServiceMode } from "../data/tutor-service-options";
import type {
  CatalogOption,
  MyTutorProfileResponse,
  TutorAvailabilitySnapshot,
  TutorServiceSnapshot,
} from "../types";

export const CATALOG_PAGE_SIZE = 20;

export type {
  CatalogOption,
  MyTutorProfileResponse,
  TutorAvailabilitySnapshot,
  TutorServiceSnapshot,
} from "../types";

export interface TutorIntroInput {
  name?: string;
  about: string;
  introVideo: string;
  idDocument: string;
  teachingCertificate: string;
}

export interface TutorExpertiseInput {
  mode: TutorMode;
  experience: TutorExperience;
  subjectIds: number[];
  examIds?: number[];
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

function asServices(rows: unknown): TutorServiceSnapshot[] {
  if (!Array.isArray(rows)) {
    return [];
  }
  return rows.flatMap((row) => {
    if (typeof row !== "object" || row === null) {
      return [];
    }
    const item = row as Record<string, unknown>;
    if (
      typeof item.id !== "number" ||
      typeof item.title !== "string" ||
      typeof item.mode !== "string" ||
      typeof item.durationHours !== "number"
    ) {
      return [];
    }
    const price = item.pricePerHour;
    if (typeof price !== "string" && typeof price !== "number") {
      return [];
    }
    return [
      {
        id: item.id,
        title: item.title,
        description: typeof item.description === "string" ? item.description : null,
        mode: item.mode,
        durationHours: item.durationHours,
        pricePerHour: price,
      },
    ];
  });
}

function asAvailability(rows: unknown): TutorAvailabilitySnapshot[] {
  if (!Array.isArray(rows)) {
    return [];
  }
  return rows.flatMap((row) => {
    if (typeof row !== "object" || row === null) {
      return [];
    }
    const item = row as Record<string, unknown>;
    if (
      typeof item.weekday !== "string" ||
      typeof item.startTime !== "string" ||
      typeof item.endTime !== "string"
    ) {
      return [];
    }
    return [
      {
        weekday: item.weekday,
        startTime: item.startTime,
        endTime: item.endTime,
      },
    ];
  });
}

function parseMyTutorProfile(raw: unknown): Result<MyTutorProfileResponse> {
  if (typeof raw !== "object" || raw === null) {
    return {
      ok: false,
      error: {
        status: 0,
        code: "invalid_response",
        message: "Tutor profile response was empty.",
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
        message: "Tutor profile response was missing the user.",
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
        message: "Tutor profile user fields were invalid.",
      },
    };
  }

  let profile: MyTutorProfileResponse["profile"] = null;
  if (typeof profileRaw === "object" && profileRaw !== null) {
    const p = profileRaw as Record<string, unknown>;
    profile = {
      about: typeof p.about === "string" ? p.about : null,
      introVideo: typeof p.introVideo === "string" ? p.introVideo : null,
      idDocument: typeof p.idDocument === "string" ? p.idDocument : null,
      teachingCertificate:
        typeof p.teachingCertificate === "string" ? p.teachingCertificate : null,
      mode: typeof p.mode === "string" ? p.mode : null,
      experience: typeof p.experience === "string" ? p.experience : null,
      introSubmitted: p.introSubmitted === true,
      expertiseSubmitted: p.expertiseSubmitted === true,
      firstServiceCreated: p.firstServiceCreated === true,
      subjects: asCatalogOptions(p.subjects),
      exams: asCatalogOptions(p.exams),
      services: asServices(p.services),
      availability: asAvailability(p.availability),
    };
  }

  return {
    ok: true,
    data: {
      user: {
        id: user.id,
        name: user.name,
        profileImage:
          typeof user.profileImage === "string" ? user.profileImage : null,
        emailVerified: user.emailVerified === true,
      },
      profile,
    },
  };
}

function currentAuthUserId(): number | null {
  return store.getState().auth.user?.id ?? null;
}

/** Drop the Redux me-profile cache after a write (Backend Redis is invalidated server-side). */
export function invalidateMyTutorProfileCache(): void {
  store.dispatch(clearTutorProfile());
}

export interface FetchMyTutorProfileOptions {
  /** Bypass Redux and hit the network (e.g. after a write). */
  force?: boolean;
}

/**
 * `GET /tutors/me/profile` — serves from Redux when warm, otherwise fetches
 * and stores the result. Backend may also serve from Redis (`extra.cached`).
 */
export async function fetchMyTutorProfile(
  options: FetchMyTutorProfileOptions = {},
): Promise<Result<MyTutorProfileResponse>> {
  const userId = currentAuthUserId();
  if (userId === null) {
    return {
      ok: false,
      error: {
        status: 401,
        code: "unauthenticated",
        message: "Sign in to load your tutor profile.",
      },
    };
  }

  const cached = store.getState().tutorProfile;
  if (
    !options.force &&
    cached.status === "ready" &&
    cached.userId === userId &&
    cached.data
  ) {
    return { ok: true, data: cached.data };
  }

  store.dispatch(tutorProfileLoading({ userId }));

  const result = await authApiRequest<unknown>("/tutors/me/profile", {
    method: "GET",
  });

  if (!result.ok) {
    store.dispatch(
      tutorProfileError({ userId, message: result.error.message }),
    );
    return result;
  }

  const parsed = parseMyTutorProfile(result.data);
  if (!parsed.ok) {
    store.dispatch(
      tutorProfileError({ userId, message: parsed.error.message }),
    );
    return parsed;
  }

  store.dispatch(
    setTutorProfile({
      userId,
      data: parsed.data,
    }),
  );

  return parsed;
}

async function uploadAuthenticatedFile(
  path: "/upload/image" | "/upload/video" | "/upload/file",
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
  const result = await authApiRequest<TutorProfileSnapshot>(
    "/tutors/me/onboarding/intro",
    {
      method: "PUT",
      body: input,
    },
  );
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}

/** `PUT /tutors/me/onboarding/expertise` */
export async function saveTutorExpertise(
  input: TutorExpertiseInput,
): Promise<Result<TutorProfileSnapshot>> {
  const result = await authApiRequest<TutorProfileSnapshot>(
    "/tutors/me/onboarding/expertise",
    {
      method: "PUT",
      body: input,
    },
  );
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}

export type CatalogKind =
  | "subjects"
  | "exams"
  | "education_levels"
  | "facilities";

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

function catalogListPath(kind: CatalogKind, params: URLSearchParams): string {
  if (kind === "education_levels") {
    params.set("type", "education_level");
    return `/catalogs?${params.toString()}`;
  }
  if (kind === "facilities") {
    params.set("type", "facility");
    return `/catalogs?${params.toString()}`;
  }
  return `/${kind}?${params.toString()}`;
}

/**
 * Public catalog page:
 * - `GET /subjects` / `GET /exams`
 * - `GET /catalogs?type=education_level|facility`
 *
 * Uses Backend `q` (when supported) plus `page`/`limit` for infinite scroll.
 * Successful pages are client-cached (skip cache when `signal` is set so abort
 * cannot poison the shared entry).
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

  const path = catalogListPath(kind, params);

  const load = async (): Promise<Result<CatalogPage>> => {
    const result = await apiRequestEnvelope<unknown>(path, {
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
  };

  if (query.signal) {
    return load();
  }

  return cachedGet(`catalog:GET ${path}`, load);
}

/** `PUT /user/profile` — persist uploaded avatar path on the account. */
export async function saveTutorProfileImage(
  profileImage: string,
): Promise<Result<unknown>> {
  const result = await authApiRequest("/user/profile", {
    method: "PUT",
    body: { profileImage },
  });
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}

/** `POST /upload/image` → relative path for `profileImage`. */
export async function uploadProfileImage(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/image", file);
}

/** `POST /upload/video` → relative path for `introVideo`. */
export async function uploadIntroVideo(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/video", file);
}

/** `POST /upload/file` → relative path for ID / certificate documents. */
export async function uploadTutorDocument(file: File): Promise<Result<string>> {
  return uploadAuthenticatedFile("/upload/file", file);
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
  const result = await authApiRequest("/tutor-services", {
    method: "POST",
    body: input,
  });
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}

/** `PUT /tutor-services/:id` — update an existing service when revisiting step 3. */
export async function updateTutorService(
  serviceId: number,
  input: TutorServiceInput,
): Promise<Result<unknown>> {
  const result = await authApiRequest(`/tutor-services/${serviceId}`, {
    method: "PUT",
    body: input,
  });
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}

/** `PUT /availability/mine` — replace weekly availability slots. */
export async function saveTutorAvailability(
  slots: AvailabilitySlotInput[],
): Promise<Result<unknown>> {
  const result = await authApiRequest("/availability/mine", {
    method: "PUT",
    body: { slots },
  });
  if (result.ok) {
    invalidateMyTutorProfileCache();
  }
  return result;
}
