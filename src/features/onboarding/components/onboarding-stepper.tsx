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

/** Marker diameter (`size-8`) — track runs center-to-center across the row. */
const MARKER_REM = 2;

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
  const lastIndex = Math.max(totalSteps - 1, 1);
  const progressIndex = Math.min(Math.max(progressStep - 1, 0), lastIndex);

  return (
    <nav aria-label={ariaLabel} className="relative w-full">
      {/*
        Full width: first marker flush left, last flush right, equal gaps.
        Track is inset by half a marker so it meets each circle center.
      */}
      <div className="relative h-8 w-full">
        <div
          aria-hidden
          className="absolute top-1/2 right-4 left-4 h-0.5 -translate-y-1/2 bg-border"
        />
        <div
          aria-hidden
          className="absolute top-1/2 left-4 h-0.5 -translate-y-1/2 bg-brand-500"
          style={{
            width:
              progressIndex === 0
                ? "0px"
                : `calc((100% - ${MARKER_REM}rem) * ${progressIndex / lastIndex})`,
          }}
        />

        {steps.map((step, index) => {
          const active = step.id === activeStep;
          const completed = step.id < progressStep;
          const reached = step.id <= progressStep;
          const href = stepRoute(step.id);
          const clickable =
            href !== null && step.id <= maxReachable && step.id !== activeStep;

          const markerClass = cn(
            "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
            reached
              ? "bg-brand-500 text-white shadow-sm"
              : "border-2 border-border bg-surface text-muted",
            active && "ring-4 ring-brand-100",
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
            <div
              key={step.id}
              className="absolute top-0"
              style={{
                left: `calc(${index} * (100% - ${MARKER_REM}rem) / ${lastIndex})`,
              }}
            >
              {clickable && href ? (
                <Link
                  href={href}
                  className="relative z-10 block rounded-full outline-offset-4 transition-opacity hover:opacity-90"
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
            </div>
          );
        })}
      </div>

      <ol className="mt-2 flex w-full">
        {steps.map((step, index) => {
          const active = step.id === activeStep;
          const reached = step.id <= progressStep;
          const isFirst = index === 0;
          const isLast = index === totalSteps - 1;

          return (
            <li
              key={step.id}
              className={cn(
                "min-w-0 flex-1 text-xs font-medium sm:text-sm",
                isFirst ? "text-left" : isLast ? "text-right" : "text-center",
                active ? "text-brand-700" : reached ? "text-body" : "text-muted",
              )}
            >
              {step.label}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
