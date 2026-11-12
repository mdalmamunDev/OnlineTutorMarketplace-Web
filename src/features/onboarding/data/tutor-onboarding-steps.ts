/** Full signup → tutor complete-profile progress (shared + tutor steps). */
export const TUTOR_ONBOARDING_STEPS = [
  { id: 1, label: "Register" },
  { id: 2, label: "Email" },
  { id: 3, label: "Profile" },
  { id: 4, label: "Expertise" },
  { id: 5, label: "Services" },
  { id: 6, label: "Verification" },
] as const;

export type TutorOnboardingStepId = (typeof TUTOR_ONBOARDING_STEPS)[number]["id"];
