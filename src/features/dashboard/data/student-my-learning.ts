export interface ActiveTutoringCourse {
  id: string;
  title: string;
  tutor: string;
  progress: number;
}

export interface PurchasedCourse {
  id: string;
  title: string;
  lessons: number;
  completedLessons: number;
}

export const ACTIVE_TUTORING_COURSES: readonly ActiveTutoringCourse[] = [
  {
    id: "sat-math-preparation",
    title: "SAT Math Preparation",
    tutor: "Sarah Williams",
    progress: 65,
  },
  {
    id: "calculus-fundamentals",
    title: "Calculus Fundamentals",
    tutor: "Priya Sharma",
    progress: 30,
  },
];

export const PURCHASED_COURSES: readonly PurchasedCourse[] = [
  {
    id: "sat-full-prep",
    title: "SAT Full Prep Course",
    lessons: 12,
    completedLessons: 8,
  },
  {
    id: "ielts-speaking-masterclass",
    title: "IELTS Speaking Masterclass",
    lessons: 6,
    completedLessons: 2,
  },
];
