import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";
import { appConfig } from "@/config";

const PAGE = {
  title: "Contact",
  description:
    "Questions about teaching, booking, or partnering? Email " + appConfig.supportEmail + " in the meantime.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: `/contact`. Placeholder until the contact form is built. */
export default function Page() {
  return (
    <PlaceholderPage eyebrow="Company" title={PAGE.title} description={PAGE.description} />
  );
}