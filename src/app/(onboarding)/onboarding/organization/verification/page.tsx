import type { Metadata } from "next";
import { OrgVerificationPending } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Verification",
  description: "Your organisation profile is pending review.",
};

/** Route: `/onboarding/organization/verification` — shown while `verificationStatus` is pending. */
export default function OrganizationVerificationOnboardingPage() {
  return <OrgVerificationPending />;
}
