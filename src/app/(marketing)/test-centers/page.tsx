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
  fetchOrganizationExams,
  fetchOrganizations,
  hasOrgListFilters,
  ORG_SORT_OPTIONS,
  orgListFiltersToRecord,
  parseOrgListFilters,
  parseOrgSortBy,
  ProviderFiltersSidebar,
  TestCenterResultCard,
  type OrgCenterExamFacet,
  type ProviderProfile,
} from "@/features/providers";
import {
  parsePositiveIntParam,
  pushSortParam,
} from "@/lib/url/directory-params";

const PAGE = {
  title: "Find a Test Center",
} as const;

/**
 * Route: /test-centers — public test-center directory.
 * Backed by `GET /api/v1/organizations?type=center`.
 * Exam chips come from `GET /organizations/exams` (`org_center_exams`).
 */
export default function Page() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() || undefined;
  const examId = parsePositiveIntParam(searchParams, "examId");
  const sortBy = parseOrgSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseOrgListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [centers, setCenters] = useState<ProviderProfile[]>([]);
  const [examFacets, setExamFacets] = useState<OrgCenterExamFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [facetsReady, setFacetsReady] = useState(false);
  const [pagination, setPagination] = useState({ page, limit, totalCount: 0 });
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const filterRecord = orgListFiltersToRecord(filters);
  const filtersActive = hasOrgListFilters(filters) || examId !== undefined;

  const fetchKey = [
    query ?? "",
    examId ?? "",
    page,
    limit,
    sortBy,
    filters.country ?? "",
    filters.city ?? "",
  ].join("|");
  const isLoading = loadedKey !== fetchKey;

  // Exam chips are catalog data — keep them mounted across filter changes.
  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const examsResult = await fetchOrganizationExams();
      if (cancelled) return;

      if (examsResult.ok) {
        setExamFacets(examsResult.data.exams);
        if (!query) setAllCount(examsResult.data.allCenterCount);
      } else {
        setExamFacets([]);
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
        kind: "test-center",
        q: query,
        page,
        limit,
        sortBy,
        country: filters.country,
        city: filters.city,
        examId,
      });
      if (cancelled) return;

      if (result.ok) {
        const totalCount =
          result.data.pagination?.totalCount ?? result.data.data.length;
        setCenters(result.data.data);
        setPagination({ page, limit, totalCount });
        if (examId === undefined) setAllCount(totalCount);
      } else {
        setCenters([]);
        setPagination((prev) => ({ ...prev, totalCount: 0 }));
        if (examId === undefined) setAllCount(0);
      }

      setLoadedKey(fetchKey);
    })();

    return () => {
      cancelled = true;
    };
  }, [fetchKey, query, page, limit, sortBy, filters.country, filters.city, examId]);

  const filterFacets = examFacets.map((facet) => ({
    id: facet.id,
    label: facet.name,
    count: facet.centerCount,
  }));

  const searchHiddenFields = {
    ...(examId !== undefined ? { examId: String(examId) } : {}),
    ...(sortBy !== "rating" ? { sortBy } : {}),
    ...filterRecord,
  };

  const clearFiltersHref = (() => {
    const params = clearOrgListFilters(new URLSearchParams(searchParams.toString()));
    params.delete("examId");
    params.delete("page");
    const qs = params.toString();
    return qs ? `${ROUTES.testCenters}?${qs}` : ROUTES.testCenters;
  })();

  const showSidebarLayout = centers.length > 0 || filtersActive || isLoading;

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.testCenters}
        searchLabel="Search test centers"
        placeholder="Search test centers by exam or city..."
        query={query}
        hiddenFields={searchHiddenFields}
      />

      <DirectoryResultsToolbar
        isLoading={isLoading}
        totalCount={pagination.totalCount}
        entityLabel="test center"
        entityLabelPlural="test centers"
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
          pathname={ROUTES.testCenters}
          ariaLabel="Filter test centers by exam"
          facets={filterFacets}
          total={allCount}
          paramName="examId"
          selectedId={examId}
          query={query}
          sortBy={sortBy}
          extraQuery={filterRecord}
        />
      )}

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <ProviderFiltersSidebar
            kind="test-center"
            filters={filters}
            directoryHref={ROUTES.testCenters}
          />

          {isLoading ? (
            <DirectoryResultsSkeleton count={limit} />
          ) : centers.length > 0 ? (
            <ul className="grid gap-4">
              {centers.map((center) => (
                <TestCenterResultCard key={center.userId} center={center} />
              ))}
              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : (
            <DirectoryEmptyState
              title="No test centers match that search"
              description="Try another exam or clear the filters to see every center."
              clearHref={clearFiltersHref}
            />
          )}
        </div>
      ) : (
        <DirectoryEmptyState
          spaced
          title="No test centers match that search"
          description="Try an exam such as SAT or IELTS, or clear the search to see every center."
          clearHref={ROUTES.testCenters}
          clearLabel="Clear search"
        />
      )}
    </Container>
  );
}
