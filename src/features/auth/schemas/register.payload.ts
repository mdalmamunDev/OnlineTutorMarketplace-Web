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
  roles: [],
};

/**
 * Trims user input before sending. Call this immediately before the request,
 * never on the form state itself: the user keeps seeing exactly what they typed.
 *
 * Parent/guardian names are blanked unless the selection includes `student`,
 * so a tutor or organisation sign-up never sends empty fields the API would
 * have to guess about.
 */
export function toRegisterAccountInput(values: RegisterFormValues): RegisterAccountInput {
  const isStudent = requiresParentDetails(values.roles);

  return {
    fullName: values.fullName.trim(),
    dateOfBirth: values.dateOfBirth,
    parentFirstName: isStudent ? values.parentFirstName.trim() : "",
    parentLastName: isStudent ? values.parentLastName.trim() : "",
    email: values.email.trim(),
    password: values.password,
    guardianConsent: values.guardianConsent,
    roles: values.roles,
  };
}
