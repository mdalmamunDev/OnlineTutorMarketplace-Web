import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Find a Tutor",
  description:
    "Search by subject, exam, level, and price, then message tutors and book a session. This search experience is still being designed.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /tutors. Placeholder until the search screen is designed. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Marketplace"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}