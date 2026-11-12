import type { Route } from "next";
import { ROUTES, type DashboardRole } from "@/config";
import { isUserRole } from "./role";
import type { LoggedInAccount, RegisteredAccount } from "../types";

/**
 * Which dashboard serves each account role.
 *
 * The two vocabularies are deliberately different: an account signs up as a
 * `school`, but schools and test centers share one organisation dashboard, so
 * that role lands on `test-center`. Backend `center` maps the same way.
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
 * Where a user lands after logging in.
 *
 * Prefers the first marketplace role on the account; falls back to
 * `/dashboard` when the role is unknown or missing.
 */
export function loginDestination(account?: LoggedInAccount | null): Route {
  return dashboardForRoles(account?.roles);
}

/**
 * Where a user lands after creating an account.
 *
 * Someone who chose a role on `/register/choose-role` goes straight to that
 * dashboard. Someone who arrived at `/register` without one still has to pick,
 * so they go back to the role picker.
 */
export function registerDestination(account: RegisteredAccount): Route {
  const role = account.role;

  return isUserRole(role) ? ROUTES.dashboard(DASHBOARD_BY_ROLE[role]) : ROUTES.chooseRole;
}
