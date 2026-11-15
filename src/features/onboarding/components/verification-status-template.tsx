"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { ROUTES } from "@/config";
import { Button, SurfaceCard } from "@/components/ui";
import { OrgOnboardingFrame } from "./org-onboarding-frame";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

export type VerificationStatusVariant = "tutor" | "organization";

export interface VerificationStatusTemplateProps {
  variant: VerificationStatusVariant;
  /** Optional page heading above the card (frame title). */
  /** Icon circle background / text color classes. */
  iconToneClassName: string;
  /** Optional icon src; defaults to the shared verification mark. */
  iconSrc?: string;
  title: string;
  description: string;
  /** Badge chip background class. */
  badgeToneClassName: string;
  /** Badge status dot class. */
  badgeDotClassName: string;
  /** Badge label text class. */
  badgeLabelClassName: string;
  badgeLabel: string;
  ctaLabel?: string;
}

/**
 * Shared layout for verification hold screens (pending / rejected).
 * Content (copy, tones, badge) is supplied by concrete components.
 */
export function VerificationStatusTemplate({
  variant,
  iconToneClassName,
  iconSrc = "/icons/verification-pending.svg",
  title,
  description,
  badgeToneClassName,
  badgeDotClassName,
  badgeLabelClassName,
  badgeLabel,
  ctaLabel = "Go to Home",
}: VerificationStatusTemplateProps): ReactNode {
  const router = useRouter();

  const card = (
    <SurfaceCard className="flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
      <div
        aria-hidden="true"
        className={[
          "flex size-[4.5rem] items-center justify-center rounded-full",
          iconToneClassName,
        ].join(" ")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static local asset */}
        <img src={iconSrc} alt="" className="size-10" />
      </div>

      <h2 className="mt-8 font-display text-[1.75rem] leading-tight tracking-tight text-ink sm:text-[3rem]">
        {title}
      </h2>

      <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
        {description}
      </p>

      <div
        className={[
          "mt-6 inline-flex items-center gap-2 rounded-[0.875rem] px-4 py-2.5",
          badgeToneClassName,
        ].join(" ")}
      >
        <span
          aria-hidden="true"
          className={["size-2 rounded-full", badgeDotClassName].join(" ")}
        />
        <span className={["text-sm font-medium", badgeLabelClassName].join(" ")}>
          {badgeLabel}
        </span>
      </div>

      <Button
        type="button"
        size="lg"
        className="mt-8 w-full max-w-[25.75rem]"
        onClick={() => {
          router.replace(ROUTES.home as Route);
        }}
      >
        {ctaLabel}
      </Button>
    </SurfaceCard>
  );

  if (variant === "tutor") {
    return (
      <TutorOnboardingFrame
        activeStep={6}
        wrapInCard={false}
      >
        {card}
      </TutorOnboardingFrame>
    );
  }

  return (
    <OrgOnboardingFrame activeStep={5} wrapInCard={false}>
      {card}
    </OrgOnboardingFrame>
  );
}
