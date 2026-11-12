import type { Metadata } from "next";
import { TutorIntroForm } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Tutor intro",
  description: "Add your intro video and about section to continue.",
};

/** Route: `/onboarding/tutor/intro` — Backend `PUT /tutors/me/onboarding/intro`. */
export default function TutorIntroOnboardingPage() {
  return <TutorIntroForm />;
}
