import type { VerifyEmailFormErrors, VerifyEmailFormValues } from "../types";

export const VERIFY_EMAIL_VALIDATABLE_FIELDS = ["email", "code"] as const;

export type VerifyEmailValidatableField = (typeof VERIFY_EMAIL_VALIDATABLE_FIELDS)[number];

export const VERIFY_EMAIL_FIELD_IDS = {
  email: "verify-email-email",
  code: "verify-email-code",
} as const satisfies Record<VerifyEmailValidatableField, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Validator = (values: VerifyEmailFormValues) => string | undefined;

const VALIDATORS: Record<VerifyEmailValidatableField, Validator> = {
  email(values) {
    const value = values.email.trim();

    if (value.length === 0) {
      return "Please enter your email address.";
    }

    return EMAIL_PATTERN.test(value)
      ? undefined
      : "Enter a valid email address, for example name@example.com.";
  },

  code(values) {
    const value = values.code.trim();

    if (value.length === 0) {
      return "Please enter the verification code.";
    }

    if (value.length > 10) {
      return "That code looks too long.";
    }

    return undefined;
  },
};

export function validateVerifyEmailField(
  field: VerifyEmailValidatableField,
  values: VerifyEmailFormValues,
): string | undefined {
  return VALIDATORS[field](values);
}

export function validateVerifyEmailForm(values: VerifyEmailFormValues): VerifyEmailFormErrors {
  const errors: VerifyEmailFormErrors = {};

  for (const field of VERIFY_EMAIL_VALIDATABLE_FIELDS) {
    const message = VALIDATORS[field](values);

    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}
