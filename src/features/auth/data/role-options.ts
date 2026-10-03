import type { UserRole } from "../types";

export interface RoleOption {
  id: UserRole;
  /** Glyph shown in the tinted tile, matching the product mockup. */
  glyph: string;
  title: string;
  description: string;
  /** Copy shown on the sign-up form once this role is selected. */
  signupHint: string;
  signUpAsText: string;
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
    description: "Sign up to search for tutors, send messages, and book sessions.",
    signupHint: "After signing up you can search tutors and book sessions.",
    signUpAsText: 'Sign up as a Student.'
  },
  {
    id: "tutor",
    glyph: "📚",
    title: "I'm a Tutor",
    description: "Sign up to sell subject/lesson, receive messages, and get booking.",
    signupHint: "After signing up you will build your tutor profile and list your services.",
    signUpAsText: 'Sign up as a Tutor.'
  },
  {
    id: "school",
    glyph: "🏫",
    title: "I'm a School / Test Center",
    description: "Sign up to get visibility, sell Exams/lesson, recruit students, and get booking.",
    signupHint: "After signing up you will add your organisation details and programs.",
    signUpAsText: 'Sign up as a School/Test Center.'
  },
];
