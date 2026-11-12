"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ROUTES } from "@/config";
import { useAuthSession } from "../hooks/use-auth-session";

interface RequireAuthProps {
  children: ReactNode;
}

/**
 * Blocks children until auth is ready, then sends guests to `/login`.
 *
 * Used for client-only session checks (tokens live in redux-persist /
 * localStorage, so middleware cannot see them).
 */
export function RequireAuth({ children }: RequireAuthProps): ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const { isReady, isLoggedIn } = useAuthSession();

  useEffect(() => {
    if (!isReady || isLoggedIn) {
      return;
    }

    const next = pathname && pathname !== ROUTES.login ? pathname : undefined;
    const href = next
      ? `${ROUTES.login}?next=${encodeURIComponent(next)}`
      : ROUTES.login;

    router.replace(href);
  }, [isReady, isLoggedIn, pathname, router]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-muted">
        Checking session…
      </div>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  return children;
}
