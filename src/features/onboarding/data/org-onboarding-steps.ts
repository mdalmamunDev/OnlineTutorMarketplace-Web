/** Full signup → organization complete-profile progress (shared + org steps). */
export const ORG_ONBOARDING_STEPS = [
  { id: 1, label: "Register" },
  { id: 2, label: "Email" },
  { id: 3, label: "Organization Details" },
  { id: 4, label: "Programs & Exams" },
  { id: 5, label: "Verification" },
] as const;

export type OrgOnboardingStepId = (typeof ORG_ONBOARDING_STEPS)[number]["id"];
