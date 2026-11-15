import type { Metadata } from "next";
import { TutorVerificationGate } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Verification",
  description: "Your tutor profile is awaiting review.",
};

/** Route: `/onboarding/tutor/verification` — shown while pending or rejected. */
export default function TutorVerificationOnboardingPage() {
  return <TutorVerificationGate />;
}
