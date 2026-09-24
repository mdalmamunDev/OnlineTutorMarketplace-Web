import Link from "next/link";
import type { ReactNode } from "react";
// `Link` types its `href` as `string | UrlObject`; Next 16 keeps that union
// internal, so mirror it from the same source `next/link` uses.
import type { UrlObject } from "url";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import type { SubjectFacet } from "../lib/search";

interface TutorSubjectFilterProps {
  /** Subject chips with their counts; the "All" chip is added by this row. */
  facets: readonly SubjectFacet[];
  /** Tutors matching the free-text query, i.e. the count behind "All". */
  total: number;
  /** Current query, carried across so picking a chip never drops it. */
  query?: string;
  /** Currently selected subject, if any. */
  subject?: string;
}

interface FilterChipProps {
  href: string | UrlObject;
  label: string;
  count: number;
  active: boolean;
}

function FilterChip({ href, label, count, active }: FilterChipProps): ReactNode {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex h-10 items-center gap-1.5 rounded-[0.625rem] border px-4 text-[0.9375rem] transition-colors",
        active
          ? "border-brand-200 bg-brand-50 font-semibold text-brand-600"
          : "border-border bg-surface font-medium text-muted hover:border-border-strong hover:text-ink",
      )}
    >
      {label} <span className={active ? "text-brand-600" : "text-muted"}>({count})</span>
    </Link>
  );
}

/**
 * The subject chip row below the search field.
 *
 * Chips are links, not buttons: each one is a `?subject=` URL that the server
 * filters on. That keeps the screen free of client JavaScript, makes every
 * filtered view shareable, and lets the browser's back button step back through
 * the filters the visitor tried.
 */
export function TutorSubjectFilter({
  facets,
  total,
  query,
  subject,
}: TutorSubjectFilterProps): ReactNode {
  const selected = subject?.toLowerCase();
  const queryPart = query ? { q: query } : {};

  return (
    <nav aria-label="Filter tutors by subject" className="mt-5 flex flex-wrap items-center gap-2">
      <FilterChip
        href={{ pathname: ROUTES.tutors, query: queryPart }}
        label="All"
        count={total}
        active={!selected}
      />

      {facets.map((facet) => (
        <FilterChip
          key={facet.label}
          href={{
            pathname: ROUTES.tutors,
            query: { ...queryPart, subject: facet.label },
          }}
          label={facet.label}
          count={facet.count}
          active={selected === facet.label.toLowerCase()}
        />
      ))}
    </nav>
  );
}
