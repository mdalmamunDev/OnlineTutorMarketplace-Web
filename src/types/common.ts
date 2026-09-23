/**
 * Framework-agnostic types shared across every feature.
 * Feature-specific types live next to the feature (e.g. `features/auth/types.ts`).
 */

/** Normalised error shape returned by `lib/http/api-client.ts`. */
export interface ApiError {
  /** HTTP status, or 0 when the request never reached the server. */
  status: number;
  /** Stable machine-readable code, e.g. `invalid_credentials`. */
  code: string;
  /** Human-readable, safe to render in the UI. */
  message: string;
  /** Per-field validation messages keyed by form field name. */
  fieldErrors?: Record<string, string>;
}

/** Explicit success/failure union used instead of throwing across layers. */
export type Result<TData, TError = ApiError> =
  | { ok: true; data: TData }
  | { ok: false; error: TError };

/** Lifecycle of an async user-triggered operation. */
export type AsyncStatus = "idle" | "pending" | "success" | "error";

export type Nullable<T> = T | null;
