import type { LoginAccountInput, LoginFormValues } from "../types";

/** Default (empty) log-in form state. */
export const EMPTY_LOGIN_FORM: LoginFormValues = {
  email: "",
  password: "",
};

/**
 * Trims user input before sending. Call this immediately before sending, never
 * on the form state itself: the user keeps seeing exactly what they typed.
 */
export function toLoginAccountInput(values: LoginFormValues): LoginAccountInput {
  return {
    email: values.email.trim(),
    password: values.password,
  };
}
