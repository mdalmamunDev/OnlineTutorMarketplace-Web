const SESSION_KEY = "otm_visit_session_id";
const TRACKED_KEY = "otm_visit_tracked";

function createSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getVisitSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next = createSessionId();
    sessionStorage.setItem(SESSION_KEY, next);
    return next;
  } catch {
    return createSessionId();
  }
}

export function hasTrackedThisSession(): boolean {
  try {
    return sessionStorage.getItem(TRACKED_KEY) === "1";
  } catch {
    return false;
  }
}

export function markTrackedThisSession(): void {
  try {
    sessionStorage.setItem(TRACKED_KEY, "1");
  } catch {
    /* ignore quota / private mode */
  }
}
