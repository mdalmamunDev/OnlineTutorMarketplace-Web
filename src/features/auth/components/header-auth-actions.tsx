"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui";
import { ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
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
      <DesktopLoggedInActions session={session} />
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
        Sign in
      </Link>
      <Link
        href={ROUTES.chooseRole}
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

function DesktopLoggedInActions({ session }: { session: LoggedInAccount }): ReactNode {
  const router = useRouter();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dashboardHref = loginDestination(session);
  const settingsHref = settingsHrefFor(session);
  const switchLabel = switchRoleLabel(session);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: MouseEvent): void {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function handleLogout(): Promise<void> {
    if (loggingOut) {
      return;
    }

    setLoggingOut(true);
    setOpen(false);
    await authService.signOut();
    router.replace(ROUTES.login);
  }

  const menuItems = [
    {
      label: "Home",
      href: ROUTES.home,
      type: "link",
    },
    {
      label: switchLabel,
      href: SWITCH_ROLE_LINK.href,
      type: "link",
    },
    {
      label: "Dashboard",
      href: dashboardHref,
      type: "link",
    },
    {
      label: "Setting",
      href: settingsHref,
      type: "link",
    },
    {
      label: loggingOut ? "Logging out..." : "Log Out",
      type: "button",
    },
  ];

  return (
    <div ref={rootRef} className="relative hidden lg:block">
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "flex items-center gap-1",
          "rounded-full border border-border bg-surface",
          "p-1 pr-1.5",
          "transition-colors hover:border-brand-300",
          open && "border-brand-300",
        )}
      >
        <Image
          src={resolveUploadUrl(session.profileImage)}
          alt=""
          width={40}
          height={40}
          className="size-10 rounded-full object-cover"
          unoptimized
        />
        <ChevronDownIcon
          className={cn("size-5 text-muted transition-transform", open && "rotate-180")}
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Account"
          className={cn(
            "absolute right-0 top-[calc(100%+0.75rem)] z-50",
            "w-40",
            "rounded-card border border-border bg-surface py-4 shadow-card",
          )}
        >
          <ul className="flex flex-col items-center gap-3 text-center text-[0.9375rem] text-ink">
            {menuItems.map((item) => (
              <li key={item.label} role="none" className="w-full">
                {item.type === "link" ? (
                  <Link
                    role="menuitem"
                    href={item.href ?? ROUTES.home}
                    onClick={() => setOpen(false)}
                    className="block transition-colors hover:text-brand-600"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    disabled={loggingOut}
                    onClick={() => void handleLogout()}
                    className="transition-colors hover:text-danger disabled:opacity-60"
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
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
