/** Mirrors Backend `TUTOR_MODES` / `EXPERIENCES`. */

export const TUTOR_MODES = ["online", "in-person", "both"] as const;
export type TutorMode = (typeof TUTOR_MODES)[number];

export const TUTOR_MODE_OPTIONS: readonly { value: TutorMode; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "in-person", label: "In-person" },
  { value: "both", label: "Both" },
];

export const TUTOR_EXPERIENCES = ["0-1", "1-3", "3-5", "5-10", "10+"] as const;
export type TutorExperience = (typeof TUTOR_EXPERIENCES)[number];

export const TUTOR_EXPERIENCE_OPTIONS: readonly { value: TutorExperience; label: string }[] = [
  { value: "0-1", label: "0–1 years" },
  { value: "1-3", label: "1–3 years" },
  { value: "3-5", label: "3–5 years" },
  { value: "5-10", label: "5–10 years" },
  { value: "10+", label: "10+ years" },
];
