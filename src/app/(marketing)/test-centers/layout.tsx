import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { DirectoryPageFallback } from "@/components/layout";

const PAGE = {
  title: "Find a Test Center",
  description:
    "Find authorized test centers by exam or city, compare supported exams, and open a center for directions and contact details.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Keeps `useSearchParams` on the client page from blocking the static shell. */
export default function TestCentersLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <DirectoryPageFallback
          title={PAGE.title}
          entityLabel="test center"
          entityLabelPlural="test centers"
        />
      }
    >
      {children}
    </Suspense>
  );
}
