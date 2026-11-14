import type { RegisterAccountInput, RegisterFormValues, UserRole } from "../types";
import { requiresDateOfBirth, requiresGuardianDetails } from "./register.schema";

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

/** Body shape expected by Backend `POST /api/v1/auth/sign-up`. */
export interface SignUpApiBody {
  name: string;
  email: string;
  password: string;
  roles?: UserRole[];
  dateOfBirth?: string | null;
  guardianConsent?: boolean;
  parentName?: string | null;
}

/**
 * Trims user input before sending. Call this immediately before the request,
 * never on the form state itself: the user keeps seeing exactly what they typed.
 *
 * Parent/guardian names are blanked unless the selection includes a minor
 * student, so a tutor or organisation sign-up never sends empty fields the API
 * would have to guess about.
 */
export function toRegisterAccountInput(values: RegisterFormValues): RegisterAccountInput {
  const needsDob = requiresDateOfBirth(values.roles);
  const needsGuardian = requiresGuardianDetails(values.roles, values.dateOfBirth);
  const parentName = [values.parentFirstName, values.parentLastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

  return {
    fullName: values.fullName.trim(),
    dateOfBirth: needsDob ? values.dateOfBirth : "",
    parentFirstName: needsGuardian ? parentName || values.parentFirstName.trim() : "",
    parentLastName: "",
    email: values.email.trim(),
    password: values.password,
    guardianConsent: values.guardianConsent,
    roles: values.roles,
  };
}

/** Maps the register form domain input onto the Backend sign-up contract. */
export function toSignUpApiBody(input: RegisterAccountInput): SignUpApiBody {
  const parentName = [input.parentFirstName, input.parentLastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");

  const body: SignUpApiBody = {
    name: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    guardianConsent: input.guardianConsent,
  };

  if (input.roles.length > 0) {
    body.roles = input.roles;
  }

  if (input.dateOfBirth) {
    body.dateOfBirth = input.dateOfBirth;
  }

  if (parentName) {
    body.parentName = parentName;
  }

  return body;
}
