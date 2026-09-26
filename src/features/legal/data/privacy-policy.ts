import { appConfig } from "@/config";
import type { LegalDocument } from "../types";

/**
 * `/privacy` copy, transcribed word for word from `docs/privacy-policy.svg`.
 *
 * The mockup signs off with privacy@eduverse.com; the address is read from
 * `appConfig` so every legal page uses the product's own domain (see the
 * copy-change note in README.md).
 */
export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  lastUpdated: "Last updated: August 1, 2026",
  sections: [
    {
      heading: "Information We Collect",
      paragraphs: [
        "We collect information you provide directly, such as your name, email, payment details, and profile information for students, tutors, and organizations. We also collect usage data like search history, booking activity, and messages exchanged on the platform.",
      ],
    },
    {
      heading: "How We Use Your Information",
      paragraphs: [
        "We use your information to connect students with tutors, schools, and test centers, process payments, personalize recommendations, and communicate important updates about your account or bookings.",
      ],
    },
    {
      heading: "How We Share Information",
      paragraphs: [
        "We share limited information between students and tutors/organizations to facilitate bookings and messaging. We never sell your personal data to third parties. We may share data with payment processors and service providers who help us operate the platform.",
      ],
    },
    {
      heading: "Cookies & Tracking",
      paragraphs: [
        "We use cookies to keep you logged in, remember your preferences, and understand how the platform is used so we can improve it.",
      ],
    },
    {
      heading: "Data Security",
      paragraphs: [
        "We use industry-standard security measures to protect your data, including encrypted payment processing and secure account authentication.",
      ],
    },
    {
      heading: "Your Rights",
      paragraphs: [
        "You can access, update, or delete your account information at any time from your Profile & Settings. You may also request a copy of your data or ask us to delete it entirely by contacting support.",
      ],
    },
    {
      heading: "Children's Privacy",
      paragraphs: [
        `${appConfig.name} is intended for use by students, tutors, schools, and test centers. Where a student is a minor, a parent or guardian is expected to manage the account and bookings.`,
      ],
    },
    {
      heading: "Changes to This Policy",
      paragraphs: [
        "We may update this policy from time to time. We'll notify you of significant changes via email or an in-app notice.",
      ],
    },
    {
      heading: "Contact Us",
      paragraphs: [
        `If you have questions about this Privacy Policy, reach out to ${appConfig.privacyEmail}.`,
      ],
    },
  ],
};
