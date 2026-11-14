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
export {
  RequireCurrentOnboardingStep,
  RequireOnboardingComplete,
} from "./components/require-onboarding";
export { RoleSelector } from "./components/role-selector";
export { VerifyEmailForm } from "./components/verify-email-form";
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
export {
  isAllowedOnboardingPath,
  isOnboardingPath,
  maxReachableOrgStep,
  maxReachableTutorStep,
  needsOnboarding,
  nextOnboardingStep,
  onboardingRoute,
  orgStepIdFromPath,
  orgStepRoute,
  tutorStepIdFromPath,
  tutorStepRoute,
  type OnboardingStep,
  type OrganizationOnboardingStep,
  type OrgStepperStepId,
  type TutorOnboardingStep,
  type TutorStepperStepId,
} from "./lib/onboarding";
export {
  loginDestination,
  postAuthDestination,
  registerDestination,
  verifiedDestination,
} from "./lib/redirect";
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
  toSignUpApiBody,
} from "./schemas/register.payload";
export {
  hasErrors,
  includesOrganizationRole,
  includesStudentRole,
  REGISTER_FIELD_HINTS,
  REGISTER_FIELD_IDS,
  requiresDateOfBirth,
  requiresGuardianDetails,
  requiresParentDetails,
  VALIDATABLE_FIELDS,
  validateRegisterField,
  validateRegisterForm,
  type ValidatableField,
} from "./schemas/register.schema";
export {
  EMPTY_VERIFY_EMAIL_FORM,
  toVerifyEmailInput,
} from "./schemas/verify-email.payload";
export {
  VERIFY_EMAIL_FIELD_IDS,
  VERIFY_EMAIL_VALIDATABLE_FIELDS,
  validateVerifyEmailField,
  validateVerifyEmailForm,
  type VerifyEmailValidatableField,
} from "./schemas/verify-email.schema";
export {
  USER_ROLES,
  type AuthTokens,
  type AuthUser,
  type LoggedInAccount,
  type LoginAccountInput,
  type LoginFormErrors,
  type LoginFormValues,
  type OrganizationOnboardingFlags,
  type RegisterAccountInput,
  type RegisterFormErrors,
  type RegisterFormValues,
  type RegisteredAccount,
  type ResendOtpInput,
  type TutorOnboardingFlags,
  type UserRole,
  type VerificationStatus,
  type VerifyEmailFormErrors,
  type VerifyEmailFormValues,
  type VerifyEmailInput,
} from "./types";
