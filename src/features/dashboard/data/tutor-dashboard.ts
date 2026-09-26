export type TutorBookingRequestTone = "recurring" | "one-time";

export interface TutorBookingRequest {
  id: string;
  student: string;
  subject: string;
  schedule: string;
  cadence: string;
  tone: TutorBookingRequestTone;
  avatar: string;
  avatarAlt: string;
}

export interface TutorDashboardStat {
  id: string;
  label: string;
  value: string;
}

export const TUTOR_DASHBOARD_STATS: readonly TutorDashboardStat[] = [
  { id: "earnings", label: "This Month's Earnings", value: "$1,250" },
  { id: "bookings", label: "Bookings", value: "32" },
  { id: "rating", label: "Rating", value: "4.9" },
  { id: "students", label: "Active Students", value: "18" },
];

export const TUTOR_NEXT_CLASS = {
  eyebrow: "Next Class",
  title: "SAT Math Prep with John D.",
  detail: "Today · 5:00 PM – 6:00 PM · Online",
  action: "Start Class",
} as const;

export const TUTOR_BOOKING_REQUESTS: readonly TutorBookingRequest[] = [
  {
    id: "amara-calculus",
    student: "Amara O.",
    subject: "Calculus Fundamentals",
    schedule: "Tue, Thu, 4:00 PM",
    cadence: "Recurring",
    tone: "recurring",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Amara O.",
  },
  {
    id: "david-sat-math",
    student: "David K.",
    subject: "SAT Math Preparation",
    schedule: "Aug 20, 6:00 PM",
    cadence: "One-time",
    tone: "one-time",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "David K.",
  },
];
