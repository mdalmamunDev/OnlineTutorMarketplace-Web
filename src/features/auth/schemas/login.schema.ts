import type { LoginFormErrors, LoginFormValues } from "../types";

/** Fields the user fills in on the log-in form. */
export const LOGIN_VALIDATABLE_FIELDS = ["email", "password"] as const;

export type LoginValidatableField = (typeof LOGIN_VALIDATABLE_FIELDS)[number];

const IDS = {
  email: "login-email",
  password: "login-password",
} as const satisfies Record<LoginValidatableField, string>;

/** Input ids, shared by the form markup. */
export const LOGIN_FIELD_IDS = IDS;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Validator = (values: LoginFormValues) => string | undefined;

const VALIDATORS: Record<LoginValidatableField, Validator> = {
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
    // Log-in never enforces sign-up strength rules: accounts created under
    // older rules must still be able to sign in.
    return values.password.length === 0 ? "Please enter your password." : undefined;
  },
};

/** Validates a single field. Used on blur and to clear errors as the user types. */
export function validateLoginField(
  field: LoginValidatableField,
  values: LoginFormValues,
): string | undefined {
  return VALIDATORS[field](values);
}

/** Validates every field. Fields left empty are reported as required. */
export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  for (const field of LOGIN_VALIDATABLE_FIELDS) {
    const message = VALIDATORS[field](values);

    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}
