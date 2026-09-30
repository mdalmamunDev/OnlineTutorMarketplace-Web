import type { Route } from "next";
import { ROUTES, type DashboardRole } from "@/config";
import { isUserRole } from "./role";
import type { RegisteredAccount } from "../types";

/**
 * Which dashboard serves each account role.
 *
 * The two vocabularies are deliberately different: an account signs up as a
 * `school`, but schools and test centers share one organisation dashboard, so
 * that role lands on `test-center`.
 */
const DASHBOARD_BY_ROLE: Record<NonNullable<RegisteredAccount["role"]>, DashboardRole> = {
  student: "student",
  tutor: "tutor",
  school: "test-center",
};

/**
 * Where a user lands after logging in.
 *
 * The log-in response carries no role yet, so this goes to `/dashboard`, which
 * forwards to the right dashboard once the real session role is known. Change
 * this single line to send everyone somewhere else.
 */
export function loginDestination(): Route {
  return ROUTES.dashboardLanding;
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
