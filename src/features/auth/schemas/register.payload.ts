import type { RegisterAccountInput, RegisterFormValues } from "../types";

/** Default (empty) sign-up form state. */
export const EMPTY_REGISTER_FORM: RegisterFormValues = {
  fullName: "",
  dateOfBirth: "",
  email: "",
  password: "",
  guardianConsent: false,
  role: null,
};

/**
 * Trims user input and drops the (optional) role from the request payload.
 * Call this immediately before sending, never on the form state itself: the
 * user keeps seeing exactly what they typed.
 */
export function toRegisterAccountInput(values: RegisterFormValues): RegisterAccountInput {
  return {
    fullName: values.fullName.trim(),
    dateOfBirth: values.dateOfBirth,
    email: values.email.trim(),
    password: values.password,
    guardianConsent: values.guardianConsent,
    role: values.role,
  };
}
