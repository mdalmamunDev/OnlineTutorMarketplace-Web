/** Mirrors Backend `SERVICE_MODES`, `SERVICE_STATUSES`, and `WEEKDAYS`. */

export const SERVICE_MODES = ["online", "in-person", "both"] as const;
export type ServiceMode = (typeof SERVICE_MODES)[number];

export const SERVICE_MODE_OPTIONS: readonly { value: ServiceMode; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "in-person", label: "In-person" },
  // { value: "both", label: "Both" },
];

export const SERVICE_STATUSES = ["active", "paused"] as const;
export type ServiceStatus = (typeof SERVICE_STATUSES)[number];

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const WEEKDAY_OPTIONS: readonly { value: Weekday; label: string }[] = [
  { value: "mon", label: "Monday" },
  { value: "tue", label: "Tuesday" },
  { value: "wed", label: "Wednesday" },
  { value: "thu", label: "Thursday" },
  { value: "fri", label: "Friday" },
  { value: "sat", label: "Saturday" },
  { value: "sun", label: "Sunday" },
];

export interface AvailabilitySlotInput {
  weekday: Weekday;
  startTime: string;
  endTime: string;
}
