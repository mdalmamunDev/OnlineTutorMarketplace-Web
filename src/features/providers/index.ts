/**
 * Public surface of the providers feature - the organizations a learner can
 * browse, whether they are a school or a test center.
 *
 * Route files import from `@/features/providers` only - never from the internal
 * folders - so the structure inside this feature stays free to change.
 */
export { ProviderDetails } from "./components/provider-details";
export { ProviderResultCard } from "./components/provider-result-card";
export { getProvider, getProviders, getProviderSlugs, PROVIDERS } from "./data/providers";
export { matchesProvider, readDirectoryQuery, searchProviders } from "./lib/search";
export type { ProviderSearch } from "./lib/search";
export type {
  ProviderFact,
  ProviderHours,
  ProviderKind,
  ProviderOfferings,
  ProviderProfile,
  ProviderReview,
} from "./types";
