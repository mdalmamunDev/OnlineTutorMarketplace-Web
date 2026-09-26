import { appConfig } from "@/config";
import type { LegalDocument } from "../types";

/**
 * `/terms` copy.
 *
 * No mockup exists for this screen, so the wording is a working draft written
 * against the product as it is built today - bookings, on-platform payments,
 * messaging, and reviews for students, tutors, schools, and test centers. It
 * describes the process, not the numbers: the money-back window and the
 * governing jurisdiction are still open questions, so neither is asserted here.
 * Treat it as a starting point for legal review and keep it in this data file.
 */
export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  lastUpdated: "Last updated: August 1, 2026",
  sections: [
    {
      heading: "Acceptance of These Terms",
      paragraphs: [
        `By creating an account or using ${appConfig.name}, you agree to these terms. If you do not agree with them, please do not use the marketplace.`,
      ],
    },
    {
      heading: "Who Can Use the Marketplace",
      paragraphs: [
        "You must be old enough to enter into a binding contract where you live. Where a student is a minor, a parent or guardian manages the account and the bookings made from it.",
      ],
    },
    {
      heading: "Your Account and Role",
      paragraphs: [
        `You can use ${appConfig.name} as a student, a tutor, a school, or a test center. Keep your password secure and the details on your profile accurate and up to date, and remember that you are responsible for what happens under your account.`,
      ],
    },
    {
      heading: "Bookings and Payments",
      paragraphs: [
        "Students find and book sessions through the marketplace. Tutors and organizations set their own rates and availability and are responsible for the sessions they deliver. Payments are handled by our payment partners - we do not store your full card details.",
      ],
    },
    {
      heading: "Cancellations and Refunds",
      paragraphs: [
        `Each booking shows its cancellation window before you confirm and pay. If a session does not happen as agreed, contact ${appConfig.supportEmail} and we will review the booking with both sides.`,
      ],
    },
    {
      heading: "Tutor, School, and Test Center Responsibilities",
      paragraphs: [
        "Tutors, schools, and test centers must hold the qualifications they advertise, deliver sessions as described, and comply with the laws that apply to them. Profiles and listings must not be misleading.",
      ],
    },
    {
      heading: "Reviews and Content",
      paragraphs: [
        "You keep ownership of what you post - your profile, your messages, and your reviews. By posting it you give us permission to display it on the marketplace. Reviews must describe a real session you took part in.",
      ],
    },
    {
      heading: "Acceptable Use",
      paragraphs: [
        "Do not use the marketplace to harass anyone, post unlawful content, arrange payments outside the platform, scrape data, or disrupt the service for other people.",
      ],
    },
    {
      heading: "Suspension and Termination",
      paragraphs: [
        "We may suspend or remove an account that breaks these terms. You can close your account at any time from your Profile & Settings.",
      ],
    },
    {
      heading: "Our Role",
      paragraphs: [
        `We run the marketplace that connects students with tutors, schools, and test centers. The agreement for a lesson is between the student and the tutor or organization, and ${appConfig.name} is not a party to it.`,
      ],
    },
    {
      heading: "Changes to These Terms",
      paragraphs: [
        "We may update these terms. We will tell you about significant changes by email or an in-app notice before they take effect.",
      ],
    },
    {
      heading: "Contact Us",
      paragraphs: [
        `If you have questions about these Terms of Service, reach out to ${appConfig.legalEmail}.`,
      ],
    },
  ],
};
