import type { ReactNode } from "react";
import type { OrgOnboardingStepId } from "../data/org-onboarding-steps";
import { OnboardingFrame } from "./onboarding-frame";
import { OrgOnboardingStepper } from "./org-onboarding-stepper";

interface OrgOnboardingFrameProps {
  activeStep: OrgOnboardingStepId;
  title?: string;
  subtitle?: string;
  /** Fields inside the white card (or raw content when `wrapInCard` is false). */
  children: ReactNode;
  /** Primary action rendered under the card (e.g. Continue). */
  footer?: ReactNode;
  /** When false, children render without the default SurfaceCard wrapper. */
  wrapInCard?: boolean;
}

/**
 * Organization onboarding layout: shared chrome with org-specific stepper.
 */
export function OrgOnboardingFrame({
  activeStep,
  title,
  subtitle,
  children,
  footer,
  wrapInCard = true,
}: OrgOnboardingFrameProps): ReactNode {
  return (
    <OnboardingFrame
      stepper={<OrgOnboardingStepper activeStep={activeStep} />}
      title={title}
      subtitle={subtitle}
      footer={footer}
      wrapInCard={wrapInCard}
    >
      {children}
    </OnboardingFrame>
  );
}
