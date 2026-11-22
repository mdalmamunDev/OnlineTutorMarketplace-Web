/** Mirrors Backend `VerificationStatus` on public tutor rows. */
export type TutorVerificationStatus = "pending" | "verified" | "rejected";

/** Unwrapped subject on public `GET /tutors` rows (Backend `TutorListSubject`). */
export type TutorListSubject = {
  id: number;
  code: string;
  name: string;
};

/**
 * Public list item from Backend `GET /tutors` (Backend `TutorListItem`).
 * `ratingAvg` arrives as a decimal string from JSON.
 */
export type TutorListItem = {
  /** Tutor account id — used by `/tutors/[id]`. */
  userId: number;
  name: string;
  profileImage: string;
  ratingAvg: string | number;
  reviewCount: number;
  verificationStatus: TutorVerificationStatus;
  about: string | null;
  /** Backend tutor mode: `online` | `in-person` | `both`. */
  mode: string;
  /** Lowest hourly rate; decimal string from JSON, or null. */
  fromPricePerHour: string | number | null;
  subjects: TutorListSubject[];
};

/** Public subject facet from Backend `GET /tutors/subjects`. */
export type TutorSubjectFacet = {
  id: number;
  name: string;
  tutorCount: number;
};

/** One bookable lesson, as listed under "Services" on a tutor profile. */
export interface TutorService {
  /** Backend service id when present (stable list key). */
  id?: number;
  title: string;
  summary: string;
  /** Where the lesson happens, shown after the summary - e.g. "Online". */
  mode: string;
  /** Session length from Backend `durationHours`. */
  durationHours: number;
  /** Hourly price in whole US dollars. */
  pricePerHour: number;
}

/** A written review on a tutor profile. */
export interface TutorReview {
  author: string;
  /** Whole stars from 1 to 5. */
  rating: number;
  body: string;
}

/** One tile in the "Availability" strip that closes the booking card. */
export interface AvailabilityDay {
  /** Single-letter label shown inside the tile. */
  short: string;
  /** Full day name, used by screen readers and the hover tooltip. */
  name: string;
  available: boolean;
  /** Slot hours for the day, e.g. "09:00–17:00" (empty when unavailable). */
  hours: string;
}

/** A public tutor profile, rendered by `/tutors/[id]`. */
export interface Tutor {
  /** Tutor account id (`userId`). */
  userId: number;
  name: string;
  /** Absolute or local portrait URL. */
  profileImage: string;
  /** Absolute intro video URL when the tutor uploaded one. */
  introVideo: string | null;
  /** Headline subjects, set beside the rating - e.g. "Mathematics, SAT". */
  subjects: string;
  /** Headline exams shown as pills under "Exams" - e.g. "A Level, GCSE". */
  exams: string;
  /** Average rating out of 5, one decimal. */
  rating: number;
  reviewCount: number;
  /** Drives the "Verified Tutor" chip. */
  verified: boolean;
  /** Delivery modes joined for display - e.g. "Online + In-person". */
  modes: string;
  /** Experience chip copy - e.g. "10+ yrs experience". */
  experience: string;
  /** Free-text introduction under "About Me". */
  about: string;
  /** Lowest hourly rate, shown as "From $28/hour" in the booking card. */
  fromPricePerHour: number;
  /** Typical reply window - e.g. "2 hours". */
  responseTime: string;
  availability: readonly AvailabilityDay[];
  services: readonly TutorService[];
  reviews: readonly TutorReview[];
}
