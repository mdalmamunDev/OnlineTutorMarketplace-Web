import type { ReactNode } from "react";
import { OrgOnboardingFrame } from "./org-onboarding-frame";

/**
 * Organization onboarding step 4 shell.
 * Form fields land here when `PUT /organizations/me/onboarding/programs` is wired.
 */
export function OrgProgramsStep(): ReactNode {
  return (
    <OrgOnboardingFrame
      activeStep={4}
      title="Programs & Exams"
      subtitle="Schools add programs and facilities; test centers add the exams they offer."
    >
      <p className="text-sm leading-relaxed text-muted sm:text-base">
        Schools list programs and facilities; test centers list the exams they
        offer.
      </p>
    </OrgOnboardingFrame>
  );
}
