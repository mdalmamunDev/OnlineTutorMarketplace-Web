"use client";

import type { ReactNode } from "react";
import { maxReachableOrgStep, orgStepRoute, useAuthSession } from "@/features/auth";
import {
  ORG_ONBOARDING_STEPS,
  type OrgOnboardingStepId,
} from "../data/org-onboarding-steps";
import { OnboardingStepper } from "./onboarding-stepper";

interface OrgOnboardingStepperProps {
  activeStep: OrgOnboardingStepId;
}

/** Horizontal progress stepper — org steps stay filled by furthest reach. */
export function OrgOnboardingStepper({
  activeStep,
}: OrgOnboardingStepperProps): ReactNode {
  const { session } = useAuthSession();
  /** Furthest org step unlocked; shared steps 1–2 are always behind this. */
  const maxReachable = session ? maxReachableOrgStep(session) : 3;

  return (
    <OnboardingStepper
      steps={ORG_ONBOARDING_STEPS}
      activeStep={activeStep}
      maxReachable={maxReachable}
      stepRoute={(stepId) => orgStepRoute(stepId as OrgOnboardingStepId)}
      ariaLabel="Organization onboarding progress"
    />
  );
}
