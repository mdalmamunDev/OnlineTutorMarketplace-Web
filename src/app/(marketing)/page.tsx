import type { Metadata } from "next";
import {
  BecomeATutorCta,
  HeroSection,
  HowItWorks,
  PopularCategories,
  StatsStrip,
} from "@/features/home";

export const metadata: Metadata = {
  title: "Find the right tutor. Master any subject. Ace any exam.",
  description:
    "Connect with expert tutors, top schools, and certified test centers \u2014 all in one place. Learn your way, on your schedule.",
};

/**
 * Route: `/`
 *
 * The marketing landing page: hero, marketplace numbers, how it works, popular
 * categories, and the partner call to action. Static by design - every section
 * is a Server Component.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <HowItWorks />
      <PopularCategories />
      <BecomeATutorCta />
    </>
  );
}