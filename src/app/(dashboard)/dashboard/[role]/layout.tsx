import { notFound } from "next/navigation";
import { DashboardShell, isDashboardRole } from "@/features/dashboard";

/** Shared role-aware dashboard shell. */
export default async function DashboardRoleLayout({ children, params }: LayoutProps<"/dashboard/[role]">) {
  const { role } = await params;

  if (!isDashboardRole(role)) {
    notFound();
  }

  return <DashboardShell role={role}>{children}</DashboardShell>;
}