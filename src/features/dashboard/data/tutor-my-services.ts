/**
 * Service listings behind the tutor dashboard's "My Services" screen.
 * Shape mirrors `TutorServiceSnapshot` from `GET /tutors/me/profile`.
 */

import type { ServiceMode } from "@/features/tutor-services";

/** Publication state of a service, shown as the pill beside its title. */
export type TutorServiceStatus = "active" | "paused";

export interface TutorService {
  id: number;
  title: string;
  description: string;
  mode: ServiceMode | "";
  durationHours: number;
  /** Hourly rate; rendered on the row as "$30/hr". */
  pricePerHour: number;
  /** Bookings gathered so far — not yet returned by the me-profile API. */
  bookings: number;
  status: TutorServiceStatus;
}

export function pricePerHourNumber(value: string | number | null | undefined): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
