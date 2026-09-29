import type { ProviderHours } from "../types";

/**
 * Weekly schedules shared by several providers.
 *
 * Each is seven days, Monday first, because the details page renders the whole
 * week as a strip.
 */

/** Testing days used in the "Testing Days" strip on a test center profile. */
export const TESTING_DAYS: readonly ProviderHours[] = [
  { day: "Monday", hours: "8:00 AM - 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 5:00 PM" },
  { day: "Friday", hours: "8:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 1:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

/** Longer check-in window for the centers that open on Saturdays. */
export const CENTER_HOURS: readonly ProviderHours[] = [
  { day: "Monday", hours: "8:00 AM - 6:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 6:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 6:00 PM" },
  { day: "Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

/** Term-time opening days used in the "Opening Hours" strip on a school profile. */
export const SCHOOL_HOURS: readonly ProviderHours[] = [
  { day: "Monday", hours: "7:30 AM - 4:00 PM" },
  { day: "Tuesday", hours: "7:30 AM - 4:00 PM" },
  { day: "Wednesday", hours: "7:30 AM - 4:00 PM" },
  { day: "Thursday", hours: "7:30 AM - 4:00 PM" },
  { day: "Friday", hours: "7:30 AM - 4:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 1:00 PM" },
  { day: "Sunday", hours: "Closed" },
];
