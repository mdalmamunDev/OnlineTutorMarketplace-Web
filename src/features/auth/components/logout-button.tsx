"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { FiLogOut } from "react-icons/fi";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import { authService } from "../services/auth.service";

interface LogoutButtonProps {
  /** Called after the session is cleared (e.g. close the mobile drawer). */
  onLoggedOut?: () => void;
  className?: string;
}

/**
 * Sidebar / chrome control that revokes the refresh token and returns home.
 */
export function LogoutButton({ onLoggedOut, className }: LogoutButtonProps): ReactNode {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function handleLogout(): Promise<void> {
    if (pending) {
      return;
    }

    setPending(true);
    await authService.signOut();
    onLoggedOut?.();
    router.replace(ROUTES.login);
  }

  return (
    <button
      type="button"
      onClick={() => {
        void handleLogout();
      }}
      disabled={pending}
      className={cn(
        "flex min-h-11 w-full items-center gap-3 rounded-tile px-4 text-[0.9375rem] transition-colors",
        "text-muted hover:bg-danger-soft hover:text-danger",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      <FiLogOut className="size-5 shrink-0" aria-hidden="true" />
      <span>{pending ? "Logging out..." : "Log out"}</span>
    </button>
  );
}
