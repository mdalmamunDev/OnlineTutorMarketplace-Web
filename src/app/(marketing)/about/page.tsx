import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "About Us",
  description:
    "Why we are building one place to find tutors, schools, and test centers. The full story is still being written.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /about. Placeholder until the story is written. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Company"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}