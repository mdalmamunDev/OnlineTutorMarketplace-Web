import type { HowItWorksStep } from "../types";

/**
 * The three steps from the mockup, written for students.
 *
 * Em dashes are escaped so this source file stays pure ASCII.
 */
export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    step: "1",
    title: "Search & Discover",
    description:
      "Tell us what you need \u2014 a subject, an exam, or a school \u2014 and browse verified tutors, schools, and test centers.",
  },
  {
    step: "2",
    title: "Message & Book",
    description:
      "Chat with tutors to discuss your goals, then book a session that fits your schedule \u2014 one-time or recurring.",
  },
  {
    step: "3",
    title: "Learn & Grow",
    description:
      "Join your lesson online or in person, track your progress, and leave a review when you are done.",
  },
];

/**
 * The audience the steps above are written for.
 *
 * The mockup only supplies the student copy, so this stays a single fixed
 * value. See the TODO in the section component before making it interactive.
 */
export const HOW_IT_WORKS_AUDIENCE = "Student";