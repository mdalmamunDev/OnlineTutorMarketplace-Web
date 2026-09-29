import type { ProviderProfile } from "../types";

/** A provider directory's `?q=` search state. */
export interface ProviderSearch {
  query?: string;
}

/** Reads a query value from a `string | string[]` URL parameter. */
export function readDirectoryQuery(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();

  return trimmed ? trimmed : undefined;
}

function searchableText(provider: ProviderProfile): string {
  return [
    provider.name,
    provider.city,
    provider.country,
    provider.address,
    provider.badge,
    ...provider.offerings.items,
  ]
    .join(" ")
    .toLowerCase();
}

/** True when every free-text token starts a word in the provider's searchable text. */
export function matchesProvider(provider: ProviderProfile, search: ProviderSearch): boolean {
  const tokens = search.query?.toLowerCase().split(/\s+/).filter(Boolean) ?? [];

  if (tokens.length === 0) {
    return true;
  }

  const text = searchableText(provider);

  return tokens.every((token) => {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    return new RegExp(`\\b${escaped}`, "i").test(text);
  });
}

/** Providers to render for the current URL, in data order. */
export function searchProviders(
  providers: readonly ProviderProfile[],
  search: ProviderSearch,
): ProviderProfile[] {
  return providers.filter((provider) => matchesProvider(provider, search));
}
