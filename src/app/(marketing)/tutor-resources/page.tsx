import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Tutor Resources",
  description:
    "Guides, pricing advice, and lesson templates that help you win your first bookings. The library is still being written.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /tutor-resources. Placeholder until the library is written. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="For Tutors"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}