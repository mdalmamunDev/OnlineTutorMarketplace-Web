import type { Route } from "next";
import { ROUTES, type DashboardRole } from "@/config";
import { isValidRoleSelection } from "./role";
import type { LoggedInAccount, RegisteredAccount } from "../types";

/**
 * Which dashboard serves each account role.
 *
 * The two vocabularies are deliberately different: an account signs up as a
 * `school` or `center`, but both share one organisation dashboard, so those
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
 * Where a user lands after logging in.
 *
 * Prefers the first marketplace role on the account; falls back to
 * `/dashboard` when the role is unknown or missing.
 */
export function loginDestination(account?: LoggedInAccount | null): Route {
  return dashboardForRoles(account?.roles);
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
 * Someone who chose a path on `/register/choose-role` goes straight to that
 * dashboard. Someone who arrived at `/register` without one still has to pick,
 * so they go back to the role picker.
 */
export function registerDestination(account: RegisteredAccount): Route {
  const roles = account.roles;

  return isValidRoleSelection(roles) ? dashboardForRoles(roles) : ROUTES.chooseRole;
}
