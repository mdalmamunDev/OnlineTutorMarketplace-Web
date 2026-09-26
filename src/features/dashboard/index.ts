/** Public surface of the dashboard feature. */
export {
  DASHBOARD_ROLE_CONFIG,
  getDashboardNavItem,
  getDashboardRoleConfig,
} from "./data/dashboard-navigation";
export { DashboardMessages } from "./components/dashboard-messages";
export { DashboardShell } from "./components/dashboard-shell";
export { DashboardPlaceholder } from "./components/dashboard-placeholder";
export { StudentBookings } from "./components/student-bookings";
export { StudentDashboard } from "./components/student-dashboard";
export { StudentMyLearning } from "./components/student-my-learning";
export { StudentReviews } from "./components/student-reviews";
export { isDashboardRole } from "./lib/role";
export type { DashboardNavItem, DashboardRoleConfig, DashboardRoleDetails } from "./types";
