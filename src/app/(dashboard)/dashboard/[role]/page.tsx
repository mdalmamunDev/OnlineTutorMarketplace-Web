import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DashboardPlaceholder,
  isDashboardRole,
  SchoolDashboard,
  StudentDashboard,
  TutorDashboard,
} from "@/features/dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your OnTimeTutor learning dashboard.",
};

interface DashboardPageProps {
  params: Promise<{ role: string }>;
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { role } = await params;

  if (!isDashboardRole(role)) {
    notFound();
  }

  if (role === "student") {
    return <StudentDashboard />;
  }

  if (role === "tutor") {
    return <TutorDashboard />;
  }

  if (role === "test-center") {
    return <SchoolDashboard />;
  }

  return (
    <DashboardPlaceholder
      role={role}
      title="Test Center / School dashboard"
      description="This dashboard is being prepared. Switch to another dashboard or check back soon."
    />
  );
}

