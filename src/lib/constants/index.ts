/**
 * Cross-feature constants. Values used by a single feature belong inside that
 * feature's own `constants.ts`.
 */

/** Product rules for account creation. Enforced by `features/auth` validation. */
export const SIGNUP_RULES = {
  minAge: 13,
  maxAge: 120,
  fullNameMinLength: 2,
  fullNameMaxLength: 80,
  passwordMinLength: 8,
  passwordMaxLength: 72,
} as const;

/** Default timeout for outbound API calls. */
export const API_REQUEST_TIMEOUT_MS = 15_000;
