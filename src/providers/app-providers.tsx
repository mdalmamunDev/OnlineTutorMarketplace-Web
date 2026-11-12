"use client";

import type { ReactNode } from "react";
import { VisitTracker } from "@/features/analytics";
import { AuthBootstrap } from "@/features/auth";
import { ReduxProvider } from "@/store/redux-provider";

/**
 * Single composition point for every client-side provider.
 *
 * Wrapping the app once here (instead of nesting providers ad hoc inside
 * layouts) keeps `src/app/layout.tsx` readable while the app grows. Add new
 * providers - theme, toast, data fetching, analytics - to `providers` below.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ReduxProvider>
      <AuthBootstrap>
        <VisitTracker />
        {children}
      </AuthBootstrap>
    </ReduxProvider>
  );
}
