"use client";

import type { ReactNode } from "react";
import { maxReachableTutorStep, tutorStepRoute, useAuthSession } from "@/features/auth";
import {
  TUTOR_ONBOARDING_STEPS,
  type TutorOnboardingStepId,
} from "../data/tutor-onboarding-steps";
import { OnboardingStepper } from "./onboarding-stepper";

interface TutorOnboardingStepperProps {
  activeStep: TutorOnboardingStepId;
}

/** Horizontal progress stepper — tutor steps stay filled by furthest reach. */
export function TutorOnboardingStepper({
  activeStep,
}: TutorOnboardingStepperProps): ReactNode {
  const { session } = useAuthSession();
  /** Furthest tutor step unlocked; shared steps 1–2 are always behind this. */
  const maxReachable = session ? maxReachableTutorStep(session) : 3;

  return (
    <OnboardingStepper
      steps={TUTOR_ONBOARDING_STEPS}
      activeStep={activeStep}
      maxReachable={maxReachable}
      stepRoute={(stepId) => tutorStepRoute(stepId as TutorOnboardingStepId)}
      ariaLabel="Tutor onboarding progress"
    />
  );
}
