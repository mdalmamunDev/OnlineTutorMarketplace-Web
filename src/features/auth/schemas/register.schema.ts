import { SIGNUP_RULES } from "@/lib/constants";
import { calculateAge, isValidIsoDate } from "@/lib/utils";
import type { RegisterFormErrors, RegisterFormValues, UserRole } from "../types";

/** Fields the user fills in (everything except the optional roles). */
export const VALIDATABLE_FIELDS = [
  "fullName",
  "dateOfBirth",
  "parentFirstName",
  "parentLastName",
  "email",
  "password",
  "guardianConsent",
] as const;

export type ValidatableField = (typeof VALIDATABLE_FIELDS)[number];

type Validator = (values: RegisterFormValues) => string | undefined;

const IDS = {
  fullName: "register-full-name",
  dateOfBirth: "register-date-of-birth",
  parentFirstName: "register-parent-first-name",
  parentLastName: "register-parent-last-name",
  email: "register-email",
  password: "register-password",
  guardianConsent: "register-guardian-consent",
} as const satisfies Record<ValidatableField, string>;

/** Input ids, shared by the form markup. */
export const REGISTER_FIELD_IDS = IDS;

/** Ids referenced by each field's hint text, if any. */
export const REGISTER_FIELD_HINTS = {
  password: "This password will be used to log in to your account.",
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Letters (any script), marks, spaces, hyphens, apostrophes and periods.
const NAME_PATTERN = /^[\p{L}\p{M}' .-]+$/u;
const HAS_LETTER = /\p{L}/u;
const HAS_DIGIT = /\d/;

/** True when the selection includes the student role. */
export function includesStudentRole(roles: readonly UserRole[]): boolean {
  return roles.includes("student");
}

/** True when the selection is a school and/or test-center organization path. */
export function includesOrganizationRole(roles: readonly UserRole[]): boolean {
  return roles.includes("school") || roles.includes("center");
}

/**
 * Whether this sign-up collects a date of birth.
 * Organization accounts (school / center) do not — only individuals do.
 */
export function requiresDateOfBirth(roles: readonly UserRole[]): boolean {
  return !includesOrganizationRole(roles);
}

/**
 * Whether this sign-up collects guardian consent + parent name.
 *
 * Matches Backend `signUpSchema`: only students under `adultAge`.
 */
export function requiresGuardianDetails(
  roles: readonly UserRole[],
  dateOfBirth: string,
): boolean {
  if (!includesStudentRole(roles)) {
    return false;
  }

  const age = calculateAge(dateOfBirth);
  return age !== null && age < SIGNUP_RULES.adultAge;
}

/**
 * @deprecated Prefer `requiresGuardianDetails(roles, dateOfBirth)`.
 * Kept for any call sites that only know the role set.
 */
export function requiresParentDetails(roles: readonly UserRole[]): boolean {
  return includesStudentRole(roles);
}

/**
 * A parent/guardian name, using the same rules as the signer's own name.
 *
 * Returns `undefined` immediately when guardian details are not required.
 */
function validateParentName(
  raw: string,
  label: string,
  values: RegisterFormValues,
): string | undefined {
  if (!requiresGuardianDetails(values.roles, values.dateOfBirth)) {
    return undefined;
  }

  const value = raw.trim();

  if (value.length === 0) {
    return `Please enter the ${label}.`;
  }

  if (value.length < SIGNUP_RULES.fullNameMinLength) {
    return `Use at least ${SIGNUP_RULES.fullNameMinLength} characters.`;
  }

  if (value.length > SIGNUP_RULES.fullNameMaxLength) {
    return `Use no more than ${SIGNUP_RULES.fullNameMaxLength} characters.`;
  }

  return NAME_PATTERN.test(value)
    ? undefined
    : "Use letters, spaces, hyphens and apostrophes only.";
}

const VALIDATORS: Record<ValidatableField, Validator> = {
  fullName(values) {
    const value = values.fullName.trim();

    if (value.length === 0) {
      return "Please enter your full name.";
    }

    if (value.length < SIGNUP_RULES.fullNameMinLength) {
      return `Use at least ${SIGNUP_RULES.fullNameMinLength} characters.`;
    }

    if (value.length > SIGNUP_RULES.fullNameMaxLength) {
      return `Use no more than ${SIGNUP_RULES.fullNameMaxLength} characters.`;
    }

    return NAME_PATTERN.test(value) ? undefined : "Use letters, spaces, hyphens and apostrophes only.";
  },

  dateOfBirth(values) {
    if (!requiresDateOfBirth(values.roles)) {
      return undefined;
    }

    const value = values.dateOfBirth;
    const student = includesStudentRole(values.roles);

    if (value.length === 0) {
      return student ? "Please enter your date of birth." : undefined;
    }

    if (!isValidIsoDate(value)) {
      return "Enter a valid date.";
    }

    const age = calculateAge(value);

    if (age === null || age < 0) {
      return "Date of birth cannot be in the future.";
    }

    if (student && age < SIGNUP_RULES.minAge) {
      return `You must be at least ${SIGNUP_RULES.minAge} years old to create an account.`;
    }

    if (age > SIGNUP_RULES.maxAge) {
      return "Enter a valid date of birth.";
    }

    return undefined;
  },

  parentFirstName(values) {
    return validateParentName(values.parentFirstName, "parent or guardian's full name", values);
  },

  parentLastName() {
    // The UI collects a single parent full-name field (`parentFirstName`).
    return undefined;
  },

  email(values) {
    const value = values.email.trim();

    if (value.length === 0) {
      return "Please enter your email address.";
    }

    return EMAIL_PATTERN.test(value)
      ? undefined
      : "Enter a valid email address, for example name@example.com.";
  },

  password(values) {
    const { passwordMinLength, passwordMaxLength } = SIGNUP_RULES;
    const value = values.password;

    if (value.length === 0) {
      return "Please choose a password.";
    }

    if (value.length < passwordMinLength) {
      return `Use at least ${passwordMinLength} characters.`;
    }

    if (value.length > passwordMaxLength) {
      return `Use no more than ${passwordMaxLength} characters.`;
    }

    if (!HAS_LETTER.test(value) || !HAS_DIGIT.test(value)) {
      return "Include at least one letter and one number.";
    }

    return undefined;
  },

  guardianConsent(values) {
    if (!requiresGuardianDetails(values.roles, values.dateOfBirth)) {
      return undefined;
    }

    return values.guardianConsent
      ? undefined
      : `Guardian consent is required for students under ${SIGNUP_RULES.adultAge}.`;
  },
};

/** Validates a single field. Used on blur and to clear errors as the user types. */
export function validateRegisterField(
  field: ValidatableField,
  values: RegisterFormValues,
): string | undefined {
  return VALIDATORS[field](values);
}

/** Validates every field. Fields left empty are reported as required. */
export function validateRegisterForm(values: RegisterFormValues): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  for (const field of VALIDATABLE_FIELDS) {
    const message = VALIDATORS[field](values);

    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}

/** True when at least one field failed validation. */
export function hasErrors(errors: Partial<Record<string, string>>): boolean {
  return Object.values(errors).some((message) => Boolean(message));
}
