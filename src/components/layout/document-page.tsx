import type { ReactNode } from "react";
import { Container } from "./container";

/** One headed block of a long-form document. */
export interface DocumentSection {
  heading: string;
  paragraphs: readonly string[];
}

interface DocumentPageProps {
  title: string;
  /** Rendered under the title, e.g. `Last updated: August 1, 2026`. */
  lastUpdated?: string;
  sections: readonly DocumentSection[];
  /**
   * Prefixes each heading with its position - the legal pages number their
   * sections ("1. Information We Collect"). Numbering lives here rather than in
   * the copy so inserting a section renumbers the rest.
   */
  numbered?: boolean;
}

/**
 * Single-column long-form page: policies, terms, and the company story.
 *
 * Follows `docs/privacy-policy.svg`: a 60rem rail centred on a full-width white
 * band, a display title, an optional "last updated" line, then headed sections.
 * Static by design - no data, no state, no client JavaScript.
 */
export function DocumentPage({
  title,
  lastUpdated,
  sections,
  numbered = false,
}: DocumentPageProps): ReactNode {
  return (
    <div className="flex flex-1 flex-col bg-surface">
      <Container size="landing">
        <article className="mx-auto w-full max-w-[60rem] pt-16 pb-24">
          <h1 className="font-display text-[2.75rem] leading-none font-bold text-ink">{title}</h1>

          {lastUpdated ? <p className="mt-9 text-sm text-muted">{lastUpdated}</p> : null}

          <div className="mt-8 space-y-8">
            {sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="font-display text-[2rem] leading-tight font-bold text-ink">
                  {numbered ? `${index + 1}. ${section.heading}` : section.heading}
                </h2>

                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-lg leading-6 text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </Container>
    </div>
  );
}
