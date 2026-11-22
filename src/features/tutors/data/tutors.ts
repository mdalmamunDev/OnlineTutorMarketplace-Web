import type { AvailabilityDay, Tutor } from "../types";

/**
 * Static tutor profiles (dev/fallback fixtures).
 *
 * Live details use `GET /tutors/:userId` via `fetchTutorById`. This module
 * remains for local UI checks against the `Tutor` shape.
 */
const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

type DayName = (typeof DAY_NAMES)[number];

/** Builds the seven-tile availability strip, in the order the mockup draws it. */
function availability(availableDays: readonly DayName[]): AvailabilityDay[] {
  return DAY_NAMES.map((name) => {
    const open = availableDays.includes(name);
    return {
      short: name.charAt(0),
      name,
      available: open,
      hours: open ? "09:00–17:00" : "",
    };
  });
}

export const TUTORS: readonly Tutor[] = [
  {
    userId: 1,
    name: "Sarah Williams",
    profileImage: "/images/home/avatar-tutor.jpg",
    introVideo: null,
    subjects: "Mathematics, SAT",
    exams: "SAT",
    rating: 4.9,
    reviewCount: 127,
    verified: true,
    modes: "Online + In-person",
    experience: "10+ yrs experience",
    about:
      "I've spent the last 10 years helping students build confidence and skill in math and SAT prep. My approach blends structured practice with real test strategy, so students walk in on test day knowing exactly what to expect. I've helped over 300 students raise their SAT Math score by an average of 150 points.",
    fromPricePerHour: 28,
    responseTime: "2 hours",
    availability: availability(["Monday", "Tuesday", "Wednesday", "Friday"]),
    services: [
      {
        title: "SAT Math Preparation",
        summary: "1-on-1 focused prep covering all SAT Math topics with weekly practice tests.",
        mode: "Online",
        durationHours: 1,
        pricePerHour: 30,
      },
      {
        title: "Calculus Fundamentals",
        summary: "Build a strong foundation in limits, derivatives, and integrals.",
        mode: "Online + In-person",
        durationHours: 1,
        pricePerHour: 28,
      },
    ],
    reviews: [
      {
        author: "Amara O.",
        rating: 5,
        body: "Sarah helped my son go from a 1050 to a 1280 on the SAT. Patient, clear, and always prepared.",
      },
      {
        author: "James T.",
        rating: 5,
        body: "Best math tutor we've worked with. Explains concepts in a way that actually makes sense.",
      },
    ],
  },
  {
    userId: 2,
    /* Both extra profiles reuse the two portraits shipped in `public/` - the
       real app will serve each tutor their own upload. */
    name: "David Okafor",
    profileImage: "/images/home/avatar-student.jpg",
    introVideo: null,
    subjects: "Physics, Chemistry",
    exams: "A Level, GCSE",
    rating: 4.8,
    reviewCount: 86,
    verified: true,
    modes: "Online",
    experience: "7+ yrs experience",
    about:
      "I teach physics and chemistry by starting from the intuition and only then reaching for the equations. Every session ends with a short exam-style question, so progress is visible week by week.",
    fromPricePerHour: 24,
    responseTime: "3 hours",
    availability: availability(["Monday", "Thursday", "Saturday", "Sunday"]),
    services: [
      {
        title: "Physics Crash Course",
        summary: "Mechanics, electricity, and waves revisited against past-paper questions.",
        mode: "Online",
        durationHours: 1,
        pricePerHour: 24,
      },
      {
        title: "Chemistry Fundamentals",
        summary: "Moles, stoichiometry, and organic basics with weekly problem sets.",
        mode: "Online",
        durationHours: 1,
        pricePerHour: 26,
      },
    ],
    reviews: [
      {
        author: "Priya N.",
        rating: 5,
        body: "David made electricity finally click for me. He is patient and always answers follow-up questions after the lesson.",
      },
      {
        author: "Michael B.",
        rating: 4,
        body: "Very strong on past papers. I raised my chemistry grade by one band in a term.",
      },
    ],
  },
  {
    userId: 3,
    name: "Lin Chen",
    profileImage: "/images/home/avatar-student.jpg",
    introVideo: null,
    subjects: "IELTS, English",
    exams: "IELTS",
    rating: 5,
    reviewCount: 64,
    verified: true,
    modes: "Online + In-person",
    experience: "12+ yrs experience",
    about:
      "I coach students through IELTS and academic English with a focus on the speaking and writing bands. Lessons are conversational, and every learner leaves with a written correction sheet.",
    fromPricePerHour: 32,
    responseTime: "1 hour",
    availability: availability(["Tuesday", "Wednesday", "Friday", "Saturday"]),
    services: [
      {
        title: "IELTS Speaking and Writing",
        summary: "Band-focused practice with recorded feedback and model answers.",
        mode: "Online",
        durationHours: 1,
        pricePerHour: 32,
      },
      {
        title: "Academic English",
        summary: "Essay structure, referencing, and vocabulary for university study.",
        mode: "Online + In-person",
        durationHours: 1,
        pricePerHour: 34,
      },
    ],
    reviews: [
      {
        author: "Fatima A.",
        rating: 5,
        body: "Lin's correction sheets were the reason my writing band went from 6.5 to 7.5.",
      },
      {
        author: "Daniel K.",
        rating: 5,
        body: "Clear, kind, and extremely well prepared for every lesson. Highly recommend.",
      },
    ],
  },
];

/** Looks a fixture profile up by tutor user id. Returns `undefined` so callers can 404. */
export function getTutor(tutorUserId: string | number): Tutor | undefined {
  const id = Number(tutorUserId);
  if (!Number.isInteger(id) || id <= 0) return undefined;
  return TUTORS.find((tutor) => tutor.userId === id);
}

/** Fixture user ids (legacy helper name kept for any existing imports). */
export function getTutorSlugs(): string[] {
  return TUTORS.map((tutor) => String(tutor.userId));
}
