import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DashboardMessages,
  DashboardPlaceholder,
  DashboardProfile,
  getDashboardNavItem,
  getDashboardRoleConfig,
  isDashboardRole,
  StudentBookings,
  StudentMyLearning,
  StudentReviews,
  TutorMyServices,
  TutorStudents,
} from "@/features/dashboard";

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
    return <DashboardProfile role={role} />;
  }

  if (role === "student" && section === "bookings") {
    return <StudentBookings />;
  }

  if (role === "student" && section === "my-learning") {
    return <StudentMyLearning />;
  }

  if (role === "student" && section === "reviews") {
    return <StudentReviews />;
  }

  if (role === "tutor" && section === "services") {
    return <TutorMyServices />;
  }

  if (role === "tutor" && section === "students") {
    return <TutorStudents />;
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
