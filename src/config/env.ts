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
const DEFAULT_API_BASE_URL = "/api";

function withDefault(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallback;
}

export const publicEnv = {
  /** Absolute origin the app is served from (port 3004 in development). */
  appUrl: withDefault(process.env.NEXT_PUBLIC_APP_URL, DEFAULT_APP_URL),
  /** Base URL for backend calls. `/api` means same-origin route handlers. */
  apiBaseUrl: withDefault(process.env.NEXT_PUBLIC_API_BASE_URL, DEFAULT_API_BASE_URL),
  /** While `true`, `features/auth` resolves against an in-memory mock. */
  authMockEnabled: withDefault(process.env.NEXT_PUBLIC_AUTH_MOCK, "true") !== "false",
} as const;

export type PublicEnv = typeof publicEnv;
