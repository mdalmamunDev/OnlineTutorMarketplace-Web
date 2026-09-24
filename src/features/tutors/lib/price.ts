/**
 * Formats an hourly rate the way the mockup writes it.
 *
 * The mockup uses two spellings: the long one in the booking rail headline
 * (`From $28/hour`) and the short one on service rows (`$30/hr`).
 *
 * Pure and framework-free, so it can be unit tested once a runner exists.
 * Mockup prices are whole US dollars, so no decimals are rendered.
 */
export function formatHourlyRate(pricePerHour: number, unit: "short" | "long" = "short"): string {
  return `$${pricePerHour}/${unit === "long" ? "hour" : "hr"}`;
}
