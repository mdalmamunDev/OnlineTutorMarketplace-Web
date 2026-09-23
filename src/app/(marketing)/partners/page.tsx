import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Partner With Us",
  description:
    "Bring your courses, programmes, or test centers onto the marketplace. Partnership details are still being finalized.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /partners. Placeholder until partnership terms are agreed. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="For Organizations"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}