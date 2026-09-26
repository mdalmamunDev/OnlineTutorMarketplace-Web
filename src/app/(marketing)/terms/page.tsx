import type { Metadata } from "next";
import { LegalDocumentPage, TERMS_OF_SERVICE } from "@/features/legal";

const PAGE = {
  title: "Terms of Service",
  description:
    "The rules for using the marketplace as a student, tutor, school, or test center - accounts, bookings, payments, and acceptable use.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/**
 * Route: `/terms`.
 *
 * Unlike `/privacy` this screen has no design yet; it reuses the same document
 * layout with the draft copy in `features/legal/data/terms-of-service.ts`.
 */
export default function Page() {
  return <LegalDocumentPage document={TERMS_OF_SERVICE} />;
}
