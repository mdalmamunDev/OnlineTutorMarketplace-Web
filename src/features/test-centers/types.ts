/** One testing day shown in a center's "Available Exams" strip. */
export interface TestCenterHours {
  day: string;
  hours: string;
}

/** One review shown on a test center's details page. */
export interface TestCenterReview {
  author: string;
  rating: number;
  body: string;
}

/** A test center as shown in the directory and on `/test-centers/[slug]`. */
export interface TestCenter {
  slug: string;
  name: string;
  city: string;
  country: string;
  verified: boolean;
  /** Extra directory chip, e.g. "School + Test Center". */
  affiliation?: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  supportedExams: readonly string[];
  /** Seven testing days, Monday first. */
  hours: readonly TestCenterHours[];
  facilities: readonly string[];
  mapImage: string;
  reviewCount: number;
  reviews: readonly TestCenterReview[];
  /** Landing image above the details page. */
  heroImage: string;
  crestImage: string;
  /** A search-engine-friendly outbound map query. */
  mapQuery: string;
}
