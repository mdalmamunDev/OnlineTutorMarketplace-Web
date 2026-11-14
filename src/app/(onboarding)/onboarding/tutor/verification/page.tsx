import type { Metadata } from "next";
import { TutorVerificationPending } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Verification",
  description: "Your tutor profile is pending review.",
};

/** Route: `/onboarding/tutor/verification` — shown while `verificationStatus` is pending. */
export default function TutorVerificationOnboardingPage() {
  return <TutorVerificationPending />;
}
