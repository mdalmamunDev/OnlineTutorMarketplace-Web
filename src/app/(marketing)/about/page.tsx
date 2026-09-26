import type { Metadata } from "next";
import { AboutPage } from "@/features/about";

const PAGE = {
  title: "About Us",
  description:
    "Why we built one marketplace for tutors, schools, and test centers, who it is for, and how to reach us.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/**
 * Route: `/about`.
 *
 * No mockup exists for this screen yet; it uses the long-form document layout
 * from `docs/privacy-policy.svg` over the copy in `features/about/data/about.ts`.
 */
export default function Page() {
  return <AboutPage />;
}
