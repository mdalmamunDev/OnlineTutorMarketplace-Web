import { publicEnv } from "./env";

/**
 * Static application metadata. One place to change product copy used in the
 * layout, metadata, emails and empty states.
 */
export const appConfig = {
  name: "OnTimeTutor",
  shortName: "OnTimeTutor",
  tagline: "Learn. Grow. Succeed.",
  description:
    "OnTimeTutor is an online tutor marketplace. Search subjects and exams, message tutors, and book sessions.",
  supportEmail: "support@ontimetutor.com",
  /** Addresses the legal pages sign off with. */
  privacyEmail: "privacy@ontimetutor.com",
  legalEmail: "legal@ontimetutor.com",
  locale: "en-US",
  /** Brand assets live in `public/images/brand`. */
  logo: {
    src: "/images/brand/logo.svg",
    width: 375,
    height: 255,
    alt: "OnTimeTutor",
  },
  logoLg: {
    src: "/images/brand/logo-lg.svg",
    width: 375,
    height: 255,
    alt: "OnTimeTutor",
  },
  /**
   * Whether the product exposes role-specific onboarding. Kept as a flag so the
   * marketing site can ship before the dashboards exist.
   */
  rolesEnabled: true,
  url: publicEnv.appUrl,
} as const;

export type AppConfig = typeof appConfig;
