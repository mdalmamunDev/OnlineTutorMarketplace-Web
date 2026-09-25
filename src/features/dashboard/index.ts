/** Public surface of the dashboard feature. */
export {
  DASHBOARD_ROLE_CONFIG,
  getDashboardNavItem,
  getDashboardRoleConfig,
} from "./data/dashboard-navigation";
export { DashboardShell } from "./components/dashboard-shell";
export { DashboardPlaceholder } from "./components/dashboard-placeholder";
export { StudentDashboard } from "./components/student-dashboard";
export { isDashboardRole } from "./lib/role";
export type { DashboardNavItem, DashboardRoleConfig, DashboardRoleDetails } from "./types";
