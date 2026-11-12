"use client";

import { useEffect, useState } from "react";
import { getAuthSession } from "../lib/session";
import type { LoggedInAccount } from "../types";

export interface UseAuthSessionResult {
  /** `null` until localStorage has been read on the client. */
  session: LoggedInAccount | null;
  /** `false` during SSR / first paint so UI can avoid a hydration mismatch. */
  isReady: boolean;
  isLoggedIn: boolean;
}

/**
 * Reads the persisted auth session after mount.
 *
 * Starts empty on the server and on the first client render, then hydrates from
 * localStorage so marketing chrome can branch without flashing the wrong CTA.
 */
export function useAuthSession(): UseAuthSessionResult {
  const [session, setSession] = useState<LoggedInAccount | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setSession(getAuthSession());
    setIsReady(true);
  }, []);

  return {
    session,
    isReady,
    isLoggedIn: session !== null,
  };
}
