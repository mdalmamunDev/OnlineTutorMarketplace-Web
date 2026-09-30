/**
 * Public surface of the auth feature.
 *
 * Route files import from `@/features/auth` only - never from the internal
 * folders - so the structure inside this feature stays free to change.
 */
export { AuthCard } from "./components/auth-card";
export { LoginForm } from "./components/login-form";
export { RegisterForm } from "./components/register-form";
export { RoleSelector } from "./components/role-selector";
export { ROLE_OPTIONS, getRoleOption, type RoleOption } from "./data/role-options";
export { isUserRole, parseUserRole } from "./lib/role";
export { loginDestination, registerDestination } from "./lib/redirect";
export { authService } from "./services/auth.service";
export {
  EMPTY_LOGIN_FORM,
  toLoginAccountInput,
} from "./schemas/login.payload";
export {
  LOGIN_FIELD_IDS,
  LOGIN_VALIDATABLE_FIELDS,
  validateLoginField,
  validateLoginForm,
  type LoginValidatableField,
} from "./schemas/login.schema";
export {
  EMPTY_REGISTER_FORM,
  toRegisterAccountInput,
} from "./schemas/register.payload";
export {
  hasErrors,
  REGISTER_FIELD_HINTS,
  REGISTER_FIELD_IDS,
  requiresParentDetails,
  VALIDATABLE_FIELDS,
  validateRegisterField,
  validateRegisterForm,
  type ValidatableField,
} from "./schemas/register.schema";
export {
  USER_ROLES,
  type LoggedInAccount,
  type LoginAccountInput,
  type LoginFormErrors,
  type LoginFormValues,
  type RegisterAccountInput,
  type RegisterFormErrors,
  type RegisterFormValues,
  type RegisteredAccount,
  type UserRole,
} from "./types";
