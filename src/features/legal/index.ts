/**
 * Public surface of the legal feature (Privacy Policy and Terms of Service).
 *
 * Both screens are the same layout over different copy, so the pages import the
 * component and their document from here and nothing else.
 */
export { LegalDocumentPage } from "./components/legal-document-page";
export { PRIVACY_POLICY } from "./data/privacy-policy";
export { TERMS_OF_SERVICE } from "./data/terms-of-service";
export type { LegalDocument } from "./types";
