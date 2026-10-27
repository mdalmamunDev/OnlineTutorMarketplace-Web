import { apiRequest } from "@/lib/http/api-client";
import type { TrackVisitPayload } from "../types";

/**
 * Fire-and-forget visit record.
 * Backend: POST /analytics/visits — store + aggregate by country.
 * Failures are swallowed so tracking never blocks the UI.
 */
export async function trackVisit(payload: TrackVisitPayload): Promise<void> {
  await apiRequest<void>("/analytics/visits", {
    method: "POST",
    body: payload,
    timeoutMs: 8_000,
  });
}
