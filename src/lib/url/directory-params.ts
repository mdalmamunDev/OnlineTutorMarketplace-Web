type SearchParamsLike = { get(name: string): string | null };

/** Reads a positive integer query param, or `undefined` when missing/invalid. */
export function parsePositiveIntParam(
  params: SearchParamsLike,
  key: string,
): number | undefined {
  const raw = params.get(key)?.trim();
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

/**
 * Updates `sortBy` in the URL and resets to page 1.
 * Omits the param when `nextSortBy` equals `defaultSortBy`.
 */
export function pushSortParam(
  router: { push(href: string): void },
  pathname: string,
  searchParams: { toString(): string },
  nextSortBy: string,
  defaultSortBy = "rating",
): void {
  const params = new URLSearchParams(searchParams.toString());
  if (nextSortBy === defaultSortBy) params.delete("sortBy");
  else params.set("sortBy", nextSortBy);
  params.delete("page");
  const qs = params.toString();
  router.push(qs ? `${pathname}?${qs}` : pathname);
}
