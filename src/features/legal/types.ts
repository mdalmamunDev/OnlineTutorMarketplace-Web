import type { DocumentSection } from "@/components/layout";

/**
 * A legal document as it is published on the marketing site.
 *
 * The copy lives in `../data/*` as typed constants: these pages are static, so
 * there is nothing to fetch and nothing to validate at runtime. Swapping the
 * wording for the version the lawyers sign off is a data edit, not a component
 * change.
 */
export interface LegalDocument {
  title: string;
  /** Rendered under the title, e.g. `Last updated: August 1, 2026`. */
  lastUpdated: string;
  /** Numbered in the order they appear, matching the mockup's headings. */
  sections: readonly DocumentSection[];
}
