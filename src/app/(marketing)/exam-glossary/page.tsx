import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Exam Glossary",
  description:
    "Plain-language definitions of the terms that come up on the exams we cover, from SAT to IELTS. The glossary is still being written.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /exam-glossary. Placeholder until the glossary is written. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Resources"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}