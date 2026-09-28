export interface SchoolDashboardStat {
  id: string;
  label: string;
  value: string;
}

export interface SchoolAdmissionInquiry {
  id: string;
  name: string;
  summary: string;
  received: string;
  avatar: string;
  avatarAlt: string;
}

export interface SchoolTutoringServiceSummary {
  id: string;
  title: string;
  enrolled: number;
}

/**
 * Organization details shown on the school dashboard.
 *
 * Implements `docs/design/school-dashboard/school-dashboard.svg`.
 */
export const SCHOOL_ORGANIZATION = {
  name: "ABC International School",
} as const;

export const SCHOOL_DASHBOARD_STATS: readonly SchoolDashboardStat[] = [
  { id: "views", label: "Profile Views", value: "2,450" },
  { id: "inquiries", label: "Admission Inquiries", value: "82" },
  { id: "services", label: "Tutoring Services", value: "12" },
  { id: "sessions", label: "Upcoming Sessions", value: "18" },
];

export const SCHOOL_ADMISSION_INQUIRIES: readonly SchoolAdmissionInquiry[] = [
  {
    id: "grace-n",
    name: "Grace N.",
    summary: "Interested in Grade 10 admission for Fall",
    received: "2h ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Grace N.",
  },
  {
    id: "tunde-a",
    name: "Tunde A.",
    summary: "Asking about IB Diploma tuition fees",
    received: "5h ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Tunde A.",
  },
  {
    id: "fatima-y",
    name: "Fatima Y.",
    summary: "Wants to schedule a campus tour",
    received: "1d ago",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Fatima Y.",
  },
];

export const SCHOOL_TUTORING_SERVICES: readonly SchoolTutoringServiceSummary[] = [
  {
    id: "sat-ielts-prep",
    title: "SAT & IELTS Group Prep",
    enrolled: 23,
  },
  {
    id: "weekend-math-bootcamp",
    title: "Weekend Math Bootcamp",
    enrolled: 14,
  },
];
