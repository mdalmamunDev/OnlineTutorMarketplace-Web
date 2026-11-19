import Link from "next/link";
import type { ReactNode } from "react";
import type { UrlObject } from "url";
import { cn } from "@/lib/utils";

export interface DirectoryFacet {
  id: number;
  label: string;
  count: number;
}

export interface DirectoryFacetFilterProps {
  /** Directory route used as chip link pathname. */
  pathname: string;
  /** Accessible label for the chip row. */
  ariaLabel: string;
  /** Facet chips with counts; the "All" chip is added by this row. */
  facets: readonly DirectoryFacet[];
  /** Count behind the "All" chip. */
  total: number;
  /** URL query param name for the selected facet id. */
  paramName: string;
  /** Currently selected facet id from the URL, if any. */
  selectedId?: number;
  /** Current free-text query, preserved across chip links. */
  query?: string;
  /** Current sort, preserved across chip links (omitted when default). */
  sortBy?: string;
  /** Default sort value that should not appear in chip URLs. */
  defaultSortBy?: string;
  /** Extra query params to preserve (sidebar filters). */
  extraQuery?: Readonly<Record<string, string>>;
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
 * Shared URL-driven facet chip row for tutors / schools / test-centers.
 */
export function DirectoryFacetFilter({
  pathname,
  ariaLabel,
  facets,
  total,
  paramName,
  selectedId,
  query,
  sortBy,
  defaultSortBy = "rating",
  extraQuery,
}: DirectoryFacetFilterProps): ReactNode {
  const queryPart = {
    ...(query ? { q: query } : {}),
    ...(sortBy && sortBy !== defaultSortBy ? { sortBy } : {}),
    ...extraQuery,
  };

  const noneSelected = selectedId === undefined || Number.isNaN(selectedId);

  return (
    <nav aria-label={ariaLabel} className="mt-5 flex flex-wrap items-center gap-2">
      <FilterChip
        href={{ pathname, query: queryPart }}
        label="All"
        count={total}
        active={noneSelected}
      />

      {facets.map((facet) => (
        <FilterChip
          key={facet.id}
          href={{
            pathname,
            query: { ...queryPart, [paramName]: String(facet.id) },
          }}
          label={facet.label}
          count={facet.count}
          active={selectedId === facet.id}
        />
      ))}
    </nav>
  );
}
