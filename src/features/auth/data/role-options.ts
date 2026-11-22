import type { UserRole } from "../types";

export interface RoleOption {
  /** Stable key for React lists and lookups. */
  id: string;
  /** Roles attached to the new account for this path. */
  roles: readonly UserRole[];
  /** Glyph shown in the tinted tile. */
  glyph: string;
  title: string;
  description: string;
  /** Copy shown on the sign-up form once this path is selected. */
  signupHint: string;
  signUpAsText: string;
}

/**
 * Valid signup paths on `/register/choose-role`.
 *
 * Four single-role paths: student, tutor, school, and test center.
 */
export const ROLE_OPTIONS: readonly RoleOption[] = [
  {
    id: "student",
    roles: ["student"],
    glyph: "🎓",
    title: "I'm a Student",
    description: "Search for tutors, message them, and book sessions.",
    signupHint: "After signing up you can search tutors and book sessions.",
    signUpAsText: "Sign up as a Student.",
  },
  {
    id: "tutor",
    roles: ["tutor"],
    glyph: "📚",
    title: "I'm a Tutor",
    description: "List subjects and lessons, receive messages, and take bookings.",
    signupHint: "After signing up you will build your tutor profile and list your services.",
    signUpAsText: "Sign up as a Tutor.",
  },
  {
    id: "school",
    roles: ["school"],
    glyph: "🏫",
    title: "I'm a School",
    description: "Publish programs, recruit students, and manage admissions.",
    signupHint: "After signing up you will add your school details and programs.",
    signUpAsText: "Sign up as a School.",
  },
  {
    id: "center",
    roles: ["center"],
    glyph: "📝",
    title: "I'm a Test Center",
    description: "List exams, share facilities, and take testing bookings.",
    signupHint: "After signing up you will add your test center details and exams.",
    signUpAsText: "Sign up as a Test Center.",
  },
];

/** Finds the signup path that matches a normalized role set. */
export function findRoleOption(roles: readonly UserRole[]): RoleOption | null {
  if (roles.length === 0) {
    return null;
  }

  return (
    ROLE_OPTIONS.find(
      (option) =>
        option.roles.length === roles.length &&
        option.roles.every((role, index) => role === roles[index]),
    ) ?? null
  );
}
