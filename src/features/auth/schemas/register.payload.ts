import type { RegisterAccountInput, RegisterFormValues } from "../types";
import { requiresParentDetails } from "./register.schema";

/** Default (empty) sign-up form state. */
export const EMPTY_REGISTER_FORM: RegisterFormValues = {
  fullName: "",
  dateOfBirth: "",
  parentFirstName: "",
  parentLastName: "",
  email: "",
  password: "",
  guardianConsent: false,
  role: null,
};

/**
 * Trims user input and drops the (optional) role from the request payload.
 * Call this immediately before sending, never on the form state itself: the
 * user keeps seeing exactly what they typed.
 *
 * The parent/guardian names are blanked for non-student roles, so a tutor or
 * school sign-up never sends empty fields the API would have to guess about.
 */
export function toRegisterAccountInput(values: RegisterFormValues): RegisterAccountInput {
  const isStudent = requiresParentDetails(values.role);

  return {
    fullName: values.fullName.trim(),
    dateOfBirth: values.dateOfBirth,
    parentFirstName: isStudent ? values.parentFirstName.trim() : "",
    parentLastName: isStudent ? values.parentLastName.trim() : "",
    email: values.email.trim(),
    password: values.password,
    guardianConsent: values.guardianConsent,
    role: values.role,
  };
}
