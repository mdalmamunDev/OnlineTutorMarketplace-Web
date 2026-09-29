/**
 * The two organization kinds that share a profile page.
 *
 * A test center is a school that also sits exams - the product has no separate
 * role for either - so both are modelled as one `ProviderProfile` and the
 * `kind` only selects the directory and the labels around it.
 */
export type ProviderKind = "school" | "test-center";

/** One day in a provider's schedule, e.g. a testing day or an opening day. */
export interface ProviderHours {
  day: string;
  hours: string;
}

/** One review shown on a provider's details page. */
export interface ProviderReview {
  author: string;
  rating: number;
  body: string;
}

/** A `[label, value]` pair in the profile's "At a glance" list. */
export type ProviderFact = readonly [label: string, value: string];

/** What a provider offers: programmes for a school, exams for a test center. */
export interface ProviderOfferings {
  /** Card heading, e.g. "Programmes and Pathways" or "Available Exams". */
  title: string;
  items: readonly string[];
}

/** An organization as shown in a directory and on its details page. */
export interface ProviderProfile {
  slug: string;
  kind: ProviderKind;
  name: string;
  city: string;
  country: string;
  verified: boolean;
  /** Directory chip, e.g. "School + Test Center". */
  badge: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  rating: number;
  /** Total on the profile, which is larger than the list of shown reviews. */
  reviewCount: number;
  offerings: ProviderOfferings;
  facilities: readonly string[];
  facts: readonly ProviderFact[];
  /** Seven days, Monday first. */
  hours: readonly ProviderHours[];
  mapImage: string;
  /** A search-engine-friendly outbound map query. */
  mapQuery: string;
  /**
   * Wide photo above the profile. Providers without photography leave it out
   * and the banner falls back to `tone`.
   */
  heroImage?: string;
  crestImage: string;
  /** Gradient for the banner fallback, as `from-* via-* to-*` utilities. */
  tone: string;
  reviews: readonly ProviderReview[];
}
