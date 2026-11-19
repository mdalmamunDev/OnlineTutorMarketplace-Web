import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find a School",
  description: "Browse schools by name, location, and programme fit.",
};

/** Keeps `useSearchParams` on the client page from blocking the static shell. */
export default function SchoolsLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
