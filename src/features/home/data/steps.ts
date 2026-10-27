import type { HowItWorksStep } from "../types";

/** Audiences the How It Works switcher cycles through. */
export const HOW_IT_WORKS_AUDIENCES = [
  "Student",
  "Tutor",
  "School/Test Center",
] as const;

export type HowItWorksAudience = (typeof HOW_IT_WORKS_AUDIENCES)[number];

/**
 * Three-step copy keyed by audience.
 *
 * Em dashes are escaped so this source file stays pure ASCII.
 */
export const HOW_IT_WORKS_STEPS: Record<
  HowItWorksAudience,
  readonly HowItWorksStep[]
> = {
  Student: [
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
  ],
  Tutor: [
    {
      step: "1",
      title: "Create Your Profile",
      description:
        "Set up your teaching profile with subjects, exams, and experience so students know what you offer.",
    },
    {
      step: "2",
      title: "List Services & Availability",
      description:
        "Create bookable services, set your price, and share your weekly availability.",
    },
    {
      step: "3",
      title: "Teach & Get Paid",
      description:
        "Accept bookings, teach online or in person, and get paid securely after each session.",
    },
  ],
  "School/Test Center": [
    {
      step: "1",
      title: "Register Your Organization",
      description:
        "Tell us if you're a school, test center, or both, then share your programs and exams.",
    },
    {
      step: "2",
      title: "Build Your Profile",
      description:
        "Add admissions info, facilities, and tutoring services so families can learn about you.",
    },
    {
      step: "3",
      title: "Connect With Students",
      description:
        "Respond to inquiries, manage bookings, and grow enrollment through the platform.",
    },
  ],
};
