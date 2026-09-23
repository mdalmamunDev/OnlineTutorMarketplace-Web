import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Privacy Policy",
  description:
    "How we collect, use, and protect personal data. The policy is still with our lawyers.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /privacy. Placeholder until the policy is signed off. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Legal"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}