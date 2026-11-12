"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { maxReachableTutorStep, tutorStepRoute, useAuthSession } from "@/features/auth";
import { cn } from "@/lib/utils";
import {
  TUTOR_ONBOARDING_STEPS,
  type TutorOnboardingStepId,
} from "../data/tutor-onboarding-steps";

interface TutorOnboardingStepperProps {
  activeStep: TutorOnboardingStepId;
}

/** Horizontal pill stepper — previous / current-max steps are links. */
export function TutorOnboardingStepper({
  activeStep,
}: TutorOnboardingStepperProps): ReactNode {
  const { session } = useAuthSession();
  const maxReachable = session ? maxReachableTutorStep(session) : 1;

  return (
    <nav aria-label="Tutor onboarding progress" className="w-full">
      <ol className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {TUTOR_ONBOARDING_STEPS.map((step) => {
          const active = step.id === activeStep;
          const href = tutorStepRoute(step.id);
          const clickable =
            href !== null && step.id <= maxReachable && step.id !== activeStep;

          const className = cn(
            "inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors sm:px-5",
            active
              ? "bg-brand-500 text-white shadow-sm"
              : clickable
                ? "border border-border bg-surface text-body hover:border-brand-300 hover:text-brand-700"
                : "border border-border bg-surface text-muted",
          );

          return (
            <li key={step.id}>
              {clickable && href ? (
                <Link href={href} className={className}>
                  {step.label}
                </Link>
              ) : (
                <span
                  aria-current={active ? "step" : undefined}
                  className={className}
                >
                  {step.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
