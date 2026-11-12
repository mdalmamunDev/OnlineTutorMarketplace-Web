/** Shared tutor onboarding / me-profile types (safe for store imports). */

export interface CatalogOption {
  id: number;
  name: string;
  code?: string;
}

export interface TutorServiceSnapshot {
  id: number;
  title: string;
  description?: string | null;
  mode: string;
  durationHours: number;
  pricePerHour: string | number;
}

export interface TutorAvailabilitySnapshot {
  weekday: string;
  startTime: string;
  endTime: string;
}

/** `GET /tutors/me/profile` payload used to rehydrate onboarding forms. */
export interface MyTutorProfileResponse {
  user: {
    id: number;
    name: string;
    profileImage?: string | null;
    emailVerified?: boolean;
  };
  profile: {
    about?: string | null;
    introVideo?: string | null;
    mode?: string | null;
    experience?: string | null;
    introSubmitted?: boolean;
    expertiseSubmitted?: boolean;
    firstServiceCreated?: boolean;
    subjects?: CatalogOption[];
    exams?: CatalogOption[];
    services?: TutorServiceSnapshot[];
    availability?: TutorAvailabilitySnapshot[];
  } | null;
}
