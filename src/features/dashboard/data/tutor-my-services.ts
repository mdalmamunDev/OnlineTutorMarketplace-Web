/**
 * Service listings behind the tutor dashboard's "My Services" screen, taken
 * from `docs/design/tutor-dashboard/my-services.svg`.
 */

/** Publication state of a service, shown as the pill beside its title. */
export type TutorServiceStatus = "active" | "paused";

export interface TutorService {
  id: string;
  /** Subject name shown as the row heading. */
  title: string;
  /** Session length collected by the create form; the row design doesn't show it. */
  duration: string;
  /** Hourly rate in whole dollars, rendered on the row as "$30/hr". */
  pricePerHour: number;
  /** Long-form copy collected by the create form; the row design doesn't show it. */
  description: string;
  /** Bookings gathered so far - newly created services start at zero. */
  bookings: number;
  status: TutorServiceStatus;
}

/** Raw values from the create/edit form, before they become a `TutorService`. */
export interface TutorServiceDraft {
  /** "Subject Name" input. */
  subjectName: string;
  /** "Subject Time" input. */
  subjectTime: string;
  /** "Service Price" input, kept as typed so currency decoration survives. */
  price: string;
  /** "Services Descriptions" textarea. */
  description: string;
}

export const EMPTY_TUTOR_SERVICE_DRAFT: TutorServiceDraft = {
  subjectName: "",
  subjectTime: "",
  price: "",
  description: "",
};

export const TUTOR_SERVICES: readonly TutorService[] = [
  {
    id: "sat-math-preparation",
    title: "SAT Math Preparation",
    duration: "60 min",
    pricePerHour: 30,
    description: "Week-by-week SAT math prep covering algebra, geometry, and data analysis.",
    bookings: 23,
    status: "active",
  },
  {
    id: "calculus-fundamentals",
    title: "Calculus Fundamentals",
    duration: "60 min",
    pricePerHour: 28,
    description: "Limits, derivatives, and integrals explained with worked examples.",
    bookings: 17,
    status: "active",
  },
  {
    id: "ap-physics-review",
    title: "AP Physics Review",
    duration: "90 min",
    pricePerHour: 35,
    description: "Exam-focused review of mechanics and electromagnetism for the AP Physics exam.",
    bookings: 4,
    status: "paused",
  },
];