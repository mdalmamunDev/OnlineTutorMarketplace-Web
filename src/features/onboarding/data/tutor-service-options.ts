/** Mirrors Backend `SERVICE_MODES` and `WEEKDAYS`. */

export const SERVICE_MODES = ["online", "in-person"] as const;
export type ServiceMode = (typeof SERVICE_MODES)[number];

export const SERVICE_MODE_OPTIONS: readonly { value: ServiceMode; label: string }[] = [
  { value: "online", label: "Online" },
  { value: "in-person", label: "In-person" },
];

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

export const WEEKDAY_OPTIONS: readonly { value: Weekday; label: string }[] = [
  { value: "mon", label: "Mon" },
  { value: "tue", label: "Tue" },
  { value: "wed", label: "Wed" },
  { value: "thu", label: "Thu" },
  { value: "fri", label: "Fri" },
  { value: "sat", label: "Sat" },
  { value: "sun", label: "Sun" },
];

export interface AvailabilitySlotInput {
  weekday: Weekday;
  startTime: string;
  endTime: string;
}
