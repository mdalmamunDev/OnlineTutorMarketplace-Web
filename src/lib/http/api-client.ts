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
  /** When set, sent as `Authorization: Bearer …`. */
  accessToken?: string | null;
  /**
   * Called once when the server responds `401`. Return a fresh access token to
   * retry the request, or `null` to surface the original failure.
   */
  onUnauthorized?: () => Promise<string | null>;
}

/** Backend success / error envelope (`sendResponse` / `formatError`). */
interface BackendEnvelope {
  code?: unknown;
  message?: unknown;
  data?: unknown;
  pagination?: unknown;
  fieldErrors?: unknown;
  extra?: unknown;
}

/** Pagination block returned alongside list endpoints. */
export interface ApiPagination {
  totalCount: number;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
}

export interface ApiEnvelope<TData> {
  data: TData;
  message?: string;
  pagination?: ApiPagination;
  /** Backend `extra` block (e.g. `{ cached, allTutorCount }`). */
  extra?: Record<string, unknown>;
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

function isBackendEnvelope(value: unknown): value is BackendEnvelope {
  return typeof value === "object" && value !== null && "code" in value;
}

/** Pulls `data` out of `{ code, message, data }` when the API uses that shape. */
function unwrapResponseData<TResponse>(payload: unknown): TResponse {
  if (isBackendEnvelope(payload) && "data" in payload) {
    return payload.data as TResponse;
  }

  return payload as TResponse;
}

function reasonFromExtra(extra: unknown): string | undefined {
  if (typeof extra !== "object" || extra === null) {
    return undefined;
  }

  const reason = (extra as Record<string, unknown>).reason;
  return typeof reason === "string" ? reason : undefined;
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

    const { code, message, fieldErrors, extra } = payload as BackendEnvelope;
    const reason = reasonFromExtra(extra);

    return {
      status: response.status,
      code: reason ?? (typeof code === "string" ? code : fallback.code),
      message: typeof message === "string" ? message : fallback.message,
      fieldErrors: isFieldErrorMap(fieldErrors) ? fieldErrors : undefined,
    };
  } catch {
    return fallback;
  }
}

async function executeRequest(
  path: string,
  options: ApiRequestOptions,
  accessToken: string | null | undefined,
): Promise<Response> {
  const { method = "GET", body, headers, timeoutMs = API_REQUEST_TIMEOUT_MS, signal } = options;

  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const combinedSignal = signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;

  return fetch(resolveUrl(path), {
    method,
    signal: combinedSignal,
    headers: {
      Accept: "application/json",
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

/**
 * Thin typed wrapper around `fetch` used by every feature service.
 *
 * Never throws: failures come back as `{ ok: false, error }` so callers can
 * render them without try/catch noise.
 *
 * Successful bodies that match the backend `{ code, data }` envelope are
 * unwrapped to `data` before being returned.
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
  const { accessToken, onUnauthorized, ...requestOptions } = options;

  try {
    let response = await executeRequest(path, requestOptions, accessToken);

    if (response.status === 401 && onUnauthorized) {
      const nextAccessToken = await onUnauthorized();

      if (nextAccessToken) {
        response = await executeRequest(path, requestOptions, nextAccessToken);
      }
    }

    if (!response.ok) {
      return { ok: false, error: await parseError(response) };
    }

    if (response.status === 204) {
      return { ok: true, data: undefined as TResponse };
    }

    const payload: unknown = await response.json();
    return { ok: true, data: unwrapResponseData<TResponse>(payload) };
  } catch (cause) {
    return { ok: false, error: toApiError(cause) };
  }
}

function normalizePagination(value: unknown): ApiPagination | undefined {
  if (typeof value !== "object" || value === null) {
    return undefined;
  }

  const pagination = value as Record<string, unknown>;
  const totalCount = pagination.totalCount;
  const totalPages = pagination.totalPages;
  const currentPage = pagination.currentPage;
  const itemsPerPage = pagination.itemsPerPage;

  if (
    typeof totalCount !== "number" ||
    typeof totalPages !== "number" ||
    typeof currentPage !== "number" ||
    typeof itemsPerPage !== "number"
  ) {
    return undefined;
  }

  return { totalCount, totalPages, currentPage, itemsPerPage };
}

/**
 * Like `apiRequest`, but keeps the Backend pagination block for list endpoints
 * such as `GET /subjects?q=&page=&limit=`.
 */
export async function apiRequestEnvelope<TData>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<Result<ApiEnvelope<TData>>> {
  const { accessToken, onUnauthorized, ...requestOptions } = options;

  try {
    let response = await executeRequest(path, requestOptions, accessToken);

    if (response.status === 401 && onUnauthorized) {
      const nextAccessToken = await onUnauthorized();

      if (nextAccessToken) {
        response = await executeRequest(path, requestOptions, nextAccessToken);
      }
    }

    if (!response.ok) {
      return { ok: false, error: await parseError(response) };
    }

    if (response.status === 204) {
      return { ok: true, data: { data: undefined as TData } };
    }

    const payload: unknown = await response.json();
    const data = unwrapResponseData<TData>(payload);
    const pagination =
      isBackendEnvelope(payload) && "pagination" in payload
        ? normalizePagination(payload.pagination)
        : undefined;
    const message =
      isBackendEnvelope(payload) && typeof payload.message === "string"
        ? payload.message
        : undefined;
    const extra =
      isBackendEnvelope(payload) &&
      typeof payload.extra === "object" &&
      payload.extra !== null &&
      !Array.isArray(payload.extra)
        ? (payload.extra as Record<string, unknown>)
        : undefined;

    return { ok: true, data: { data, pagination, message, extra } };
  } catch (cause) {
    return { ok: false, error: toApiError(cause) };
  }
}
