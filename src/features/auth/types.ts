/**
 * Domain types for the auth feature.
 * Only this feature imports them; shared types live in `@/types`.
 */

/** Atomic roles an account can hold. Combinations are validated separately. */
export const USER_ROLES = ["student", "tutor", "school", "center"] as const;

export type UserRole = (typeof USER_ROLES)[number];

/** Shape of the sign-up form. */
export interface RegisterFormValues {
  fullName: string;
  /** ISO `YYYY-MM-DD`, as produced by `<input type="date">`. */
  dateOfBirth: string;
  email: string;
  password: string;
  guardianConsent: boolean;
  /**
   * Parent or guardian's first name.
   * Only collected when the selection includes `student`; left blank otherwise.
   */
  parentFirstName: string;
  /** Parent or guardian's last name. Same student-only rule as the first name. */
  parentLastName: string;
  /** Optional at this stage: chosen on `/register/choose-role`. */
  roles: UserRole[];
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
  /** Empty unless the selection includes `student`. */
  parentFirstName: string;
  /** Empty unless the selection includes `student`. */
  parentLastName: string;
  roles: UserRole[];
}

/** Successful sign-up response (email still unverified — no tokens yet). */
export interface RegisteredAccount {
  accountId: string;
  email: string;
  roles: UserRole[];
  name: string;
  emailVerified: boolean;
}

/** Shape of the email-verification form. */
export interface VerifyEmailFormValues {
  email: string;
  code: string;
}

export type VerifyEmailFormErrors = Partial<Record<keyof VerifyEmailFormValues, string>>;

/** Payload for `POST /auth/verify-email`. */
export interface VerifyEmailInput {
  email: string;
  code: string;
}

/** Payload for `POST /auth/resend-otp`. */
export interface ResendOtpInput {
  email: string;
  purpose: "email_verify" | "password_reset" | "login";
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

/** JWT pair returned by sign-in / refresh / verify-email. */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Onboarding flags from Backend `TutorProfile` (`GET /user/profile`). */
export interface TutorOnboardingFlags {
  introSubmitted: boolean;
  expertiseSubmitted: boolean;
  firstServiceCreated: boolean;
}

/** Onboarding flags from Backend `Organization` (`GET /user/profile`). */
export interface OrganizationOnboardingFlags {
  detailsSubmitted: boolean;
  programSubmitted: boolean;
}

/**
 * Tutor / provider review state from the auth profile.
 * After profile steps finish, `pending` keeps the user on the verification screen.
 */
export type VerificationStatus = "pending" | "approved" | "rejected" | string;

/**
 * Public user fields the auth API returns (password stripped server-side).
 * Kept structurally identical to `AuthUserState` in the Redux auth slice.
 */
export interface AuthUser {
  id: number;
  name: string;
  email: string;
  roles: string[];
  emailVerified: boolean;
  status: string;
  verificationStatus?: VerificationStatus | null;
  profileImage?: string | null;
  tutorProfile?: TutorOnboardingFlags | null;
  organization?: OrganizationOnboardingFlags | null;
}

/** Successful log-in (or refresh) session the UI works with. */
export interface LoggedInAccount extends AuthTokens {
  accountId: string;
  email: string;
  name: string;
  roles: string[];
  /** Relative upload path from the API (e.g. `def/user.png`). */
  profileImage?: string | null;
  emailVerified: boolean;
  verificationStatus?: VerificationStatus | null;
  tutorProfile?: TutorOnboardingFlags | null;
  organization?: OrganizationOnboardingFlags | null;
}
