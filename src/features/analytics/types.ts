/** Payload posted when a visitor lands on the public site. */
export interface TrackVisitPayload {
  sessionId: string;
  path: string;
  referrer: string;
  /** ISO 3166-1 alpha-2 when resolved client-side; backend may override via IP. */
  countryCode: string | null;
  countryName: string | null;
  occurredAt: string;
}

export interface GeoLocation {
  countryCode: string;
  countryName: string;
}
