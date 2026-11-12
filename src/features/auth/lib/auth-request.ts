import { apiRequest } from "@/lib/http/api-client";
import type { Result } from "@/types/common";
import { authService } from "../services/auth.service";
import { getAccessToken } from "./session";

interface AuthRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  timeoutMs?: number;
  signal?: AbortSignal;
}

/**
 * Authenticated `apiRequest`: attaches the stored access token and, on `401`,
 * rotates via `/auth/refresh` once before retrying.
 */
export async function authApiRequest<TResponse>(
  path: string,
  options: AuthRequestOptions = {},
): Promise<Result<TResponse>> {
  return apiRequest<TResponse>(path, {
    ...options,
    accessToken: getAccessToken(),
    onUnauthorized: async () => {
      const refreshed = await authService.refreshSession();
      return refreshed.ok ? refreshed.data.accessToken : null;
    },
  });
}
