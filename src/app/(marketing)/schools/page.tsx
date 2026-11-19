"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Container,
  DirectoryEmptyState,
  DirectoryFacetFilter,
  DirectoryFacetSkeleton,
  DirectoryResultsSkeleton,
  DirectoryResultsToolbar,
  DirectorySearchHeader,
} from "@/components/layout";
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
  ProviderFiltersSidebar,
  SchoolResultCard,
  type OrgEducationLevelFacet,
  type ProviderProfile,
} from "@/features/providers";
import {
  parsePositiveIntParam,
  pushSortParam,
} from "@/lib/url/directory-params";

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
  const educationLevelId = parsePositiveIntParam(searchParams, "educationLevelId");
  const sortBy = parseOrgSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseOrgListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [schools, setSchools] = useState<ProviderProfile[]>([]);
  const [levelFacets, setLevelFacets] = useState<OrgEducationLevelFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [facetsReady, setFacetsReady] = useState(false);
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

  // Education-level chips are catalog data — keep them mounted across filter changes.
  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const levelsResult = await fetchOrganizationEducationLevels();
      if (cancelled) return;

      if (levelsResult.ok) {
        setLevelFacets(levelsResult.data.educationLevels);
        if (!query) setAllCount(levelsResult.data.allSchoolCount);
      } else {
        setLevelFacets([]);
      }
      setFacetsReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [query]);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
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
        const totalCount =
          result.data.pagination?.totalCount ?? result.data.data.length;
        setSchools(result.data.data);
        setPagination({ page, limit, totalCount });
        if (educationLevelId === undefined) setAllCount(totalCount);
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

  const showSidebarLayout = schools.length > 0 || filtersActive || isLoading;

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

      <DirectoryResultsToolbar
        isLoading={isLoading}
        totalCount={pagination.totalCount}
        entityLabel="school"
        entityLabelPlural="schools"
        sortBy={sortBy}
        sortOptions={ORG_SORT_OPTIONS}
        onSortChange={(next) =>
          pushSortParam(router, pathname, searchParams, parseOrgSortBy(next))
        }
      />

      {!facetsReady ? (
        <DirectoryFacetSkeleton />
      ) : (
        <DirectoryFacetFilter
          pathname={ROUTES.schools}
          ariaLabel="Filter schools by education level"
          facets={filterFacets}
          total={allCount}
          paramName="educationLevelId"
          selectedId={educationLevelId}
          query={query}
          sortBy={sortBy}
          extraQuery={filterRecord}
        />
      )}

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <ProviderFiltersSidebar
            kind="school"
            filters={filters}
            directoryHref={ROUTES.schools}
          />

          {isLoading ? (
            <DirectoryResultsSkeleton count={limit} />
          ) : schools.length > 0 ? (
            <ul className="grid gap-4">
              {schools.map((school) => (
                <SchoolResultCard key={school.userId} school={school} />
              ))}
              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : (
            <DirectoryEmptyState
              title="No schools match that search"
              description="Try another name or clear the filters to see every school."
              clearHref={clearFiltersHref}
            />
          )}
        </div>
      ) : (
        <DirectoryEmptyState
          spaced
          title="No schools match that search"
          description="Try another name or city, or clear the search to see every school."
          clearHref={ROUTES.schools}
          clearLabel="Clear search"
        />
      )}
    </Container>
  );
}
