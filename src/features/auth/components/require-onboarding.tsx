"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthSession } from "../hooks/use-auth-session";
import { isOnboardingPath, nextOnboardingStep, onboardingRoute } from "../lib/onboarding";
import { postAuthDestination } from "../lib/redirect";

interface RequireOnboardingCompleteProps {
  children: ReactNode;
}

/**
 * Dashboard gate: signed-in tutors / organisations with incomplete profile
 * flags are sent to the matching complete-profile step instead of the shell.
 */
export function RequireOnboardingComplete({
  children,
}: RequireOnboardingCompleteProps): ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const { isReady, isLoggedIn, session } = useAuthSession();

  useEffect(() => {
    if (!isReady || !isLoggedIn || !session) {
      return;
    }

    const destination = postAuthDestination(session);
    if (isOnboardingPath(destination) && destination !== pathname) {
      router.replace(destination);
    }
  }, [isReady, isLoggedIn, session, pathname, router]);

  if (!isReady || !isLoggedIn || !session) {
    return children;
  }

  if (isOnboardingPath(postAuthDestination(session))) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-muted">
        Continuing profile setup…
      </div>
    );
  }

  return children;
}

interface RequireCurrentOnboardingStepProps {
  children: ReactNode;
}

/**
 * Onboarding gate: keeps the user on the first incomplete step, or sends them
 * to the dashboard once every required flag is true.
 */
export function RequireCurrentOnboardingStep({
  children,
}: RequireCurrentOnboardingStepProps): ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const { isReady, isLoggedIn, session } = useAuthSession();

  useEffect(() => {
    if (!isReady || !isLoggedIn || !session) {
      return;
    }

    const step = nextOnboardingStep(session);
    if (!step) {
      router.replace(postAuthDestination(session));
      return;
    }

    const expected = onboardingRoute(step);
    if (expected !== pathname) {
      router.replace(expected);
    }
  }, [isReady, isLoggedIn, session, pathname, router]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-muted">
        Checking session…
      </div>
    );
  }

  if (!isLoggedIn || !session) {
    return null;
  }

  const step = nextOnboardingStep(session);
  if (!step || onboardingRoute(step) !== pathname) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page text-sm text-muted">
        Continuing profile setup…
      </div>
    );
  }

  return children;
}
