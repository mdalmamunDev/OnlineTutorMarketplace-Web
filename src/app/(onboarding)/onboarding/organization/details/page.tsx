import type { Metadata } from "next";
import { OnboardingShell } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Organisation details",
  description: "Add your school or test center details to continue.",
};

/** Route: `/onboarding/organization/details` — Backend `PUT /organizations/me/onboarding/details`. */
export default function OrganizationDetailsOnboardingPage() {
  return (
    <OnboardingShell
      stepLabel="Organisation profile · Step 1 of 2"
      title="Organisation details"
      subtitle="Share your location, contact details, and a short description."
    />
  );
}
