import { publicEnv } from "@/config/env";
import { API_REQUEST_TIMEOUT_MS } from "@/lib/constants";
import type { ApiError, Result } from "@/types/common";

interface ApiRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Serialised as JSON and sent with `Content-Type: application/json`. */
  body?: unknown;
  /** Extra headers merged over the defaults. */
  headers?: Record<string, string>;
  /** Overrides `API_REQUEST_TIMEOUT_MS`. */
  timeoutMs?: number;
  /** Pass the abort signal of an outer operation (e.g. a cancelled form submit). */
  signal?: AbortSignal;
}

function resolveUrl(path: string): string {
  const base = publicEnv.apiBaseUrl.replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${suffix}`;
}

function isFieldErrorMap(value: unknown): value is Record<string, string> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.values(value).every((entry) => typeof entry === "string");
}

/** Converts any thrown value into the normalised `ApiError` shape. */
export function toApiError(cause: unknown): ApiError {
  if (cause instanceof ApiRequestError) {
    return cause.error;
  }

  if (cause instanceof DOMException && cause.name === "TimeoutError") {
    return {
      status: 0,
      code: "timeout",
      message: "The request timed out. Please check your connection and try again.",
    };
  }

  if (cause instanceof Error) {
    return { status: 0, code: "network_error", message: cause.message };
  }

  return {
    status: 0,
    code: "unknown_error",
    message: "Something went wrong. Please try again.",
  };
}

/** Thrown by `apiRequest` so callers can `instanceof`-check when needed. */
export class ApiRequestError extends Error {
  readonly error: ApiError;

  constructor(error: ApiError) {
    super(error.message);
    this.name = "ApiRequestError";
    this.error = error;
  }
}

async function parseError(response: Response): Promise<ApiError> {
  const fallback: ApiError = {
    status: response.status,
    code: `http_${response.status}`,
    message: "Something went wrong. Please try again.",
  };

  try {
    const payload: unknown = await response.json();

    if (typeof payload !== "object" || payload === null) {
      return fallback;
    }

    const { code, message, fieldErrors } = payload as Record<string, unknown>;

    return {
      status: response.status,
      code: typeof code === "string" ? code : fallback.code,
      message: typeof message === "string" ? message : fallback.message,
      fieldErrors: isFieldErrorMap(fieldErrors) ? fieldErrors : undefined,
    };
  } catch {
    return fallback;
  }
}

/**
 * Thin typed wrapper around `fetch` used by every feature service.
 *
 * Never throws: failures come back as `{ ok: false, error }` so callers can
 * render them without try/catch noise.
 *
 * @example
 * const result = await apiRequest<{ id: string }>("/tutors", {
 *   method: "POST",
 *   body: payload,
 * });
 */
export async function apiRequest<TResponse>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<Result<TResponse>> {
  const { method = "GET", body, headers, timeoutMs = API_REQUEST_TIMEOUT_MS, signal } = options;

  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const combinedSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

  try {
    const response = await fetch(resolveUrl(path), {
      method,
      signal: combinedSignal,
      headers: {
        Accept: "application/json",
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!response.ok) {
      return { ok: false, error: await parseError(response) };
    }

    if (response.status === 204) {
      return { ok: true, data: undefined as TResponse };
    }

    const data = (await response.json()) as TResponse;
    return { ok: true, data };
  } catch (cause) {
    return { ok: false, error: toApiError(cause) };
  }
}
