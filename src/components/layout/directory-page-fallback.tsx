import type { ReactNode } from "react";
import { Container } from "./container";
import {
  DirectoryFacetSkeleton,
  DirectoryResultsSkeleton,
} from "./directory-results-skeleton";

export interface DirectoryPageFallbackProps {
  title: string;
  entityLabel?: string;
  entityLabelPlural?: string;
}

/**
 * Suspense fallback for directory list routes (`useSearchParams`).
 * Mirrors the loading chrome so the page does not flash blank (`fallback={null}`).
 */
export function DirectoryPageFallback({
  title,
  entityLabelPlural = "results",
}: DirectoryPageFallbackProps): ReactNode {
  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <section className="bg-page">
        <div className="flex items-center gap-3">
          <div className="directory-shimmer size-8 shrink-0 rounded-full" aria-hidden="true" />
          <h1 className="font-display text-[1.75rem] font-bold text-ink">{title}</h1>
        </div>
        <div
          className="directory-shimmer mt-6 h-[59px] w-full rounded-[16px]"
          aria-hidden="true"
        />
      </section>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-[1.375rem] font-medium text-ink" role="status">
          Searching {entityLabelPlural}…
        </p>
        <div
          className="directory-shimmer hidden h-10 w-40 rounded-control sm:block"
          aria-hidden="true"
        />
      </div>

      <DirectoryFacetSkeleton />

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
        <aside
          className="rounded-card border border-border bg-surface p-5 shadow-card"
          aria-hidden="true"
        >
          <div className="directory-shimmer h-6 w-24 rounded-md" />
          <div className="mt-6 space-y-3 border-t border-border pt-5">
            <div className="directory-shimmer h-4 w-16 rounded-md" />
            <div className="directory-shimmer h-10 w-full rounded-lg" />
            <div className="directory-shimmer h-10 w-full rounded-lg" />
            <div className="directory-shimmer h-9 w-full rounded-full" />
          </div>
          <div className="mt-6 space-y-3 border-t border-border pt-5">
            <div className="directory-shimmer h-4 w-20 rounded-md" />
            <div className="directory-shimmer h-4 w-full rounded-md" />
            <div className="directory-shimmer h-4 w-[83%] rounded-md" />
            <div className="directory-shimmer h-4 w-[80%] rounded-md" />
          </div>
        </aside>

        <DirectoryResultsSkeleton count={10} />
      </div>
    </Container>
  );
}
