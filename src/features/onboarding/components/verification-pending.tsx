"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import {
  authService,
  nextOnboardingStep,
  onboardingRoute,
  postAuthDestination,
} from "@/features/auth";
import { AlertCircleIcon } from "@/components/icons";
import { Button, Spinner, SurfaceCard } from "@/components/ui";
import { OrgOnboardingFrame } from "./org-onboarding-frame";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

export interface VerificationPendingProps {
  /** Which onboarding stepper / frame to use. */
  variant: "tutor" | "organization";
  /** Body copy under “Application Submitted!”. */
  description: string;
  /** Optional page heading above the card. */
  pageTitle?: string;
}

/**
 * Shared pending-verification gate for tutor and organization onboarding.
 * Only copy / stepper differ by variant.
 */
export function VerificationPending({
  variant,
  description,
  pageTitle,
}: VerificationPendingProps): ReactNode {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stillPending, setStillPending] = useState(false);

  async function handleGoToDashboard() {
    setIsChecking(true);
    setError(null);
    setStillPending(false);

    const profile = await authService.fetchProfile({ force: true });
    setIsChecking(false);

    if (!profile.ok) {
      setError(profile.error.message);
      return;
    }

    const step = nextOnboardingStep(profile.data);
    if (step) {
      if (step.step === "verification") {
        setStillPending(true);
        return;
      }
      router.replace(onboardingRoute(step) as Route);
      return;
    }

    router.replace(postAuthDestination(profile.data) as Route);
  }

  const card = (
    <SurfaceCard className="flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
      <div
        aria-hidden="true"
        className="flex size-[4.5rem] items-center justify-center rounded-full bg-amber-500/14 text-amber-500"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static local asset */}
        <img src="/icons/verification-pending.svg" alt="" className="size-10" />
      </div>

      <h2 className="mt-8 font-display text-[1.75rem] leading-tight tracking-tight text-ink sm:text-[3rem]">
        Application Submitted!
      </h2>

      <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
        {description}
      </p>

      <div className="mt-6 inline-flex items-center gap-2 rounded-[0.875rem] bg-amber-500/12 px-4 py-2.5">
        <span aria-hidden="true" className="size-2 rounded-full bg-amber-500" />
        <span className="text-sm font-medium text-amber-500">
          Pending Verification
        </span>
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-6 flex w-full max-w-md items-start gap-3 rounded-control border border-danger/30 bg-danger-soft p-4 text-left text-sm text-danger"
        >
          <AlertCircleIcon className="mt-0.5 size-5 shrink-0" />
          <p className="leading-relaxed">{error}</p>
        </div>
      ) : null}

      {stillPending ? (
        <p
          role="status"
          className="mt-6 max-w-md text-sm leading-relaxed text-muted"
        >
          Still under review — you&apos;ll reach the dashboard once you&apos;re
          approved.
        </p>
      ) : null}

      <Button
        type="button"
        size="lg"
        className="mt-8 w-full max-w-[25.75rem]"
        disabled={isChecking}
        onClick={() => {
          void handleGoToDashboard();
        }}
      >
        {isChecking ? (
          <>
            <Spinner className="text-white" label="Checking verification status" />
            Checking…
          </>
        ) : (
          "Go to Dashboard"
        )}
      </Button>
    </SurfaceCard>
  );

  if (variant === "tutor") {
    return (
      <TutorOnboardingFrame
        activeStep={6}
        title={pageTitle}
        wrapInCard={false}
      >
        {card}
      </TutorOnboardingFrame>
    );
  }

  return (
    <OrgOnboardingFrame
      activeStep={5}
      title={pageTitle}
      wrapInCard={false}
    >
      {card}
    </OrgOnboardingFrame>
  );
}
