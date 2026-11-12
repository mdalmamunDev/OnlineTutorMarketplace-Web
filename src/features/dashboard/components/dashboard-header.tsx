"use client";

import Image from "next/image";
import Link from "next/link";
import { FiMenu } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { HomeIcon } from "@/components/icons";
import { AccountMenu, useAuthSession } from "@/features/auth";
import { getDashboardRoleConfig } from "../data/dashboard-navigation";
import { DashboardSwitcher } from "./dashboard-switcher";

/**
 * Which header a page gets.
 *
 * `compact` is the mobile-only bar for screens that render their own heading -
 * the title is shown beside the home link and the bar disappears on desktop,
 * where the sidebar already carries the navigation.
 */
export type DashboardHeaderVariant =
  | { kind: "default" }
  | { kind: "compact"; title: string };

interface DashboardHeaderProps {
  role: DashboardRole;
  /** Opens the navigation drawer. Only the mobile controls use it. */
  onOpenNavigation: () => void;
  variant: DashboardHeaderVariant;
}

/** Top bar of the dashboard shell: page identity, role switcher, and the account link. */
export function DashboardHeader({ role, onOpenNavigation, variant }: DashboardHeaderProps) {
  const config = getDashboardRoleConfig(role);
  const { session } = useAuthSession();
  const userName = session?.name?.trim() ?? "";

  if (variant.kind === "compact") {
    return (
      <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-surface/95 px-5 backdrop-blur lg:hidden">
        <MobileNavControls onOpenNavigation={onOpenNavigation} />

        <span className="ml-2 font-display text-lg font-bold text-ink">{variant.title}</span>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <MobileNavControls onOpenNavigation={onOpenNavigation} />

        <div className="hidden min-w-0 items-center gap-1 lg:flex">
          <p className="truncate font-display text-4xl font-bold text-ink">
            {userName ? `Welcome back, ${userName}` : "Welcome back"}
          </p>
          <Image
            src="/icons/wave-hand.svg"
            alt=""
            width={42}
            height={42}
            className="size-[42px] shrink-0"
            unoptimized
          />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <DashboardSwitcher role={role} />

          {session ? (
            <AccountMenu session={session} />
          ) : (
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
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

/**
 * The hamburger and home link that lead the bar on small screens.
 *
 * Both header variants need them, and `lg:hidden` keeps them off desktop where
 * the sidebar already offers a way home - the compact bar adds it a second
 * time, which costs nothing because it is hidden on desktop too.
 */
function MobileNavControls({ onOpenNavigation }: { onOpenNavigation: () => void }) {
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <button
        type="button"
        aria-label="Open dashboard navigation"
        className="flex size-11 items-center justify-center rounded-control border border-border text-ink"
        onClick={onOpenNavigation}
      >
        <FiMenu className="size-5" />
      </button>

      {/* The sidebar's "Go to Landing page" is hidden behind the drawer on small
          screens, so mobile needs its own way home. */}
      <Link
        href={ROUTES.home}
        aria-label="Back to OnTimeTutor home"
        className="flex size-11 items-center justify-center rounded-control border border-border text-ink transition-colors hover:border-brand-300 hover:text-brand-600"
      >
        <HomeIcon className="size-5" />
      </Link>
    </div>
  );
}
