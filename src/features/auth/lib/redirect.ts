import type { Route } from "next";
import { ROUTES, type DashboardRole } from "@/config";
import { nextOnboardingStep, onboardingRoute } from "./onboarding";
import type { AuthUser, LoggedInAccount, RegisteredAccount } from "../types";

type DestinationAccount = Pick<
  AuthUser,
  "roles" | "tutorProfile" | "organization" | "verificationStatus"
> | LoggedInAccount;

/**
 * Which dashboard serves each account role.
 *
 * The two vocabularies are deliberately different: an account signs up as a
 * `school` or `center`, but both share one organization dashboard, so those
 * roles land on `test-center`.
 */
const DASHBOARD_BY_ROLE: Record<string, DashboardRole> = {
  student: "student",
  tutor: "tutor",
  school: "test-center",
  center: "test-center",
};

function dashboardForRoles(roles: readonly string[] | null | undefined): Route {
  if (!roles || roles.length === 0) {
    return ROUTES.dashboardLanding;
  }

  for (const role of roles) {
    const dashboard = DASHBOARD_BY_ROLE[role];
    if (dashboard) {
      return ROUTES.dashboard(dashboard);
    }
  }

  return ROUTES.dashboardLanding;
}

/**
 * Where a signed-in user should land after login / verify / session restore.
 *
 * Tutors and organizations finish required profile steps before any dashboard.
 * Students (with no incomplete provider onboarding) go straight to the dashboard.
 */
export function postAuthDestination(account?: DestinationAccount | null): Route {
  if (!account) {
    return ROUTES.dashboardLanding;
  }

  const step = nextOnboardingStep(account);
  if (step) {
    return onboardingRoute(step);
  }

  return dashboardForRoles(account.roles);
}

/**
 * Where a user lands after logging in.
 *
 * Prefers incomplete onboarding, then the first marketplace role dashboard.
 */
export function loginDestination(account?: DestinationAccount | null): Route {
  return postAuthDestination(account);
}

/**
 * Accepts only same-origin relative paths from a `?next=` query (open-redirect safe).
 */
export function safeNextPath(raw: string | null | undefined): Route | null {
  if (!raw) {
    return null;
  }

  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("://")) {
    return null;
  }

  return trimmed as Route;
}

/**
 * Where a user lands after creating an account.
 *
 * Sign-up only creates the user and emails an OTP — tokens are issued after
 * `POST /auth/verify-email`, so the next step is always the verify screen.
 */
export function registerDestination(account: RegisteredAccount): Route {
  const params = new URLSearchParams({ email: account.email });
  return `${ROUTES.verifyEmail}?${params.toString()}` as Route;
}

/**
 * Where a user lands after verifying email.
 * Same gate as login: onboarding first, then dashboard.
 */
export function verifiedDestination(account: DestinationAccount): Route {
  return postAuthDestination(account);
}
