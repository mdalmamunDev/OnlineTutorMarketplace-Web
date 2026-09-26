/**
 * Student roster behind the tutor dashboard's "Students" screen, taken from
 * `docs/design/tutor-dashboard/students.svg`.
 *
 * Names, services, and schedules line up with the booking requests on the
 * tutor dashboard so the mock data tells one consistent story.
 */

export interface TutorStudent {
  id: string;
  /** Student display name, shown before the em dash. */
  name: string;
  /** Service the student is booked into, shown after the em dash. */
  service: string;
  /** Sessions finished so far - drives the "N sessions completed" line. */
  sessionsCompleted: number;
  /** Human-readable next session ("Today, 5:00 PM"); null shows the empty state. */
  nextSession: string | null;
  avatar: string;
  avatarAlt: string;
}

export const TUTOR_STUDENTS: readonly TutorStudent[] = [
  {
    id: "john-sat-math",
    name: "John D.",
    service: "SAT Math Preparation",
    sessionsCompleted: 12,
    nextSession: "Today, 5:00 PM",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "John D.",
  },
  {
    id: "amara-calculus",
    name: "Amara O.",
    service: "Calculus Fundamentals",
    sessionsCompleted: 3,
    nextSession: "Tue, 4:00 PM",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Amara O.",
  },
  {
    id: "david-sat-math",
    name: "David K.",
    service: "SAT Math Preparation",
    sessionsCompleted: 1,
    nextSession: "Aug 20, 6:00 PM",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "David K.",
  },
  {
    id: "michael-ap-physics",
    name: "Michael T.",
    service: "AP Physics Review",
    sessionsCompleted: 8,
    nextSession: null,
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "Michael T.",
  },
];
