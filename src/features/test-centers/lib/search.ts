import type { TestCenter } from "../types";

/** The test-center directory's `?q=` search state. */
export interface TestCenterSearch {
  query?: string;
}

/** Reads a query value from a `string | string[]` URL parameter. */
export function readTestCenterQuery(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();

  return trimmed ? trimmed : undefined;
}

function searchableText(center: TestCenter): string {
  return [center.name, center.city, center.country, center.address, ...center.supportedExams]
    .join(" ")
    .toLowerCase();
}

/** True when every free-text token starts a word in the center's searchable text. */
export function matchesTestCenter(center: TestCenter, search: TestCenterSearch): boolean {
  const tokens = search.query?.toLowerCase().split(/\s+/).filter(Boolean) ?? [];

  if (tokens.length === 0) {
    return true;
  }

  const text = searchableText(center);

  return tokens.every((token) => {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    return new RegExp(`\\b${escaped}`, "i").test(text);
  });
}

/** Centers to render for the current URL, in data order. */
export function searchTestCenters(
  centers: readonly TestCenter[],
  search: TestCenterSearch,
): TestCenter[] {
  return centers.filter((center) => matchesTestCenter(center, search));
}
