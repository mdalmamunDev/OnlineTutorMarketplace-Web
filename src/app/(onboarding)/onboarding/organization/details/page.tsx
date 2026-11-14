import type { Metadata } from "next";
import { OrgDetailsForm } from "@/features/onboarding";

export const metadata: Metadata = {
  title: "Organization details",
  description: "Add your school or test center details to continue.",
};

/** Route: `/onboarding/organization/details` — Backend `PUT /organizations/me/onboarding/details`. */
export default function OrganizationDetailsOnboardingPage() {
  return <OrgDetailsForm />;
}
