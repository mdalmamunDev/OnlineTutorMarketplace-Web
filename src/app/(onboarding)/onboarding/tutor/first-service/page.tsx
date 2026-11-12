import type { Metadata } from "next";
import { TutorServiceForm } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Services & Availability",
  description: "Add your first bookable tutoring service and weekly availability.",
};

/** Route: `/onboarding/tutor/first-service` — service create + availability. */
export default function TutorFirstServiceOnboardingPage() {
  return <TutorServiceForm />;
}
