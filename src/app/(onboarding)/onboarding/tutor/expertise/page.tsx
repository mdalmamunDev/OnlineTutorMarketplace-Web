import type { Metadata } from "next";
import { OnboardingShell } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Tutor expertise",
  description: "Tell us your subjects, exams, and teaching experience.",
};

/** Route: `/onboarding/tutor/expertise` — Backend `PUT /tutors/me/onboarding/expertise`. */
export default function TutorExpertiseOnboardingPage() {
  return (
    <OnboardingShell
      stepLabel="Tutor profile · Step 2 of 3"
      title="Your expertise"
      subtitle="Choose subjects, exams, teaching mode, and experience to finish this step."
    />
  );
}
