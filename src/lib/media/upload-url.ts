import { publicEnv } from "@/config/env";

const FALLBACK_AVATAR = "/images/fallback.png";

/**
 * Builds an absolute URL for a backend upload path.
 *
 * Stored values are filenames (`abc.png`) or legacy relative paths
 * (`uploads/abc.png`, `def/user.png`). Absolute http(s) URLs are returned
 * unchanged. A missing path falls back to the local placeholder.
 */
export function resolveUploadUrl(
  path: string | null | undefined,
  fallback: string = FALLBACK_AVATAR,
): string {
  const trimmed = path?.trim();
  if (!trimmed) {
    return fallback;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const base = publicEnv.uploadBaseUrl.replace(/\/$/, "");
  const relative = trimmed.replace(/^\/+/, "").replace(/^uploads\//i, "");
  return `${base}/${relative}`;
}
