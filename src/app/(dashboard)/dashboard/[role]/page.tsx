import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DashboardPlaceholder, isDashboardRole, StudentDashboard } from "@/features/dashboard";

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

  return (
    <DashboardPlaceholder
      role={role}
      title={`${role === "tutor" ? "Tutor" : "Test Center / School"} dashboard`}
      description="This dashboard is being prepared. Switch to another dashboard or check back soon."
    />
  );
}
