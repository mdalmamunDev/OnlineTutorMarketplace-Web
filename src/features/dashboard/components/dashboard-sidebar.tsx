import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { cn } from "@/lib/utils";
import { getDashboardRoleConfig } from "../data/dashboard-navigation";
import { LogoLg } from "@/components/ui/logo";

interface SidebarContentProps {
  role: DashboardRole;
  pathname: string | null;
  onNavigate?: () => void;
}

/** Sidebar navigation shared by desktop and mobile dashboard shells. */
export function SidebarContent({ role, pathname, onNavigate }: SidebarContentProps) {
  const config = getDashboardRoleConfig(role);

  return (
    <>
      <div className="flex h-28 items-center px-5">
        <Link href={ROUTES.home} aria-label="OnTimeTutor home" onClick={onNavigate}>
          <LogoLg className="w-[10.5rem]" />
        </Link>
      </div>

      {role === "tutor" || role === "student" ? (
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
      ) : null}

      <nav aria-label={`${config.details.label} dashboard`} className="flex-1 px-5">
        <ul className="space-y-1.5">
          {config.navigation.map((item) => {
            const Icon = item.icon;
            const active = item.slug === "dashboard"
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
      {role === "tutor" || role === "student" ? null : (
        <div className="p-5">
          <div className="rounded-feature bg-brand-950 p-4 text-white">
            <p className="text-sm font-bold">Need a hand?</p>
            <p className="mt-1 text-xs leading-relaxed text-white/70">Our support team is here to help.</p>
          </div>
        </div>
      )}
    </>
  );
}