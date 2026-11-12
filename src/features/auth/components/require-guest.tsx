"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthSession } from "../hooks/use-auth-session";
import { loginDestination } from "../lib/redirect";

interface RequireGuestProps {
  children: ReactNode;
}

/**
 * Blocks auth screens until the session is ready, then sends signed-in users
 * to their dashboard.
 *
 * Used for client-only session checks (tokens live in redux-persist /
 * localStorage, so middleware cannot see them).
 */
export function RequireGuest({ children }: RequireGuestProps): ReactNode {
  const router = useRouter();
  const { isReady, isLoggedIn, session } = useAuthSession();

  useEffect(() => {
    if (!isReady || !isLoggedIn) {
      return;
    }

    router.replace(loginDestination(session));
  }, [isReady, isLoggedIn, session, router]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-muted">
        Checking session…
      </div>
    );
  }

  if (isLoggedIn) {
    return null;
  }

  return children;
}
