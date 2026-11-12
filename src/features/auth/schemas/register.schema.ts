import { SIGNUP_RULES } from "@/lib/constants";
import { calculateAge, isValidIsoDate } from "@/lib/utils";
import type { RegisterFormErrors, RegisterFormValues, UserRole } from "../types";

/** Fields the user fills in (everything except the optional role). */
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

/**
 * Whether this sign-up collects a parent or guardian.
 *
 * Only when the selection includes `student` - a tutor-only or organisation
 * sign-up has no guardian on the account. The form validators read this, so
 * the rule lives in exactly one place.
 */
export function requiresParentDetails(roles: readonly UserRole[]): boolean {
  return roles.includes("student");
}

/**
 * A parent/guardian name, using the same rules as the signer's own name.
 *
 * Returns `undefined` immediately for non-student roles so those fields stay
 * optional everywhere else in the form.
 */
function validateParentName(
  raw: string,
  label: string,
  values: RegisterFormValues,
): string | undefined {
  if (!requiresParentDetails(values.roles)) {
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
    const value = values.dateOfBirth;

    if (value.length === 0) {
      return "Please enter your date of birth.";
    }

    if (!isValidIsoDate(value)) {
      return "Enter a valid date.";
    }

    const age = calculateAge(value);

    if (age === null || age < 0) {
      return "Date of birth cannot be in the future.";
    }

    if (age < SIGNUP_RULES.minAge) {
      return `You must be at least ${SIGNUP_RULES.minAge} years old to create an account.`;
    }

    if (age > SIGNUP_RULES.maxAge) {
      return "Enter a valid date of birth.";
    }

    return undefined;
  },

  parentFirstName(values) {
    return validateParentName(values.parentFirstName, "parent or guardian's first name", values);
  },

  parentLastName(values) {
    return validateParentName(values.parentLastName, "parent or guardian's last name", values);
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
    // Required for everyone, matching the approved mockup. When the backend
    // exposes an age threshold, gate this on `calculateAge(values.dateOfBirth)`.
    return values.guardianConsent
      ? undefined
      : "Please confirm you have permission from a parent or legal guardian.";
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
