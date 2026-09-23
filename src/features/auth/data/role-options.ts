import type { UserRole } from "../types";

export interface RoleOption {
  id: UserRole;
  /** Glyph shown in the tinted tile, matching the product mockup. */
  glyph: string;
  title: string;
  description: string;
  /** Copy shown on the sign-up form once this role is selected. */
  signupHint: string;
}

/**
 * The three roles offered on `/register/choose-role`.
 * Copy is taken verbatim from the approved mockup.
 */
export const ROLE_OPTIONS: readonly RoleOption[] = [
  {
    id: "student",
    glyph: "🎓",
    title: "I'm a Student",
    description: "Search subjects and exams, message tutors, and book sessions.",
    signupHint: "After signing up you can search tutors and book sessions.",
  },
  {
    id: "tutor",
    glyph: "📚",
    title: "I'm a Tutor",
    description: "Create a profile, list your services, and get booked by students.",
    signupHint: "After signing up you will build your tutor profile and list your services.",
  },
  {
    id: "school",
    glyph: "🏫",
    title: "I'm a School / Test Center",
    description: "Promote admissions, list programs, and offer tutoring services.",
    signupHint: "After signing up you will add your organisation details and programs.",
  },
];

/** Looks up a role's copy. Every `UserRole` is guaranteed to be present. */
export function getRoleOption(role: UserRole): RoleOption {
  const option = ROLE_OPTIONS.find((entry) => entry.id === role);

  if (!option) {
    throw new Error(`No role option registered for "${role}".`);
  }

  return option;
}
