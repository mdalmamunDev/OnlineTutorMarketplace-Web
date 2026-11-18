import type { Result } from "@/types/common";

/** Default matches Backend Redis TTL (`REDIS_CACHE_TTL_SECONDS` = 300). */
export const CLIENT_GET_CACHE_TTL_MS = 5 * 60 * 1000;

type CacheEntry = {
  promise: Promise<unknown>;
  expiresAt: number;
};

const store = new Map<string, CacheEntry>();

function isFailedResult(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    "ok" in value &&
    (value as Result<unknown>).ok === false
  );
}

/**
 * In-memory GET cache for the Web app (Admin uses RTK Query for the same job).
 * Dedupes in-flight requests and keeps successful results for `ttlMs`.
 */
export function cachedGet<T>(
  key: string,
  loader: () => Promise<T>,
  ttlMs: number = CLIENT_GET_CACHE_TTL_MS,
): Promise<T> {
  const existing = store.get(key);
  if (existing && existing.expiresAt > Date.now()) {
    return existing.promise as Promise<T>;
  }
  store.delete(key);

  const promise = loader().then(
    (value) => {
      if (isFailedResult(value)) {
        store.delete(key);
      }
      return value;
    },
    (error: unknown) => {
      store.delete(key);
      throw error;
    },
  );

  store.set(key, {
    promise,
    expiresAt: Date.now() + ttlMs,
  });

  return promise;
}

/** Clears all client GET caches, or only keys with the given prefix. */
export function clearClientGetCache(prefix?: string): void {
  if (!prefix) {
    store.clear();
    return;
  }

  for (const key of store.keys()) {
    if (key.startsWith(prefix)) {
      store.delete(key);
    }
  }
}
