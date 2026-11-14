"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import type { Route } from "next";
import { cn } from "@/lib/utils";
import { IoCheckmarkSharp } from "react-icons/io5";

export interface OnboardingStepperItem {
  id: number;
  label: string;
}

interface OnboardingStepperProps {
  steps: readonly OnboardingStepperItem[];
  activeStep: number;
  /** Furthest step unlocked for fill + back-nav links. */
  maxReachable: number;
  /**
   * Route for a clickable tab. Return `null` for non-linked steps
   * (e.g. shared Register / Email).
   */
  stepRoute: (stepId: number) => Route | null;
  ariaLabel: string;
}

/** Horizontal progress stepper shared by tutor and organization onboarding. */
export function OnboardingStepper({
  steps,
  activeStep,
  maxReachable,
  stepRoute,
  ariaLabel,
}: OnboardingStepperProps): ReactNode {
  /** Furthest filled step — line reaches this marker, never past it. */
  const progressStep = Math.max(activeStep, maxReachable);
  const totalSteps = steps.length;

  return (
    <nav aria-label={ariaLabel} className="relative w-full">
      <ol className="relative flex w-full">
        {steps.map((step, index) => {
          const active = step.id === activeStep;
          const completed = step.id < progressStep;
          const reached = step.id <= progressStep;
          const href = stepRoute(step.id);
          const clickable =
            href !== null && step.id <= maxReachable && step.id !== activeStep;
          const isFirst = index === 0;
          const isLast = index === totalSteps - 1;
          /** Incoming segment: filled once this step is reached. */
          const fillLeft = !isFirst && step.id <= progressStep;
          /** Outgoing segment: filled only after this step is passed. */
          const fillRight = !isLast && step.id < progressStep;

          const markerClass = cn(
            "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
            reached
              ? "bg-brand-500 text-white shadow-sm"
              : "border-2 border-border bg-surface text-muted",
            active && "ring-4 ring-brand-100",
          );

          const labelClass = cn(
            "mt-2 text-xs font-medium sm:text-sm",
            isFirst ? "text-left" : isLast ? "text-right" : "text-center",
            active ? "text-brand-700" : reached ? "text-body" : "text-muted",
          );

          const marker = (
            <span className={markerClass}>
              {completed && !active ? (
                <IoCheckmarkSharp className="size-4" />
              ) : (
                step.id
              )}
            </span>
          );

          return (
            <li key={step.id} className="flex min-w-0 flex-1 flex-col">
              <div className="flex w-full items-center">
                {isFirst ? null : (
                  <div
                    aria-hidden
                    className={cn(
                      "h-0.5 min-w-0 flex-1",
                      fillLeft ? "bg-brand-500" : "bg-border",
                    )}
                  />
                )}

                {clickable && href ? (
                  <Link
                    href={href}
                    className="relative z-10 rounded-full outline-offset-4 transition-opacity hover:opacity-90"
                  >
                    {marker}
                  </Link>
                ) : (
                  <div
                    aria-current={active ? "step" : undefined}
                    className="relative z-10"
                  >
                    {marker}
                  </div>
                )}

                {isLast ? null : (
                  <div
                    aria-hidden
                    className={cn(
                      "h-0.5 min-w-0 flex-1",
                      fillRight ? "bg-brand-500" : "bg-border",
                    )}
                  />
                )}
              </div>

              <span className={labelClass}>{step.label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

