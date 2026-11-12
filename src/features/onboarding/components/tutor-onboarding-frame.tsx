import type { ReactNode } from "react";
import { SurfaceCard } from "@/components/ui";
import type { TutorOnboardingStepId } from "../data/tutor-onboarding-steps";
import { TutorOnboardingStepper } from "./tutor-onboarding-stepper";

interface TutorOnboardingFrameProps {
  activeStep: TutorOnboardingStepId;
  title: string;
  subtitle: string;
  /** Fields inside the white card. */
  children: ReactNode;
  /** Primary action rendered under the card (e.g. Continue). */
  footer?: ReactNode;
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
}: TutorOnboardingFrameProps): ReactNode {
  return (
    <main className="relative flex flex-1 flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex w-full max-w-[44rem] flex-col gap-6 sm:gap-8">
        <TutorOnboardingStepper activeStep={activeStep} />
        <div className="">
          <h1 className="font-display text-3xltracking-tight text-ink sm:text-[3rem]">
            {title}
          </h1>
          <p className="text-sm text-muted sm:text-base">{subtitle}</p>
        </div>
        <SurfaceCard className="px-5 py-6 sm:px-8 sm:py-8">{children}</SurfaceCard>

        {footer ? <div className="w-full">{footer}</div> : null}
      </div>
    </main>
  );
}
