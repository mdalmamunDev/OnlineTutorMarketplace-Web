"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { buttonStyles } from "@/components/ui";
import { ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { cn } from "@/lib/utils";
import { AccountMenu } from "./account-menu";
import { useAuthSession } from "../hooks/use-auth-session";
import { loginDestination } from "../lib/redirect";
import { authService } from "../services/auth.service";
import type { LoggedInAccount } from "../types";

export type HeaderAuthPlacement = "desktop" | "mobile";

interface HeaderAuthActionsProps {
  placement: HeaderAuthPlacement;
}

/**
 * Marketing-header account controls.
 *
 * Logged in → avatar menu (Home / Switch role / Dashboard / Setting / Log out).
 * Logged out → Sign in + Sign up.
 */
export function HeaderAuthActions({ placement }: HeaderAuthActionsProps): ReactNode {
  const { session, isReady, isLoggedIn } = useAuthSession();

  if (!isReady) {
    return placement === "desktop" ? <DesktopAuthSkeleton /> : null;
  }

  if (isLoggedIn && session) {
    return placement === "desktop" ? (
      <AccountMenu session={session} className="hidden lg:block" />
    ) : (
      <MobileLoggedInItems session={session} />
    );
  }

  return placement === "desktop" ? <DesktopGuestActions /> : <MobileGuestItems />;
}

function DesktopAuthSkeleton(): ReactNode {
  return (
    <div
      aria-hidden
      className="hidden h-10 w-[11.5rem] animate-pulse rounded-full bg-surface-muted lg:block"
    />
  );
}

function DesktopGuestActions(): ReactNode {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Link
        href={ROUTES.login}
        className={buttonStyles({
          variant: "ghost",
          size: "sm",
          className: "hidden sm:inline-flex px-3 xl:px-4",
        })}
      >
        Log In
      </Link>
      <Link
        href={ROUTES.chooseRole}
        className={buttonStyles({
          variant: "primary",
          size: "sm",
          className: "px-4 xl:px-5",
        })}
      >
        Sign Up Free
      </Link>
    </div>
  );
}

function MobileGuestItems(): ReactNode {
  return (
    <>
      {/* <li className="border-t border-border pt-1">
        <Link
          href={ROUTES.login}
          className="block rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600 sm:py-3 sm:text-base"
        >
          Sign in
        </Link>
      </li>
      <li>
        <Link
          href={ROUTES.chooseRole}
          className="block rounded-control px-3 py-2.5 text-sm font-semibold text-brand-600 transition-colors hover:bg-surface-muted sm:py-3 sm:text-base"
        >
          Sign up
        </Link>
      </li> */}
    </>
  );
}

function MobileLoggedInItems({ session }: { session: LoggedInAccount }): ReactNode {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const dashboardHref = loginDestination(session);
  const settingsHref = settingsHrefFor(session);
  const switchLabel = switchRoleLabel(session);

  async function handleLogout(): Promise<void> {
    if (loggingOut) {
      return;
    }

    setLoggingOut(true);
    await authService.signOut();
    router.replace(ROUTES.login);
  }

  const itemClass =
    "block rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600 sm:py-3 sm:text-base";

  return (
    <>
      <li className="border-t border-border pt-1">
        <Link href={ROUTES.home} className={itemClass}>
          Home
        </Link>
      </li>
      <li>
        <Link href={SWITCH_ROLE_LINK.href} className={itemClass}>
          {switchLabel}
        </Link>
      </li>
      <li>
        <Link href={dashboardHref} className={itemClass}>
          Dashboard
        </Link>
      </li>
      <li>
        <Link href={settingsHref} className={itemClass}>
          Setting
        </Link>
      </li>
      <li>
        <button
          type="button"
          disabled={loggingOut}
          onClick={() => {
            void handleLogout();
          }}
          className={cn(itemClass, "w-full text-left hover:text-danger disabled:opacity-60")}
        >
          {loggingOut ? "Logging out..." : "Log Out"}
        </button>
      </li>
    </>
  );
}

/** Prefer the opposite marketplace role label, matching the header mockup. */
function switchRoleLabel(session: LoggedInAccount): string {
  if (session.roles.includes("tutor") && !session.roles.includes("student")) {
    return "Switch to Student";
  }

  if (session.roles.includes("student")) {
    return "Switch to Tutor";
  }

  return SWITCH_ROLE_LINK.label;
}

function settingsHrefFor(session: LoggedInAccount): string {
  const destination = loginDestination(session);

  if (destination.includes("/student")) {
    return ROUTES.dashboardSection("student", "profile");
  }

  if (destination.includes("/tutor")) {
    return ROUTES.dashboardSection("tutor", "settings");
  }

  if (destination.includes("/test-center")) {
    return ROUTES.dashboardSection("test-center", "settings");
  }

  return destination;
}
