import Link from "next/link";
import type { ReactNode } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { LogoLg } from "@/components/ui/logo";
import { ROUTES, type DashboardRole } from "@/config";
import { useAuthSession } from "@/features/auth";
import { cn } from "@/lib/utils";
import { getDashboardRoleConfig } from "../data/dashboard-navigation";

interface SidebarContentProps {
  role: DashboardRole;
  pathname: string | null;
  onNavigate?: () => void;
  /** Bottom-of-sidebar actions (e.g. Log out). */
  footer?: ReactNode;
}

/** Sidebar navigation shared by desktop and mobile dashboard shells. */
export function SidebarContent({ role, pathname, onNavigate, footer }: SidebarContentProps) {
  const config = getDashboardRoleConfig(role);
  const { session } = useAuthSession();
  const roles = session?.roles ?? [];

  const navigation = config.navigation.filter((item) => {
    if (role !== "test-center") return true;
    // Programs = school only; Exams = center only; both roles see both.
    if (item.slug === "programs") return roles.includes("school");
    if (item.slug === "exams") return roles.includes("center");
    return true;
  });

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex h-28 items-center px-5">
        <Link href={ROUTES.home} aria-label="OnTimeTutor home" onClick={onNavigate}>
          <LogoLg className="w-[10.5rem]" />
        </Link>
      </div>

      <div className="px-5">
        <Link
          href={ROUTES.home}
          onClick={onNavigate}
          className="flex min-h-11 items-center gap-2 px-3 text-sm text-brand-600 transition-colors hover:text-brand-700"
        >
          <FiArrowLeft className="size-4" aria-hidden="true" />
          Go to Landing page
        </Link>
      </div>

      <nav aria-label={`${config.details.label} dashboard`} className="min-h-0 flex-1 overflow-y-auto px-5">
        <ul className="space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.slug === "dashboard"
                ? pathname === item.href
                : pathname === item.href || pathname?.startsWith(`${item.href}/`) === true;

            return (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-tile px-4 text-[0.9375rem] transition-colors",
                    active
                      ? "bg-brand-50 font-bold text-brand-600"
                      : "text-muted hover:bg-surface-muted hover:text-ink",
                  )}
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {footer ? <div className="mt-auto border-t border-border px-5 py-4">{footer}</div> : null}
    </div>
  );
}
