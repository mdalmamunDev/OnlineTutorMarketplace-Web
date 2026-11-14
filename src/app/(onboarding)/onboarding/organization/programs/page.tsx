import type { Metadata } from "next";
import { OrgProgramsStep } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Programs and exams",
  description: "Add school programs or test-center exams to finish setup.",
};

/** Route: `/onboarding/organization/programs` — Backend `PUT /organizations/me/onboarding/programs`. */
export default function OrganizationProgramsOnboardingPage() {
  return <OrgProgramsStep />;
}
