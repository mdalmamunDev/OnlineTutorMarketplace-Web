"use client";

import { useEffect } from "react";
import { trackWebsiteVisit } from "../lib/track-website-visit";

/** Mount once in the app shell to record website visits by country. */
export function VisitTracker() {
  useEffect(() => {
    void trackWebsiteVisit();
  }, []);

  return null;
}
