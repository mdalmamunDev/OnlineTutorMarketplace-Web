import type { ReactNode } from "react";
import { SurfaceCard } from "@/components/ui";

interface OnboardingFrameProps {
  /** Progress control rendered above the page title. */
  stepper: ReactNode;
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
 * Shared complete-profile layout: stepper, page title, card, CTA.
 * Role-specific frames supply their own stepper.
 */
export function OnboardingFrame({
  stepper,
  title,
  subtitle,
  children,
  footer,
  wrapInCard = true,
}: OnboardingFrameProps): ReactNode {
  return (
    <main className="relative flex flex-1 flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex w-full max-w-[30rem] flex-col gap-6 sm:max-w-[44rem] sm:gap-8">
        {stepper}
        {title || subtitle ? (
          <div className="mt-3">
            {title ? (
              <h1 className="font-display text-3xl tracking-tight text-ink sm:text-[3rem]">
                {title}
              </h1>
            ) : null}
            {subtitle ? (
              <p className="text-sm text-muted sm:text-base">{subtitle}</p>
            ) : null}
          </div>
        ) : null}
        {wrapInCard ? (
          <SurfaceCard className="px-5 py-6 sm:px-8 sm:py-8">{children}</SurfaceCard>
        ) : (
          children
        )}

        {footer ? <div className="w-full">{footer}</div> : null}
      </div>
    </main>
  );
}
