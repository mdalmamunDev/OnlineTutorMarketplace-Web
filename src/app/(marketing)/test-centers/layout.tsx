import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find a Test Center",
  description:
    "Find authorized test centers by exam or city, compare supported exams, and open a center for directions and contact details.",
};

/** Keeps `useSearchParams` on the client page from blocking the static shell. */
export default function TestCentersLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
