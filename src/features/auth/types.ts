/**
 * Domain types for the auth feature.
 * Only this feature imports them; shared types live in `@/types`.
 */

/** Roles a user can pick after signing up. */
export const USER_ROLES = ["student", "tutor", "school"] as const;

export type UserRole = (typeof USER_ROLES)[number];

/** Shape of the sign-up form. */
export interface RegisterFormValues {
  fullName: string;
  /** ISO `YYYY-MM-DD`, as produced by `<input type="date">`. */
  dateOfBirth: string;
  email: string;
  password: string;
  guardianConsent: boolean;
  /** Optional at this stage: chosen on `/register/choose-role`. */
  role: UserRole | null;
}
/** Field-keyed validation messages, ready to render next to each input. */
export type RegisterFormErrors = Partial<Record<keyof RegisterFormValues, string>>;

/** Payload sent to the API, after client-side validation. */
export interface RegisterAccountInput {
  fullName: string;
  dateOfBirth: string;
  email: string;
  password: string;
  guardianConsent: boolean;
  role: UserRole | null;
}

/** Successful sign-up response. */
export interface RegisteredAccount {
  accountId: string;
  email: string;
  role: UserRole | null;
}

/** Shape of the log-in form. */
export interface LoginFormValues {
  email: string;
  password: string;
}

/** Field-keyed validation messages, ready to render next to each input. */
export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

/** Payload sent to the API, after client-side validation. */
export interface LoginAccountInput {
  email: string;
  password: string;
}

/** Successful log-in response. */
export interface LoggedInAccount {
  accountId: string;
  email: string;
}
