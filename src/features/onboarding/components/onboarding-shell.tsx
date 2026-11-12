import type { ReactNode } from "react";
import { SurfaceCard } from "@/components/ui";
import { LogoLg } from "@/components/ui/logo";

interface OnboardingShellProps {
  title: string;
  subtitle: string;
  stepLabel: string;
  children?: ReactNode;
}

/** Shared chrome for complete-profile steps. */
export function OnboardingShell({
  title,
  subtitle,
  stepLabel,
  children,
}: OnboardingShellProps): ReactNode {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <SurfaceCard className="w-full max-w-[28rem] px-6 py-8 sm:px-10 sm:py-10">
        <header className="flex flex-col items-center gap-6 text-center">
          <LogoLg priority />
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-brand-600">{stepLabel}</p>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-balance text-muted">{subtitle}</p>
          </div>
        </header>

        {children ? <div className="mt-8">{children}</div> : null}
      </SurfaceCard>
    </main>
  );
}
