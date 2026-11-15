import type { Metadata } from "next";
import { OrgVerificationGate } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Verification",
  description: "Your organization profile is awaiting review.",
};

/** Route: `/onboarding/organization/verification` — shown while pending or rejected. */
export default function OrganizationVerificationOnboardingPage() {
  return <OrgVerificationGate />;
}
