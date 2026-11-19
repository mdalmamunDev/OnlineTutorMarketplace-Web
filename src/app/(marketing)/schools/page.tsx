"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Container, DirectorySearchHeader } from "@/components/layout";
import { PaginationComp } from "@/components/PaginationComp";
import { ROUTES } from "@/config";
import {
  clearOrgListFilters,
  fetchOrganizationEducationLevels,
  fetchOrganizations,
  hasOrgListFilters,
  ORG_SORT_OPTIONS,
  orgListFiltersToRecord,
  parseOrgListFilters,
  parseOrgSortBy,
  ProviderEducationLevelFilter,
  ProviderFiltersSidebar,
  ProviderResultCard,
  type OrgEducationLevelFacet,
  type ProviderProfile,
} from "@/features/providers";

const PAGE = {
  title: "Find a School",
} as const;

/**
 * Route: /schools — public school directory.
 * Backed by `GET /api/v1/organizations?type=school`.
 * Education-level chips come from `GET /organizations/education-levels`.
 */
export default function Page() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() || undefined;
  const levelParam = searchParams.get("educationLevelId")?.trim() || undefined;
  const educationLevelId = (() => {
    if (!levelParam) return undefined;
    const parsed = Number(levelParam);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
  })();
  const sortBy = parseOrgSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseOrgListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [schools, setSchools] = useState<ProviderProfile[]>([]);
  const [levelFacets, setLevelFacets] = useState<OrgEducationLevelFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [pagination, setPagination] = useState({ page, limit, totalCount: 0 });
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const filterRecord = orgListFiltersToRecord(filters);
  const filtersActive = hasOrgListFilters(filters) || educationLevelId !== undefined;

  const fetchKey = [
    query ?? "",
    educationLevelId ?? "",
    page,
    limit,
    sortBy,
    filters.country ?? "",
    filters.city ?? "",
    filters.facilityId ?? "",
  ].join("|");
  const isLoading = loadedKey !== fetchKey;

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const levelsResult = await fetchOrganizationEducationLevels();
      if (cancelled) return;

      const facets = levelsResult.ok ? levelsResult.data.educationLevels : [];
      setLevelFacets(facets);

      if (levelsResult.ok && !query) {
        setAllCount(levelsResult.data.allSchoolCount);
      }

      const result = await fetchOrganizations({
        kind: "school",
        q: query,
        page,
        limit,
        sortBy,
        country: filters.country,
        city: filters.city,
        educationLevelId,
        facilityId: filters.facilityId,
      });
      if (cancelled) return;

      if (result.ok) {
        setSchools(result.data.data);
        const totalCount =
          result.data.pagination?.totalCount ?? result.data.data.length;
        setPagination({ page, limit, totalCount });

        if (educationLevelId === undefined) {
          setAllCount(totalCount);
        }
      } else {
        setSchools([]);
        setPagination((prev) => ({ ...prev, totalCount: 0 }));
        if (educationLevelId === undefined) setAllCount(0);
      }

      setLoadedKey(fetchKey);
    })();

    return () => {
      cancelled = true;
    };
  }, [
    fetchKey,
    query,
    page,
    limit,
    sortBy,
    filters.country,
    filters.city,
    filters.facilityId,
    educationLevelId,
  ]);

  const onSortChange = (nextSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const parsed = parseOrgSortBy(nextSortBy);
    if (parsed === "rating") params.delete("sortBy");
    else params.set("sortBy", parsed);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const filterFacets = levelFacets.map((facet) => ({
    id: facet.id,
    label: facet.name,
    count: facet.schoolCount,
  }));

  const searchHiddenFields = {
    ...(educationLevelId !== undefined
      ? { educationLevelId: String(educationLevelId) }
      : {}),
    ...(sortBy !== "rating" ? { sortBy } : {}),
    ...filterRecord,
  };

  const clearFiltersHref = (() => {
    const params = clearOrgListFilters(new URLSearchParams(searchParams.toString()));
    params.delete("educationLevelId");
    params.delete("page");
    const qs = params.toString();
    return qs ? `${ROUTES.schools}?${qs}` : ROUTES.schools;
  })();

  const showSidebarLayout = schools.length > 0 || filtersActive;

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.schools}
        searchLabel="Search schools"
        placeholder="Search schools by name, city, or program..."
        query={query}
        hiddenFields={searchHiddenFields}
      />

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-[1.375rem] font-medium text-ink">
          {isLoading
            ? "Searching schools…"
            : `${pagination.totalCount} ${pagination.totalCount === 1 ? "school" : "schools"} found`}
        </p>
        <label className="hidden items-center gap-2 rounded-control border border-border bg-surface px-4 py-2 text-sm text-body sm:flex">
          <span className="text-muted">Sort by:</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="bg-transparent font-bold text-ink focus:outline-none"
          >
            {ORG_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ProviderEducationLevelFilter
        facets={filterFacets}
        total={allCount}
        query={query}
        educationLevelId={
          educationLevelId !== undefined ? String(educationLevelId) : undefined
        }
        sortBy={sortBy}
        extraQuery={filterRecord}
      />

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <ProviderFiltersSidebar
            kind="school"
            filters={filters}
            directoryHref={ROUTES.schools}
          />

          {schools.length > 0 ? (
            <ul className="grid gap-4">
              {schools.map((school) => (
                <ProviderResultCard key={school.userId} provider={school} />
              ))}
              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : isLoading ? null : (
            <div className="rounded-feature border border-border bg-surface px-6 py-14 text-center shadow-card">
              <h2 className="text-lg font-bold text-ink">No schools match that search</h2>
              <p className="mt-2 text-[0.9375rem] text-muted">
                Try another name or clear the filters to see every school.
              </p>
              <Link
                href={clearFiltersHref}
                className="mt-6 inline-flex h-10 items-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white"
              >
                Clear filters
              </Link>
            </div>
          )}
        </div>
      ) : isLoading ? null : (
        <div className="mt-8 rounded-feature border border-border bg-surface px-6 py-14 text-center shadow-card">
          <h2 className="text-lg font-bold text-ink">No schools match that search</h2>
          <p className="mt-2 text-[0.9375rem] text-muted">
            Try another name or city, or clear the search to see every school.
          </p>
          <Link
            href={ROUTES.schools}
            className="mt-6 inline-flex h-10 items-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white"
          >
            Clear search
          </Link>
        </div>
      )}
    </Container>
  );
}
