import type { GeoLocation } from "../types";

/**
 * Resolve visitor country for analytics.
 * Frontend-phase: public IP lookup. Backend should later derive country from
 * request IP and treat this as an optional hint only.
 */
export async function resolveVisitorCountry(
  signal?: AbortSignal,
): Promise<GeoLocation | null> {
  try {
    const response = await fetch("https://ipapi.co/json/", {
      signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return null;

    const data = (await response.json()) as {
      country_code?: string;
      country_name?: string;
      error?: boolean;
    };

    if (data.error || !data.country_code || !data.country_name) return null;

    return {
      countryCode: data.country_code.toUpperCase(),
      countryName: data.country_name,
    };
  } catch {
    return null;
  }
}
