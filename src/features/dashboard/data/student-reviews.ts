export interface PendingStudentReview {
  id: string;
  /** Tutor the review is for. */
  tutor: string;
  /** Course the completed session covered. */
  course: string;
  /** Supporting line explaining what happened in the session. */
  sessionNote: string;
}

export interface GivenStudentReview {
  id: string;
  tutor: string;
  /** Star rating out of five. */
  rating: number;
  quote: string;
  /** Optional phrase inside the quote that should stand out. */
  highlight?: string;
}

export const PENDING_STUDENT_REVIEWS: readonly PendingStudentReview[] = [
  {
    id: "david-chen-sat-reading-writing",
    tutor: "David Chen",
    course: "SAT Reading & Writing",
    sessionNote: "Session completed Aug 12 — leave a review",
  },
];

export const GIVEN_STUDENT_REVIEWS: readonly GivenStudentReview[] = [
  {
    id: "sarah-williams-sat-math",
    tutor: "Sarah Williams",
    rating: 5,
    quote: "Amazing tutor — my SAT Math score went up 150 points. Highly recommend!",
    highlight: "up 150 points",
  },
  {
    id: "priya-sharma-calculus",
    tutor: "Priya Sharma",
    rating: 5,
    quote: "Very patient and explains calculus concepts clearly.",
  },
];
