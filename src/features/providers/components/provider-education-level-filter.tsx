import Link from "next/link";
import type { ReactNode } from "react";
import type { UrlObject } from "url";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";

export interface EducationLevelFacet {
  id: number;
  label: string;
  count: number;
}

interface ProviderEducationLevelFilterProps {
  /** Education-level chips with school counts; the "All" chip is added by this row. */
  facets: readonly EducationLevelFacet[];
  /** Schools matching the free-text query, i.e. the count behind "All". */
  total: number;
  /** Current query, carried across so picking a chip never drops it. */
  query?: string;
  /** Currently selected education level id from `?educationLevelId=`, if any. */
  educationLevelId?: string;
  /** Current sort, carried across chip links. */
  sortBy?: string;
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
 * Education-level chip row for `/schools`, backed by `org_school_cat_education_levels`.
 *
 * Chips are links: each one is a `?educationLevelId=<id>` URL that the page
 * passes through to `GET /organizations?type=school&educationLevelId=`.
 */
export function ProviderEducationLevelFilter({
  facets,
  total,
  query,
  educationLevelId,
  sortBy,
  extraQuery,
}: ProviderEducationLevelFilterProps): ReactNode {
  const selectedId = educationLevelId ? Number(educationLevelId) : undefined;
  const queryPart = {
    ...(query ? { q: query } : {}),
    ...(sortBy && sortBy !== "rating" ? { sortBy } : {}),
    ...extraQuery,
  };

  return (
    <nav
      aria-label="Filter schools by education level"
      className="mt-5 flex flex-wrap items-center gap-2"
    >
      <FilterChip
        href={{ pathname: ROUTES.schools, query: queryPart }}
        label="All"
        count={total}
        active={selectedId === undefined || Number.isNaN(selectedId)}
      />

      {facets.map((facet) => (
        <FilterChip
          key={facet.id}
          href={{
            pathname: ROUTES.schools,
            query: { ...queryPart, educationLevelId: String(facet.id) },
          }}
          label={facet.label}
          count={facet.count}
          active={selectedId === facet.id}
        />
      ))}
    </nav>
  );
}
