import {
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiDollarSign,
  FiFileText,
  FiGrid,
  FiMessageCircle,
  FiSettings,
  FiStar,
  FiTrendingUp,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import type { DashboardNavItem, DashboardRoleConfig } from "../types";

function item(
  role: DashboardRole,
  label: string,
  slug: string,
  icon: DashboardNavItem["icon"],
): DashboardNavItem {
  return {
    label,
    slug,
    icon,
    href: slug === "dashboard" ? ROUTES.dashboard(role) : ROUTES.dashboardSection(role, slug),
  };
}

const commonSettings = (role: DashboardRole) => item(role, "Settings", "settings", FiSettings);

export const DASHBOARD_ROLE_CONFIG: DashboardRoleConfig = {
  student: {
    details: {
      label: "Student",
      avatar: "/images/home/avatar-student.jpg",
      description: "Keep track of your learning, sessions, and tutors.",
    },
    navigation: [
      item("student", "Dashboard", "dashboard", FiGrid),
      item("student", "My Bookings", "bookings", FiCalendar),
      item("student", "Messages", "messages", FiMessageCircle),
      item("student", "My Learning", "my-learning", FiBookOpen),
      item("student", "Reviews", "reviews", FiStar),
      item("student", "Profile & Settings", "profile", FiUser),
    ],
  },
  tutor: {
    details: {
      label: "Tutor",
      avatar: "/images/home/avatar-tutor.jpg",
      description: "Manage your sessions, services, and earnings.",
    },
    navigation: [
      item("tutor", "Dashboard", "dashboard", FiGrid),
      item("tutor", "My Services", "services", FiBriefcase),
      item("tutor", "Students", "students", FiUsers),
      item("tutor", "Calendar", "calendar", FiCalendar),
      item("tutor", "Bookings", "bookings", FiCalendar),
      item("tutor", "Messages", "messages", FiMessageCircle),
      item("tutor", "Earnings", "earnings", FiDollarSign),
      item("tutor", "Reviews", "reviews", FiStar),
      commonSettings("tutor"),
    ],
  },
  "test-center": {
    details: {
      label: "Test Center / School",
      avatar: "/images/home/avatar-student.jpg",
      description: "Manage your school, admissions, programs, and services.",
    },
    navigation: [
      item("test-center", "Dashboard", "dashboard", FiGrid),
      item("test-center", "Organization Profile", "profile", FiUser),
      item("test-center", "Admissions", "admissions", FiFileText),
      item("test-center", "Programs", "programs", FiBookOpen),
      item("test-center", "Exams", "exams", FiBookOpen),
      item("test-center", "Tutoring Services", "tutoring-services", FiBriefcase),
      item("test-center", "Teachers", "teachers", FiUsers),
      item("test-center", "Bookings", "bookings", FiCalendar),
      item("test-center", "Messages", "messages", FiMessageCircle),
      item("test-center", "Reviews", "reviews", FiStar),
      item("test-center", "Analytics", "analytics", FiTrendingUp),
      commonSettings("test-center"),
    ],
  },
};

export function getDashboardRoleConfig(role: DashboardRole): DashboardRoleConfig[DashboardRole] {
  return DASHBOARD_ROLE_CONFIG[role];
}

export function getDashboardNavItem(role: DashboardRole, slug: string): DashboardNavItem | undefined {
  return DASHBOARD_ROLE_CONFIG[role].navigation.find((entry) => entry.slug === slug);
}
