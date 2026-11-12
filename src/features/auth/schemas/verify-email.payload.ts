import type { VerifyEmailFormValues, VerifyEmailInput } from "../types";

/** Default verify-email form state. */
export const EMPTY_VERIFY_EMAIL_FORM: VerifyEmailFormValues = {
  email: "",
  code: "",
};

/** Trims values immediately before `POST /auth/verify-email`. */
export function toVerifyEmailInput(values: VerifyEmailFormValues): VerifyEmailInput {
  return {
    email: values.email.trim().toLowerCase(),
    code: values.code.trim(),
  };
}
