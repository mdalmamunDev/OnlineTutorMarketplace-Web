/**
 * Public surface of the tutors feature.
 *
 * Route files import from `@/features/tutors` only - never from the internal
 * folders - so the structure inside this feature stays free to change.
 */
export { TutorAboutCard } from "./components/tutor-about-card";
export { TutorBookingCard } from "./components/tutor-booking-card";
export { TutorFiltersSidebar } from "./components/tutor-filters-sidebar";
export { TutorResultCard } from "./components/tutor-result-card";
export { TutorReviewList } from "./components/tutor-review-list";
export { TutorServiceList } from "./components/tutor-service-list";
export { TutorSubjectFilter } from "./components/tutor-subject-filter";
export { TutorSummaryCard } from "./components/tutor-summary-card";
export { getTutor, getTutorSlugs, TUTORS } from "./data/tutors";
export {
  clearTutorListFilters,
  hasTutorListFilters,
  parseTutorListFilters,
  tutorListFiltersToRecord,
} from "./lib/filters";
export { formatHourlyRate } from "./lib/price";
export { readSearchParam, searchTutors, subjectFacets } from "./lib/search";
export {
  clearTutorClientCaches,
  fetchTutorById,
  fetchTutors,
  fetchTutorSubjects,
  parseTutorSortBy,
  TUTOR_SORT_OPTIONS,
} from "./services/tutors.service";
export type { SubjectFacet, TutorSearch } from "./lib/search";
export type { TutorListFilters } from "./lib/filters";
export type {
  FetchTutorsQuery,
  TutorListPage,
  TutorSortBy,
  TutorSubjectsPage,
} from "./services/tutors.service";
export type {
  AvailabilityDay,
  Tutor,
  TutorListItem,
  TutorListSubject,
  TutorReview,
  TutorService,
  TutorSubjectFacet,
  TutorVerificationStatus,
} from "./types";
