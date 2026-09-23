/**
 * Public surface of the auth feature.
 *
 * Route files import from `@/features/auth` only - never from the internal
 * folders - so the structure inside this feature stays free to change.
 */
export { AuthCard } from "./components/auth-card";
export { RegisterForm } from "./components/register-form";
export { RoleSelector } from "./components/role-selector";
export { ROLE_OPTIONS, getRoleOption, type RoleOption } from "./data/role-options";
export { isUserRole, parseUserRole } from "./lib/role";
export { authService } from "./services/auth.service";
export {
  EMPTY_REGISTER_FORM,
  toRegisterAccountInput,
} from "./schemas/register.payload";
export {
  hasErrors,
  REGISTER_FIELD_HINTS,
  REGISTER_FIELD_IDS,
  VALIDATABLE_FIELDS,
  validateRegisterField,
  validateRegisterForm,
  type ValidatableField,
} from "./schemas/register.schema";
export {
  USER_ROLES,
  type RegisterAccountInput,
  type RegisterFormErrors,
  type RegisterFormValues,
  type RegisteredAccount,
  type UserRole,
} from "./types";
