import { publicEnv } from "@/config/env";
import { API_REQUEST_TIMEOUT_MS } from "@/lib/constants";
import type { Result } from "@/types/common";
import { toApiError, ApiRequestError } from "./api-client";

export interface UploadedFileInfo {
  fileName: string;
  originalName: string;
  /** Filename stored by Backend, e.g. `abc.mp4` (served from /uploads). */
  path: string;
  size: number;
  mimeType: string;
}

interface UploadFileOptions {
  /** Backend path under `/api/v1`, e.g. `/upload/video`. */
  path: string;
  file: File;
  accessToken?: string | null;
  /** Called once on `401`; return a fresh token to retry. */
  onUnauthorized?: () => Promise<string | null>;
  timeoutMs?: number;
}

function resolveUrl(path: string): string {
  const base = publicEnv.apiBaseUrl.replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${suffix}`;
}

async function parseUploadError(response: Response) {
  try {
    const payload: unknown = await response.json();
    if (typeof payload === "object" && payload !== null) {
      const { message, code } = payload as { message?: unknown; code?: unknown };
      return {
        status: response.status,
        code: typeof code === "string" ? code : `http_${response.status}`,
        message:
          typeof message === "string" ? message : "Upload failed. Please try again.",
      };
    }
  } catch {
    // fall through
  }

  return {
    status: response.status,
    code: `http_${response.status}`,
    message: "Upload failed. Please try again.",
  };
}

async function executeUpload(
  path: string,
  file: File,
  accessToken: string | null | undefined,
  timeoutMs: number,
): Promise<Response> {
  const formData = new FormData();
  formData.append("file", file);

  return fetch(resolveUrl(path), {
    method: "POST",
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      Accept: "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: formData,
  });
}

/**
 * Multipart upload helper. Does not set `Content-Type` so the browser can attach
 * the multipart boundary (JSON `apiRequest` cannot be used for file bodies).
 */
export async function uploadFile(
  options: UploadFileOptions,
): Promise<Result<UploadedFileInfo>> {
  const {
    path,
    file,
    accessToken,
    onUnauthorized,
    timeoutMs = Math.max(API_REQUEST_TIMEOUT_MS, 60_000),
  } = options;

  try {
    let response = await executeUpload(path, file, accessToken, timeoutMs);

    if (response.status === 401 && onUnauthorized) {
      const nextToken = await onUnauthorized();
      if (nextToken) {
        response = await executeUpload(path, file, nextToken, timeoutMs);
      }
    }

    if (!response.ok) {
      return { ok: false, error: await parseUploadError(response) };
    }

    const payload: unknown = await response.json();
    const data =
      typeof payload === "object" && payload !== null && "data" in payload
        ? (payload as { data: UploadedFileInfo }).data
        : (payload as UploadedFileInfo);

    if (!data || typeof data.path !== "string") {
      return {
        ok: false,
        error: {
          status: 500,
          code: "invalid_upload_payload",
          message: "Upload succeeded but the response was incomplete.",
        },
      };
    }

    return { ok: true, data };
  } catch (cause) {
    if (cause instanceof ApiRequestError) {
      return { ok: false, error: cause.error };
    }
    return { ok: false, error: toApiError(cause) };
  }
}
