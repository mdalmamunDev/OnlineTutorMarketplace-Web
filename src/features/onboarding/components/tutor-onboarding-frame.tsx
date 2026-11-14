import type { ReactNode } from "react";
import type { TutorOnboardingStepId } from "../data/tutor-onboarding-steps";
import { OnboardingFrame } from "./onboarding-frame";
import { TutorOnboardingStepper } from "./tutor-onboarding-stepper";

interface TutorOnboardingFrameProps {
  activeStep: TutorOnboardingStepId;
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
 * Layout from the tutor onboarding mockup: stepper, page title, card, CTA.
 */
export function TutorOnboardingFrame({
  activeStep,
  title,
  subtitle,
  children,
  footer,
  wrapInCard = true,
}: TutorOnboardingFrameProps): ReactNode {
  return (
    <OnboardingFrame
      stepper={<TutorOnboardingStepper activeStep={activeStep} />}
      title={title}
      subtitle={subtitle}
      footer={footer}
      wrapInCard={wrapInCard}
    >
      {children}
    </OnboardingFrame>
  );
}
