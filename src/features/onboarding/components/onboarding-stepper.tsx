"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import type { Route } from "next";
import { cn } from "@/lib/utils";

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

/** Horizontal progress stepper shared by tutor and organisation onboarding. */
export function OnboardingStepper({
  steps,
  activeStep,
  maxReachable,
  stepRoute,
  ariaLabel,
}: OnboardingStepperProps): ReactNode {
  const progressStep = Math.max(activeStep, maxReachable);
  const totalSteps = steps.length;
  const progressRatio =
    totalSteps > 1 ? (progressStep - 1) / (totalSteps - 1) : 0;

  return (
    <nav aria-label={ariaLabel} className="relative w-full">
      <div
        aria-hidden
        className="absolute top-4 right-4 left-4 h-0.5 bg-border"
      />
      <div
        aria-hidden
        className="absolute top-4 left-4 h-0.5 bg-brand-500 transition-[width] duration-300 ease-out"
        style={{ width: `calc((100% - 2rem) * ${progressRatio})` }}
      />

      <ol className="relative flex w-full justify-between">
        {steps.map((step, index) => {
          const active = step.id === activeStep;
          const completed = step.id < progressStep;
          const reached = step.id <= progressStep;
          const href = stepRoute(step.id);
          const clickable =
            href !== null && step.id <= maxReachable && step.id !== activeStep;
          const isFirst = index === 0;
          const isLast = index === totalSteps - 1;

          const markerClass = cn(
            "relative z-10 flex size-8 items-center justify-center rounded-full text-sm font-semibold transition-colors",
            reached
              ? "bg-brand-500 text-white shadow-sm"
              : "border-2 border-border bg-surface text-muted",
            active && "ring-4 ring-brand-100",
          );

          const labelClass = cn(
            "mt-2 max-w-[4.5rem] text-xs font-medium sm:max-w-none sm:text-sm",
            isFirst ? "text-left" : isLast ? "text-right" : "text-center",
            active ? "text-brand-700" : reached ? "text-body" : "text-muted",
          );

          const alignClass = isFirst
            ? "items-start"
            : isLast
              ? "items-end"
              : "items-center";

          const content = (
            <>
              <span className={markerClass}>
                {completed && !active ? (
                  <CheckIcon className="size-4" />
                ) : (
                  step.id
                )}
              </span>
              <span className={labelClass}>{step.label}</span>
            </>
          );

          return (
            <li key={step.id} className={cn("flex flex-col", alignClass)}>
              {clickable && href ? (
                <Link
                  href={href}
                  className={cn(
                    "relative z-10 flex flex-col rounded-tile outline-offset-4 transition-opacity hover:opacity-90",
                    alignClass,
                  )}
                >
                  {content}
                </Link>
              ) : (
                <div
                  aria-current={active ? "step" : undefined}
                  className={cn("relative z-10 flex flex-col", alignClass)}
                >
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function CheckIcon({ className }: { className: string }): ReactNode {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
