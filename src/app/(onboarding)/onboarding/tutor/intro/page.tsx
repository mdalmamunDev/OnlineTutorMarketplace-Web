import type { Metadata } from "next";
import { OnboardingShell, TutorIntroForm } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Tutor intro",
  description: "Add your intro video and about section to continue.",
};

/** Route: `/onboarding/tutor/intro` — Backend `PUT /tutors/me/onboarding/intro`. */
export default function TutorIntroOnboardingPage() {
  return (
    <OnboardingShell
      stepLabel="Tutor profile · Step 1 of 3"
      title="Introduce yourself"
      subtitle="Add a short about section and intro video so students know who you are."
    >
      <TutorIntroForm />
    </OnboardingShell>
  );
}
