"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui";
import { ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { cn } from "@/lib/utils";
import { useAuthSession } from "../hooks/use-auth-session";
import { loginDestination } from "../lib/redirect";

export type HeaderAuthPlacement = "desktop" | "mobile";

interface HeaderAuthActionsProps {
  placement: HeaderAuthPlacement;
}

/**
 * Marketing-header account controls.
 *
 * Logged in → same switch-role + avatar / dashboard affordances as before.
 * Logged out → Sign in + Sign up.
 */
export function HeaderAuthActions({ placement }: HeaderAuthActionsProps): ReactNode {
  const { session, isReady, isLoggedIn } = useAuthSession();

  if (!isReady) {
    return placement === "desktop" ? <DesktopAuthSkeleton /> : null;
  }

  if (isLoggedIn && session) {
    return placement === "desktop" ? (
      <DesktopLoggedInActions dashboardHref={loginDestination(session)} />
    ) : (
      <MobileLoggedInItem dashboardHref={loginDestination(session)} />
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
        Sign in
      </Link>
      <Link
        href={ROUTES.register}
        className={buttonStyles({
          variant: "primary",
          size: "sm",
          className: "px-4 xl:px-5",
        })}
      >
        Sign up
      </Link>
    </div>
  );
}

function DesktopLoggedInActions({ dashboardHref }: { dashboardHref: string }): ReactNode {
  return (
    <>
      <Link
        href={SWITCH_ROLE_LINK.href}
        className={cn(
          "items-center gap-2 whitespace-nowrap",
          "text-sm xl:text-[0.9375rem]",
          "transition-colors hover:text-brand-700",
          "hidden sm:flex",
          "lg:flex",
        )}
      >
        <Image
          src="/icons/user-switch.svg"
          alt=""
          width={26}
          height={26}
          className="size-6 xl:size-[26px]"
        />

        <span className="hidden md:inline">{SWITCH_ROLE_LINK.label}</span>
      </Link>

      <Link
        href={dashboardHref}
        aria-label="Open dashboard"
        className={cn(
          "hidden lg:flex",
          "items-center gap-1",
          "rounded-full border border-border bg-surface",
          "p-1 pr-1.5",
          "transition-colors hover:border-brand-300",
        )}
      >
        <Image
          src="/images/home/avatar-student.jpg"
          alt=""
          width={40}
          height={40}
          className="size-10 rounded-full object-cover"
        />

        <ChevronDownIcon className="size-5 text-muted" />
      </Link>
    </>
  );
}

function MobileGuestItems(): ReactNode {
  return (
    <>
      <li className="border-t border-border pt-1">
        <Link
          href={ROUTES.login}
          className="block rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600 sm:py-3 sm:text-base"
        >
          Sign in
        </Link>
      </li>
      <li>
        <Link
          href={ROUTES.register}
          className="block rounded-control px-3 py-2.5 text-sm font-semibold text-brand-600 transition-colors hover:bg-surface-muted sm:py-3 sm:text-base"
        >
          Sign up
        </Link>
      </li>
    </>
  );
}

function MobileLoggedInItem({ dashboardHref }: { dashboardHref: string }): ReactNode {
  return (
    <>
      <li className="mt-1 border-t border-border pt-1 sm:hidden">
        <Link
          href={SWITCH_ROLE_LINK.href}
          className="flex items-center gap-2 rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600"
        >
          <Image
            src="/icons/user-switch.svg"
            alt=""
            width={24}
            height={24}
            className="size-6"
          />

          {SWITCH_ROLE_LINK.label}
        </Link>
      </li>

      <li className="border-t border-border pt-1">
        <Link
          href={dashboardHref}
          className="flex items-center gap-3 rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600"
        >
          <Image
            src="/images/home/avatar-student.jpg"
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-full object-cover"
          />

          <span>Dashboard</span>
        </Link>
      </li>
    </>
  );
}
