import type { ReactNode } from "react";
import { DocumentPage } from "@/components/layout";
import type { LegalDocument } from "../types";

/**
 * Renders one legal document on the shared document layout, with the section
 * numbering the policies are written with.
 */
export function LegalDocumentPage({ document }: { document: LegalDocument }): ReactNode {
  return (
    <DocumentPage
      title={document.title}
      lastUpdated={document.lastUpdated}
      sections={document.sections}
      numbered
    />
  );
}
