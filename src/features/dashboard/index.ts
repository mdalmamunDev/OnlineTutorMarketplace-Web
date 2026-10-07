/** Public surface of the dashboard feature. */
export {
  DASHBOARD_ROLE_CONFIG,
  getDashboardNavItem,
  getDashboardRoleConfig,
} from "./data/dashboard-navigation";
export { DashboardAddPaymentMethodModal } from "./components/dashboard-add-payment-method-modal";
export { DashboardEditProfileModal } from "./components/dashboard-edit-profile-modal";
export { DashboardHeader, type DashboardHeaderVariant } from "./components/dashboard-header";
export { DashboardMessages } from "./components/dashboard-messages";
export { DashboardProfile } from "./components/dashboard-profile";
export { DashboardShell } from "./components/dashboard-shell";
export { DashboardPlaceholder } from "./components/dashboard-placeholder";
export { SchoolAdmissions } from "./components/school-admissions";
export { SchoolAnalytics } from "./components/school-analytics";
export { SchoolDashboard } from "./components/school-dashboard";
export { SchoolOrganizationProfile } from "./components/school-organization-profile";
export { SchoolOrganizationProfileEdit } from "./components/school-organization-profile-edit";
export { SchoolPrograms } from "./components/school-programs";
export { StudentBookings } from "./components/student-bookings";
export { StudentDashboard } from "./components/student-dashboard";
export { StudentMyLearning } from "./components/student-my-learning";
export { DashboardReviews } from "./components/dashboard-reviews";
export { TutorDashboard } from "./components/tutor-dashboard";
export { TutorMyServices } from "./components/tutor-my-services";
export { TutorStudents } from "./components/tutor-students";
export { TutorBookings } from "./components/tutor-bookings";
export { TutorEarnings } from "./components/tutor-earnings";
export { TutorCalendar } from "./components/tutor-calendar";
export { isDashboardRole } from "./lib/role";
export type { DashboardNavItem, DashboardRoleConfig, DashboardRoleDetails } from "./types";
