import type { ReactNode } from "react";
import { RequireAuth, RequireCurrentOnboardingStep } from "@/features/auth";

/** Complete-profile screens: signed-in only, forced onto the first incomplete step. */
export default function OnboardingGroupLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <RequireCurrentOnboardingStep>{children}</RequireCurrentOnboardingStep>
    </RequireAuth>
  );
}
