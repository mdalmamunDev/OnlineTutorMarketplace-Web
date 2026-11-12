import type { Metadata } from "next";
import { TutorExpertiseForm } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Tutor expertise",
  description: "Tell us your subjects, exams, and teaching experience.",
};

/** Route: `/onboarding/tutor/expertise` — Backend `PUT /tutors/me/onboarding/expertise`. */
export default function TutorExpertiseOnboardingPage() {
  return <TutorExpertiseForm />;
}
