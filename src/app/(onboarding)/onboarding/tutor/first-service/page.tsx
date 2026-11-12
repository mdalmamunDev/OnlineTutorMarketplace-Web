import type { Metadata } from "next";
import { OnboardingShell } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Create your first service",
  description: "Add your first bookable tutoring service to finish setup.",
};

/** Route: `/onboarding/tutor/first-service` — Backend tutor services create. */
export default function TutorFirstServiceOnboardingPage() {
  return (
    <OnboardingShell
      stepLabel="Tutor profile · Step 3 of 3"
      title="Create your first service"
      subtitle="List at least one bookable service so students can book you."
    />
  );
}
