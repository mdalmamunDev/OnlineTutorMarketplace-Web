import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Success Stories",
  description:
    "How tutors, schools, and test centers grow on the marketplace. Case studies are still being collected.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /success-stories. Placeholder until the case studies land. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="For Tutors"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}