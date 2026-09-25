import { DASHBOARD_ROLES, type DashboardRole } from "@/config";

/** Narrows a dynamic URL segment to one of the supported dashboard roles. */
export function isDashboardRole(value: unknown): value is DashboardRole {
  return typeof value === "string" && (DASHBOARD_ROLES as readonly string[]).includes(value);
}
