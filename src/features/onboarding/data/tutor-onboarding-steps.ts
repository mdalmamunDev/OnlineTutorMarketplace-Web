/** Product mockup stepper for tutor complete-profile. */
export const TUTOR_ONBOARDING_STEPS = [
  { id: 1, label: "1. Profile" },
  { id: 2, label: "2. Expertise" },
  { id: 3, label: "3. Services & Availability" },
  { id: 4, label: "4. Verification" },
] as const;

export type TutorOnboardingStepId = (typeof TUTOR_ONBOARDING_STEPS)[number]["id"];
