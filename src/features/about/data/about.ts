import { appConfig } from "@/config";
import type { DocumentSection } from "@/components/layout";

/**
 * `/about` copy.
 *
 * No mockup exists for this screen, so the page reuses the document layout the
 * privacy design established (`docs/privacy-policy.svg`) with unnumbered
 * sections. Everything here is product copy, not data: it describes what the
 * marketplace does today and stays in this file so the wordings are one edit.
 */
export const ABOUT_SECTIONS: readonly DocumentSection[] = [
  {
    heading: "One place to find your next teacher",
    paragraphs: [
      `${appConfig.name} brings tutors, schools, and test centers into a single marketplace, so a student can search subjects and exams, compare providers, and book without juggling a dozen different websites.`,
    ],
  },
  {
    heading: "Why we built it",
    paragraphs: [
      "Finding the right help used to mean scattered messages, screenshots, and bank transfers. We wanted profiles you can actually read, prices that are visible before you commit, and bookings and payments kept in one place - for the families booking lessons and for the tutors and organizations teaching them.",
    ],
  },
  {
    heading: "Who it is for",
    paragraphs: [
      "Students and guardians looking for the right teacher. Tutors building a practice on their own terms. Schools and test centers that want their programmes found by the families who need them.",
    ],
  },
  {
    heading: "How we try to earn trust",
    paragraphs: [
      "Every listing is published by its owner, profiles carry reviews from completed sessions, and support is reachable whenever a booking does not go to plan.",
    ],
  },
  {
    heading: "Where we are going",
    paragraphs: [
      "Exam coverage, subject coverage, and the countries we serve are all still growing - one region at a time, with the same search-and-book experience everywhere.",
    ],
  },
  {
    heading: "Talk to us",
    paragraphs: [
      `Questions, feedback, or a partnership idea? Email ${appConfig.supportEmail} and we will get back to you.`,
    ],
  },
];
