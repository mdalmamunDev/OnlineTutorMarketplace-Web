/** Organisation type choices for the details onboarding step. */
export const ORG_TYPE_OPTIONS = [
  "School",
  "Test Center",
  "School + Test Center",
] as const;

export type OrgTypeOption = (typeof ORG_TYPE_OPTIONS)[number];
