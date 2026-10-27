"use client";

import type { ReactNode } from "react";
import { VisitTracker } from "@/features/analytics";

/**
 * Single composition point for every client-side provider.
 *
 * Wrapping the app once here (instead of nesting providers ad hoc inside
 * layouts) keeps `src/app/layout.tsx` readable while the app grows. Add new
 * providers - theme, toast, data fetching, analytics - to `providers` below.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  // Order matters. Providers added later must not assume their parents exist
  // unless they are nested explicitly.
  const providers: React.ComponentType<{ children: ReactNode }>[] = [];

  return (
    <>
      <VisitTracker />
      {providers.reduceRight<ReactNode>(
        (acc, Provider) => <Provider>{acc}</Provider>,
        children,
      )}
    </>
  );
}
