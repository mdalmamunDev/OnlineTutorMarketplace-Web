/**
 * Cross-feature constants. Values used by a single feature belong inside that
 * feature's own `constants.ts`.
 */

/** Product rules for account creation. Aligned with Backend `SETTING_STUDENT_*`. */
export const SIGNUP_RULES = {
  minAge: 5,
  /** Guardian consent + parent name required for students younger than this. */
  adultAge: 18,
  maxAge: 120,
  fullNameMinLength: 2,
  fullNameMaxLength: 100,
  passwordMinLength: 8,
  passwordMaxLength: 72,
} as const;

/** Default timeout for outbound API calls. */
export const API_REQUEST_TIMEOUT_MS = 15_000;
