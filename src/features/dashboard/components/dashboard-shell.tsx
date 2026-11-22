"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { getDashboardNavItem } from "../data/dashboard-navigation";
import { DashboardHeader } from "./dashboard-header";
import { SidebarContent } from "./dashboard-sidebar";

interface DashboardShellProps {
  role: DashboardRole;
  children: ReactNode;
  /** Rendered at the bottom of the sidebar (desktop + mobile drawer). */
  sidebarFooter?: ReactNode;
}

/** Shared responsive shell for every dashboard role. */
export function DashboardShell({ role, children, sidebarFooter }: DashboardShellProps): ReactNode {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const sectionSlug = pathname?.split("/").pop() ?? "";
  const isRoleSection = (slug: string) => pathname === ROUTES.dashboardSection(role, slug);
  const isStudentSection = (slug: string) =>
    role === "student" && pathname === ROUTES.dashboardSection("student", slug);
  const isTutorSection = (slug: string) =>
    role === "tutor" && pathname === ROUTES.dashboardSection("tutor", slug);

  const messages = isRoleSection("messages");
  const account = isRoleSection("profile") || isRoleSection("settings");
  const studentPage = isStudentSection("bookings") || isStudentSection("my-learning") || isStudentSection("reviews");
  const tutorPage = isTutorSection("bookings") || isTutorSection("calendar") || isTutorSection("earnings");
  const isTestCenterSection = (slug: string) =>
    role === "test-center" && pathname === ROUTES.dashboardSection("test-center", slug);
  const testCenterPage =
    isTestCenterSection("profile") ||
    isTestCenterSection("admissions") ||
    isTestCenterSection("programs") ||
    isTestCenterSection("exams") ||
    isTestCenterSection("analytics");

  /** Pages that render their own heading and use the wider content gutter. */
  const contentPage = messages || account || studentPage || tutorPage || testCenterPage;
  const headerlessPage = false;
  const headerlessTitle = messages ? "Messages" : getDashboardNavItem(role, sectionSlug)?.label ?? "";

  return (
    <div className="min-h-screen bg-page text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface lg:flex">
        <SidebarContent role={role} pathname={pathname} footer={sidebarFooter} />
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close dashboard navigation"
            className="absolute inset-0 bg-ink/30"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex h-full w-72 max-w-[85vw] flex-col border-r border-border bg-surface shadow-float">
            <button
              type="button"
              aria-label="Close dashboard navigation"
              className="absolute top-5 right-4 z-10 flex size-10 items-center justify-center rounded-control text-muted hover:bg-surface-muted hover:text-ink"
              onClick={() => setSidebarOpen(false)}
            >
              <FiX className="size-5" />
            </button>
            <SidebarContent
              role={role}
              pathname={pathname}
              onNavigate={() => setSidebarOpen(false)}
              footer={sidebarFooter}
            />
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-60">
        <DashboardHeader
          role={role}
          onOpenNavigation={() => setSidebarOpen(true)}
          variant={
            headerlessPage
              ? { kind: "compact", title: headerlessTitle }
              : { kind: "default" }
          }
        />

        <main
          className={
            messages
              ? "h-[calc(100vh-4rem)] w-full lg:h-screen"
              : contentPage
                ? "mx-auto min-h-screen w-full max-w-[90rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10"
                : "mx-auto min-h-[calc(100vh-5rem)] w-full max-w-[90rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10"
          }
        >
          {children}
        </main>
      </div>
    </div>
  );
}
