import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout";

const PAGE = {
  title: "Find a School",
  description:
    "Browse schools and programmes by location, curriculum, and intake dates. The school directory is still being built.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /schools. Placeholder until the directory is built. */
export default function Page() {
  return (
    <PlaceholderPage
      eyebrow="Marketplace"
      title={PAGE.title}
      description={PAGE.description}
    />
  );
}