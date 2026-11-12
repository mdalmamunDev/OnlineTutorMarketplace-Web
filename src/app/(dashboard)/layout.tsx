import type { ReactNode } from "react";
import { RequireAuth, RequireOnboardingComplete } from "@/features/auth";

/** Every `/dashboard` route requires a signed-in, onboarding-complete session. */
export default function DashboardGroupLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth>
      <RequireOnboardingComplete>{children}</RequireOnboardingComplete>
    </RequireAuth>
  );
}
