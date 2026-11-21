/**
 * Service listings behind the tutor dashboard's "My Services" screen.
 * Shape mirrors rows from `GET /tutor-services/mine`.
 */

import type { ServiceMode, ServiceStatus } from "@/features/tutor-services";

export type TutorServiceStatus = ServiceStatus;

export interface TutorService {
  id: number;
  title: string;
  description: string;
  mode: ServiceMode | "";
  durationHours: number;
  /** Hourly rate; rendered on the row as "$30/hr". */
  pricePerHour: number;
  status: TutorServiceStatus;
}

export function pricePerHourNumber(value: string | number | null | undefined): number {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
