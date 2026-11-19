import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { DirectoryPageFallback } from "@/components/layout";

const PAGE = {
  title: "Find a Tutor",
  description:
    "Search verified tutors by name, subject, or exam, then open a profile to read reviews and book a session.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Keeps `useSearchParams` on the client page from blocking the static shell. */
export default function TutorsLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <DirectoryPageFallback
          title={PAGE.title}
          entityLabel="tutor"
          entityLabelPlural="tutors"
        />
      }
    >
      {children}
    </Suspense>
  );
}
