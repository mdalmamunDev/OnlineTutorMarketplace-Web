"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronDownIcon } from "@/components/icons";
import { ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { loginDestination } from "../lib/redirect";
import { authService } from "../services/auth.service";
import type { LoggedInAccount } from "../types";

interface AccountMenuProps {
  session: LoggedInAccount;
  className?: string;
}

/**
 * Avatar trigger + account dropdown (Home / Switch role / Dashboard / Setting / Log out).
 */
export function AccountMenu({ session, className }: AccountMenuProps): ReactNode {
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
      type: "link" as const,
    },
    {
      label: switchLabel,
      href: SWITCH_ROLE_LINK.href,
      type: "link" as const,
    },
    {
      label: "Dashboard",
      href: dashboardHref,
      type: "link" as const,
    },
    {
      label: "Setting",
      href: settingsHref,
      type: "link" as const,
    },
    {
      label: loggingOut ? "Logging out..." : "Log Out",
      type: "button" as const,
    },
  ];

  return (
    <div ref={rootRef} className={cn("relative", className)}>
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
