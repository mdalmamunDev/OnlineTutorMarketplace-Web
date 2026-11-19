import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

function Shimmer({ className }: { className?: string }): ReactNode {
  return <div className={cn("directory-shimmer rounded-md", className)} aria-hidden="true" />;
}

/** One result-row placeholder matching tutor/org list card geometry. */
export function DirectoryResultCardSkeleton(): ReactNode {
  return (
    <li
      aria-hidden="true"
      className="flex min-h-[152px] flex-col items-stretch gap-5 rounded-[16px] border border-border bg-white p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] sm:flex-row sm:items-center"
    >
      <Shimmer className="size-[72px] shrink-0 rounded-full" />

      <div className="min-w-0 flex-1 space-y-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <Shimmer className="h-5 w-40" />
          <Shimmer className="h-4 w-20" />
        </div>
        <Shimmer className="h-4 w-[66%] max-w-md" />
        <Shimmer className="h-3.5 w-full max-w-xl" />
        <Shimmer className="h-3.5 w-[80%] max-w-lg" />
      </div>

      <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
        <Shimmer className="h-6 w-24" />
        <Shimmer className="h-7 w-20 rounded-lg" />
        <Shimmer className="h-10 w-28 rounded-full" />
      </div>
    </li>
  );
}

export interface DirectoryResultsSkeletonProps {
  /** How many placeholder cards to show. */
  count?: number;
}

/** Stack of result-card shimmers for directory list loading. */
export function DirectoryResultsSkeleton({
  count = 5,
}: DirectoryResultsSkeletonProps): ReactNode {
  return (
    <ul className="grid gap-4" aria-busy="true" aria-label="Loading results">
      {Array.from({ length: count }, (_, index) => (
        <DirectoryResultCardSkeleton key={index} />
      ))}
    </ul>
  );
}

/** Chip-row placeholders while facet counts load. */
export function DirectoryFacetSkeleton({ count = 6 }: { count?: number }): ReactNode {
  const widths = ["w-16", "w-24", "w-20", "w-28", "w-[5.5rem]", "w-24"];

  return (
    <div
      className="mt-5 flex flex-wrap items-center gap-2"
      aria-busy="true"
      aria-label="Loading filters"
    >
      {Array.from({ length: count }, (_, index) => (
        <Shimmer
          key={index}
          className={cn("h-10 rounded-[0.625rem]", widths[index % widths.length])}
        />
      ))}
    </div>
  );
}
