import { trackVisit } from "../api/track-visit";
import { resolveVisitorCountry } from "./geo";
import {
  getVisitSessionId,
  hasTrackedThisSession,
  markTrackedThisSession,
} from "./session";

/**
 * Collect one website visit per browser session for country analytics.
 * Safe to call on every mount — no-ops after the first successful attempt mark.
 */
export async function trackWebsiteVisit(): Promise<void> {
  if (typeof window === "undefined") return;
  if (hasTrackedThisSession()) return;

  const controller = new AbortController();
  const geo = await resolveVisitorCountry(controller.signal);

  await trackVisit({
    sessionId: getVisitSessionId(),
    path: window.location.pathname + window.location.search,
    referrer: document.referrer || "",
    countryCode: geo?.countryCode ?? null,
    countryName: geo?.countryName ?? null,
    occurredAt: new Date().toISOString(),
  });

  /* Mark even if API is down so we don't spam during frontend phase. */
  markTrackedThisSession();
}
