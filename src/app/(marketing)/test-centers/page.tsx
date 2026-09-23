import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Find a Test Center",
  description:
    "Find accredited centers near you and check seating availability for the exam you are taking. The directory is still being built.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /test-centers. Placeholder until the directory is built. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Marketplace"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}