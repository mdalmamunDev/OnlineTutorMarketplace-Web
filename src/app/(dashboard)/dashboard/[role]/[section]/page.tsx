import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DashboardMessages,
  DashboardPlaceholder,
  DashboardProfile,
  DashboardReviews,
  getDashboardNavItem,
  getDashboardRoleConfig,
  isDashboardRole,
  SchoolAdmissions,
  SchoolAnalytics,
  SchoolOrganizationProfile,
  SchoolPrograms,
  StudentBookings,
  StudentMyLearning,
  TutorBookings,
  TutorCalendar,
  TutorEarnings,
  TutorMyServices,
  TutorStudents,
} from "@/features/dashboard";
import { SchoolTutoringServices } from "@/features/dashboard/components/school-tutoring-services";
import { SchoolTeachers } from "@/features/dashboard/components/school-teachers";
import { SchoolBookings } from "@/features/dashboard/components/school-bookings";
import { SchoolReviews } from "@/features/dashboard/components/school-reviews";
import { SchoolExams } from "@/features/dashboard/components/school-exams";

interface DashboardSectionPageProps {
  params: Promise<{ role: string; section: string }>;
}

export async function generateMetadata({ params }: DashboardSectionPageProps): Promise<Metadata> {
  const { role, section } = await params;

  if (!isDashboardRole(role)) {
    return { title: "Dashboard" };
  }

  const item = getDashboardNavItem(role, section);
  return { title: item?.label ?? "Dashboard" };
}

export default async function DashboardSectionPage({ params }: DashboardSectionPageProps) {
  const { role, section } = await params;

  if (!isDashboardRole(role)) {
    notFound();
  }

  const item = getDashboardNavItem(role, section);
  if (!item || item.slug === "dashboard") {
    notFound();
  }

  if (section === "messages") {
    return <DashboardMessages role={role} />;
  }

  // Profile & Settings is the same screen for every role, reachable from the
  // sidebar item and from the shell's own profile shortcut.
  if (section === "profile" || section === "settings") {
    if (role === "test-center" && section === "profile") {
      return <SchoolOrganizationProfile />;
    }

    // The key drops this screen's local state when the viewer switches role,
    // so the profile card always seeds from the role they are looking at.
    return <DashboardProfile key={role} role={role} />;
  }

  if (role === "student" && section === "bookings") {
    return <StudentBookings />;
  }

  if (role === "student" && section === "my-learning") {
    return <StudentMyLearning />;
  }

  if (section === "reviews") {
    if (role === "test-center") {
      return <SchoolReviews />;
    }

    return <DashboardReviews />;
  }

  if (role === "tutor" && section === "services") {
    return <TutorMyServices />;
  }

  if (role === "tutor" && section === "students") {
    return <TutorStudents />;
  }

  if (role === "tutor" && section === "bookings") {
    return <TutorBookings />;
  }

  if (role === "tutor" && section === "calendar") {
    return <TutorCalendar />;
  }

  if (role === "tutor" && section === "earnings") {
    return <TutorEarnings />;
  }

  if (role === "test-center" && section === "admissions") {
    return <SchoolAdmissions />;
  }

  if (role === "test-center" && section === "programs") {
    return <SchoolPrograms />;
  }


  if (role === "test-center" && section === "exams") {
    return <SchoolExams />;
  }

  if (role === "test-center" && section === "tutoring-services") {
    return <SchoolTutoringServices />;
  }

  if (role === "test-center" && section === "teachers") {
    return <SchoolTeachers />;
  }

  if (role === "test-center" && section === "bookings") {
    return <SchoolBookings />;
  }

  if (role === "test-center" && section === "analytics") {
    return <SchoolAnalytics />;
  }

  const config = getDashboardRoleConfig(role);
  return (
    <DashboardPlaceholder
      role={role}
      title={item.label}
      description={`${item.label} for your ${config.details.label.toLowerCase()} account is coming soon.`}
    />
  );
}
