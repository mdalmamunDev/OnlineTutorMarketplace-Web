import type { UserRole } from "../types";

export type RoleOptionGroup = "individual" | "organization";

export interface RoleOption {
  /** Stable key for React lists and lookups. */
  id: string;
  /** Roles attached to the new account for this path. */
  roles: readonly UserRole[];
  group: RoleOptionGroup;
  /** Glyph shown in the tinted tile. */
  glyph: string;
  title: string;
  description: string;
  /** Copy shown on the sign-up form once this path is selected. */
  signupHint: string;
  signUpAsText: string;
}

export const ROLE_OPTION_GROUPS: readonly {
  id: RoleOptionGroup;
  label: string;
  hint: string;
}[] = [
  {
    id: "individual",
    label: "For individuals",
    hint: "Learn, teach, or both with one account.",
  },
  {
    id: "organization",
    label: "For organizations",
    hint: "List as a school, a test center, or both.",
  },
];

/**
 * Valid signup paths on `/register/choose-role`.
 *
 * Individual roles (student / tutor) and organization roles (school / center)
 * do not mix. Within each group, single roles and the "both" combo are allowed.
 */
export const ROLE_OPTIONS: readonly RoleOption[] = [
  {
    id: "student",
    roles: ["student"],
    group: "individual",
    glyph: "🎓",
    title: "I'm a Student",
    description: "Search for tutors, message them, and book sessions.",
    signupHint: "After signing up you can search tutors and book sessions.",
    signUpAsText: "Sign up as a Student.",
  },
  {
    id: "tutor",
    roles: ["tutor"],
    group: "individual",
    glyph: "📚",
    title: "I'm a Tutor",
    description: "List subjects and lessons, receive messages, and take bookings.",
    signupHint: "After signing up you will build your tutor profile and list your services.",
    signUpAsText: "Sign up as a Tutor.",
  },
  {
    id: "student-tutor",
    roles: ["student", "tutor"],
    group: "individual",
    glyph: "🎓",
    title: "I'm a Student & Tutor",
    description: "Book sessions as a student and offer your own lessons as a tutor.",
    signupHint: "After signing up you can book sessions and build a tutor profile.",
    signUpAsText: "Sign up as a Student & Tutor.",
  },
  {
    id: "school",
    roles: ["school"],
    group: "organization",
    glyph: "🏫",
    title: "I'm a School",
    description: "Publish programs, recruit students, and manage admissions.",
    signupHint: "After signing up you will add your school details and programs.",
    signUpAsText: "Sign up as a School.",
  },
  {
    id: "center",
    roles: ["center"],
    group: "organization",
    glyph: "📝",
    title: "I'm a Test Center",
    description: "List exams, share facilities, and take testing bookings.",
    signupHint: "After signing up you will add your test center details and exams.",
    signUpAsText: "Sign up as a Test Center.",
  },
  {
    id: "school-center",
    roles: ["school", "center"],
    group: "organization",
    glyph: "🏫",
    title: "I'm a School & Test Center",
    description: "Offer both academic programs and certified exams from one profile.",
    signupHint: "After signing up you will add organization details, programs, and exams.",
    signUpAsText: "Sign up as a School & Test Center.",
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
