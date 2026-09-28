/**
 * Admission inquiries behind the test-center dashboard's "Admissions" screen,
 * taken from `docs/design/school-dashboard/admissions.svg`.
 */

/** Inbox tab for the admissions list. */
export type SchoolAdmissionFilter = "new" | "responded" | "all";

export interface SchoolAdmissionInquiry {
  id: string;
  name: string;
  /** Full inquiry message shown under the name. */
  message: string;
  received: string;
  avatar: string;
  avatarAlt: string;
  /** Whether the school has replied yet. */
  status: "new" | "responded";
}

export const SCHOOL_ADMISSION_FILTERS: readonly { id: SchoolAdmissionFilter; label: string }[] = [
  { id: "new", label: "New" },
  { id: "responded", label: "Responded" },
  { id: "all", label: "All" },
];

/**
 * Totals printed on the filter tabs in the mockup. The list below shows the
 * recent inquiries; the counts are the full inbox totals.
 */
export const SCHOOL_ADMISSION_COUNTS: Record<SchoolAdmissionFilter, number> = {
  new: 5,
  responded: 77,
  all: 82,
};

export const SCHOOL_ADMISSION_INQUIRIES: readonly SchoolAdmissionInquiry[] = [
  {
    id: "grace-n",
    name: "Grace N.",
    message: "Interested in Grade 10 admission for Fall. Could you share tuition details and next steps?",
    received: "2h ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Grace N.",
    status: "new",
  },
  {
    id: "tunde-a",
    name: "Tunde A.",
    message: "Asking about IB Diploma tuition fees and payment plans available.",
    received: "5h ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Tunde A.",
    status: "new",
  },
  {
    id: "fatima-y",
    name: "Fatima Y.",
    message: "Wants to schedule a campus tour next week.",
    received: "1d ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Fatima Y.",
    status: "new",
  },
  {
    id: "chinedu-o",
    name: "Chinedu O.",
    message: "Asking whether mid-year transfers are accepted for Grade 8.",
    received: "2d ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Chinedu O.",
    status: "new",
  },
];
