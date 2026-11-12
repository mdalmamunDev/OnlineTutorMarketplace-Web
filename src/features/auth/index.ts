/**
 * Public surface of the auth feature.
 *
 * Route files import from `@/features/auth` only - never from the internal
 * folders - so the structure inside this feature stays free to change.
 */
export { AccountMenu } from "./components/account-menu";
export { AuthBootstrap } from "./components/auth-bootstrap";
export { AuthCard } from "./components/auth-card";
export { HeaderAuthActions } from "./components/header-auth-actions";
export { LoginForm } from "./components/login-form";
export { LogoutButton } from "./components/logout-button";
export { RegisterForm } from "./components/register-form";
export { RequireAuth } from "./components/require-auth";
export { RequireGuest } from "./components/require-guest";
export { RoleSelector } from "./components/role-selector";
export { useAuthSession } from "./hooks/use-auth-session";
export {
  findRoleOption,
  ROLE_OPTION_GROUPS,
  ROLE_OPTIONS,
  type RoleOption,
  type RoleOptionGroup,
} from "./data/role-options";
export {
  isUserRole,
  isValidRoleSelection,
  normalizeUserRoles,
  parseUserRole,
  parseUserRoles,
  serializeUserRoles,
} from "./lib/role";
export { authApiRequest } from "./lib/auth-request";
export { loginDestination, registerDestination } from "./lib/redirect";
export {
  clearAuthSession,
  getAccessToken,
  getAuthSession,
  getRefreshToken,
} from "./lib/session";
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
  type AuthTokens,
  type AuthUser,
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
