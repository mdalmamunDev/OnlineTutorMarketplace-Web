import type { Metadata } from "next";
import { LegalDocumentPage, PRIVACY_POLICY } from "@/features/legal";

const PAGE = {
  title: "Privacy Policy",
  description:
    "How we collect, use, share, and protect personal data, and the control you have over your account information.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/**
 * Route: `/privacy`.
 *
 * The copy is transcribed from `docs/privacy-policy.svg` and lives in
 * `features/legal/data/privacy-policy.ts`; this file only wires it up.
 */
export default function Page() {
  return <LegalDocumentPage document={PRIVACY_POLICY} />;
}
