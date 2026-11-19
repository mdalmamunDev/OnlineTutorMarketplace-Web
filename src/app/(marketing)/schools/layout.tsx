import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { DirectoryPageFallback } from "@/components/layout";

const PAGE = {
  title: "Find a School",
  description: "Browse schools by name, location, and programme fit.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Keeps `useSearchParams` on the client page from blocking the static shell. */
export default function SchoolsLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <DirectoryPageFallback
          title={PAGE.title}
          entityLabel="school"
          entityLabelPlural="schools"
        />
      }
    >
      {children}
    </Suspense>
  );
}
