"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { HomeIcon } from "@/components/icons";
import { getDashboardNavItem, getDashboardRoleConfig } from "../data/dashboard-navigation";
import { DashboardSwitcher } from "./dashboard-switcher";
import { SidebarContent } from "./dashboard-sidebar";

interface DashboardShellProps {
  role: DashboardRole;
  children: ReactNode;
}

/** Shared responsive shell for every dashboard role. */
export function DashboardShell({ role, children }: DashboardShellProps): ReactNode {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const config = getDashboardRoleConfig(role);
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
    isTestCenterSection("analytics");

  /** Pages that render their own heading and use the wider content gutter. */
  const contentPage = messages || account || studentPage || tutorPage || testCenterPage;
  const headerlessPage = false;
  const headerlessTitle = messages ? "Messages" : getDashboardNavItem(role, sectionSlug)?.label ?? "";

  return (
    <div className="min-h-screen bg-page text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface lg:flex">
        <SidebarContent role={role} pathname={pathname} />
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
            <SidebarContent role={role} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      ) : null}

      <div className="lg:pl-60">
        {headerlessPage ? (
          <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-surface/95 px-5 backdrop-blur lg:hidden">
            <button
              type="button"
              aria-label="Open dashboard navigation"
              className="flex size-11 items-center justify-center rounded-control border border-border text-ink"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu className="size-5" />
            </button>
            <Link
              href={ROUTES.home}
              aria-label="Back to OnTimeTutor home"
              className="flex size-11 items-center justify-center rounded-control border border-border text-ink transition-colors hover:border-brand-300 hover:text-brand-600"
            >
              <HomeIcon className="size-5" />
            </Link>
            <span className="ml-2 font-display text-lg font-bold text-ink">
              {headerlessTitle}
            </span>
          </header>
        ) : (
          <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
            <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  aria-label="Open dashboard navigation"
                  className="flex size-11 items-center justify-center rounded-control border border-border text-ink"
                  onClick={() => setSidebarOpen(true)}
                >
                  <FiMenu className="size-5" />
                </button>

                {/* The sidebar's "Go to Landing page" is hidden behind the drawer
                    on small screens, so mobile needs its own way home. */}
                <Link
                  href={ROUTES.home}
                  aria-label="Back to OnTimeTutor home"
                  className="flex size-11 items-center justify-center rounded-control border border-border text-ink transition-colors hover:border-brand-300 hover:text-brand-600"
                >
                  <HomeIcon className="size-5" />
                </Link>
              </div>
              <div className="hidden min-w-0 lg:block">
                <p className="text-sm text-muted">Welcome back</p>
                <p className="truncate font-display text-xl font-bold text-ink">Your learning space</p>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <DashboardSwitcher role={role} />
                <Link
                  href={ROUTES.dashboardSection(role, "profile")}
                  aria-label={`Open ${config.details.label} profile`}
                  className="flex items-center gap-2 rounded-full border border-border bg-surface p-1 pr-3 transition-colors hover:border-brand-300"
                >
                  <Image
                    src={config.details.avatar}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                  <span className="hidden max-w-28 truncate text-sm text-body sm:block">{config.details.label}</span>
                </Link>
              </div>
            </div>
          </header>
        )}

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
