import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Terms of Service",
  description:
    "The rules for using the marketplace as a student, tutor, school, or test center. The terms are still with our lawyers.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /terms. Placeholder until the terms are signed off. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}