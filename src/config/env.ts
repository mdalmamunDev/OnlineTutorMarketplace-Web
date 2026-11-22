/**
 * Client-safe environment access.
 *
 * IMPORTANT: every `process.env` lookup below is written as a static property
 * access. Next.js inlines `NEXT_PUBLIC_*` values at build time by matching the
 * literal expression, so dynamic lookups such as `process.env[key]` would
 * silently resolve to `undefined` in the browser. Never refactor these into a
 * loop or a helper that takes the key as an argument.
 */

const DEFAULT_APP_URL = "http://localhost:3004";
const DEFAULT_API_BASE_URL = "http://localhost:8080/api/v1";
const DEFAULT_UPLOAD_BASE_URL = "http://localhost:8080/uploads";
const DEFAULT_SOCKET_URL = "http://localhost:8080";

function withDefault(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

function withDefaultPositiveInt(value: string | undefined, fallback: number): number {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || !Number.isInteger(parsed) || parsed < 1) {
    return fallback;
  }
  return parsed;
}

export const publicEnv = {
  /** Absolute origin the app is served from (port 3004 in development). */
  appUrl: withDefault(process.env.NEXT_PUBLIC_APP_URL, DEFAULT_APP_URL),
  /** Backend base URL including `/api/v1` (e.g. http://localhost:8080/api/v1). */
  apiBaseUrl: withDefault(process.env.NEXT_PUBLIC_API_BASE_URL, DEFAULT_API_BASE_URL),
  /**
   * Public origin for uploaded files (`/uploads` on the backend).
   * Same role as Admin's `VITE_IMAGE_URL`.
   */
  uploadBaseUrl: withDefault(process.env.NEXT_PUBLIC_UPLOAD_BASE_URL, DEFAULT_UPLOAD_BASE_URL),
  /**
   * Socket.IO server root URL (e.g. http://localhost:8080).
   * Configured via NEXT_PUBLIC_SOCKET_URL (Next.js) / VITE_SOCKET_URL.
   */
  socketUrl: withDefault(process.env.NEXT_PUBLIC_SOCKET_URL, DEFAULT_SOCKET_URL),
  /**
   * While `true`, register uses an in-memory mock instead of `POST /auth/sign-up`.
   * Sign-in, verify-email, and refresh always call the real backend.
   * Defaults to off (`false` / unset).
   */
  authMockEnabled: withDefault(process.env.NEXT_PUBLIC_AUTH_MOCK, "false") !== "false",
  /**
   * Max intro video length in seconds (tutor / org onboarding uploads).
   * Client-enforced from video metadata before upload.
   */
  introVideoMaxSeconds: withDefaultPositiveInt(
    process.env.NEXT_PUBLIC_INTRO_VIDEO_MAX_SECONDS,
    30,
  ),
} as const;
export type PublicEnv = typeof publicEnv;
