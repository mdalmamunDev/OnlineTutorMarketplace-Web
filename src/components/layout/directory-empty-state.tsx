import Link from "next/link";
import type { ReactNode } from "react";

export interface DirectoryEmptyStateProps {
  title: string;
  description: string;
  clearHref: string;
  clearLabel?: string;
  /** Extra top margin when shown outside the sidebar grid. */
  spaced?: boolean;
}

/**
 * Shared empty / no-results card for marketplace directory list pages.
 */
export function DirectoryEmptyState({
  title,
  description,
  clearHref,
  clearLabel = "Clear filters",
  spaced = false,
}: DirectoryEmptyStateProps): ReactNode {
  return (
    <div
      className={
        spaced
          ? "mt-8 rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card"
          : "rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card"
      }
    >
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-[0.9375rem] text-muted">{description}</p>
      <Link
        href={clearHref}
        className="mt-6 inline-flex h-10 items-center rounded-full bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white transition-opacity hover:opacity-90"
      >
        {clearLabel}
      </Link>
    </div>
  );
}
