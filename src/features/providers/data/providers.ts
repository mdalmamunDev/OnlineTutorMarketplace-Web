import type { ProviderKind, ProviderProfile } from "../types";
import { SCHOOLS } from "./schools";
import { TEST_CENTERS } from "./test-centers";

/**
 * Every organization a learner can browse, in one list.
 *
 * Schools and test centers are the same kind of record - the product has no
 * separate role for either - so they share one `ProviderProfile` shape and one
 * details page. `kind` is what tells the two directories apart.
 */
export const PROVIDERS: readonly ProviderProfile[] = [...SCHOOLS, ...TEST_CENTERS];

/** Looks a provider up by slug. Returns `undefined` so callers can 404. */
export function getProvider(slug: string): ProviderProfile | undefined {
  return PROVIDERS.find((provider) => provider.slug === slug);
}

/** One directory's records, in data order. */
export function getProviders(kind: ProviderKind): ProviderProfile[] {
  return PROVIDERS.filter((provider) => provider.kind === kind);
}

/** Slugs `generateStaticParams` should prerender for one directory. */
export function getProviderSlugs(kind: ProviderKind): string[] {
  return getProviders(kind).map((provider) => provider.slug);
}
