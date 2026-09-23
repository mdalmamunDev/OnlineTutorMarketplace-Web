/**
 * Date helpers.
 *
 * All parsing happens against UTC parts so a value like `2010-01-01` never
 * shifts to the previous day for users west of UTC.
 */

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Parses `YYYY-MM-DD` into a UTC midnight `Date`, or `null` when invalid. */
export function parseIsoDate(value: string): Date | null {
  if (!ISO_DATE_PATTERN.test(value)) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  const roundTrips =
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;

  return roundTrips ? date : null;
}

/** True when `value` is a real calendar date in `YYYY-MM-DD` form. */
export function isValidIsoDate(value: string): boolean {
  return parseIsoDate(value) !== null;
}

/** Discards the time portion of a `Date` using its local calendar day. */
function startOfLocalDay(date: Date): Date {
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
}

/** Completed years between `dateOfBirth` and `reference` (defaults to today). */
export function calculateAge(dateOfBirth: string, reference: Date = new Date()): number | null {
  const birth = parseIsoDate(dateOfBirth);

  if (!birth) {
    return null;
  }

  const today = startOfLocalDay(reference);
  let age = today.getUTCFullYear() - birth.getUTCFullYear();
  const monthDelta = today.getUTCMonth() - birth.getUTCMonth();
  const dayDelta = today.getUTCDate() - birth.getUTCDate();

  if (monthDelta < 0 || (monthDelta === 0 && dayDelta < 0)) {
    age -= 1;
  }

  return age;
}

/** Today as `YYYY-MM-DD`, suitable for `max` on a date input. */
export function todayIso(reference: Date = new Date()): string {
  return startOfLocalDay(reference).toISOString().slice(0, 10);
}

/** The ISO date `years` years before `reference`. */
export function isoDateYearsAgo(years: number, reference: Date = new Date()): string {
  const today = startOfLocalDay(reference);
  today.setUTCFullYear(today.getUTCFullYear() - years);
  return today.toISOString().slice(0, 10);
}

/** Formats an ISO date for display, e.g. `12 March 2011`. */
export function formatIsoDate(value: string, locale = "en-US"): string {
  const date = parseIsoDate(value);

  if (!date) {
    return value;
  }

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
