import type { Metadata } from "next";
import { OnboardingShell } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Programs and exams",
  description: "Add school programs or test-center exams to finish setup.",
};

/** Route: `/onboarding/organization/programs` — Backend `PUT /organizations/me/onboarding/programs`. */
export default function OrganizationProgramsOnboardingPage() {
  return (
    <OnboardingShell
      stepLabel="Organisation profile · Step 2 of 2"
      title="Programs and exams"
      subtitle="Schools add programs and facilities; test centers add the exams they offer."
    />
  );
}
