/**
 * The two organization kinds that share a profile page.
 *
 * Backend uses `school` | `center` (and sometimes `both`); Web directories map
 * those onto one of these two marketplace kinds.
 */
export type ProviderKind = "school" | "test-center";

/** Backend `GET /organizations` `type` query / response. */
export type OrganizationApiType = "school" | "center" | "both";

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

/** Programme / exam row with optional description (details page). */
export interface ProviderProgram {
  label: string;
  description: string;
}

/** Org-run tutoring service shown on school details. */
export interface ProviderTutoringService {
  id?: number;
  title: string;
  enrolledCount: number;
}

/**
 * Public list item from Backend `GET /organizations`
 * (after list enrichment with programTitles / examNames).
 */
export type OrganizationListItem = {
  userId: number;
  description: string | null;
  introVideo: string | null;
  country: string | null;
  city: string | null;
  website: string | null;
  admissionInfo: string | null;
  type: OrganizationApiType | null;
  programTitles?: string[];
  examNames?: string[];
  user: {
    id: number;
    name: string;
    profileImage: string | null;
    phone: string | null;
    address: string | null;
    ratingAvg: string | number;
    reviewCount: number;
    verificationStatus: "pending" | "verified" | "rejected";
    roles: string[];
  };
};

/** An organization as shown in a directory and on its details page. */
export interface ProviderProfile {
  /** Organization account id (`userId`) — used by `/schools/[id]` and `/test-centers/[id]`. */
  userId: number;
  kind: ProviderKind;
  /** Raw Backend type when known (`school` | `center` | `both`). */
  organizationType?: OrganizationApiType | null;
  name: string;
  city: string;
  country: string;
  verified: boolean;
  /** Directory chip, e.g. "School + Test Center". */
  badge: string;
  address: string;
  phone: string;
  /** Not returned by public org API today; kept empty when unknown. */
  email: string;
  website: string;
  description: string;
  /** Absolute intro video URL when present. */
  introVideo: string | null;
  admissionInfo: string;
  rating: number;
  /** Total on the profile, which is larger than the list of shown reviews. */
  reviewCount: number;
  offerings: ProviderOfferings;
  /** Full programme/exam rows for the details page. */
  programs: readonly ProviderProgram[];
  tutoringServices: readonly ProviderTutoringService[];
  facilities: readonly string[];
  facts: readonly ProviderFact[];
  /** Opening / testing days that have hours (closed days omitted). */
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
