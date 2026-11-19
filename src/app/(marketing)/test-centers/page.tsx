"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Container, DirectorySearchHeader } from "@/components/layout";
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
  ProviderExamFilter,
  ProviderFiltersSidebar,
  ProviderResultCard,
  type OrgCenterExamFacet,
  type ProviderProfile,
} from "@/features/providers";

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
  const examParam = searchParams.get("examId")?.trim() || undefined;
  const examId = (() => {
    if (!examParam) return undefined;
    const parsed = Number(examParam);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
  })();
  const sortBy = parseOrgSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseOrgListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [centers, setCenters] = useState<ProviderProfile[]>([]);
  const [examFacets, setExamFacets] = useState<OrgCenterExamFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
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

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const examsResult = await fetchOrganizationExams();
      if (cancelled) return;

      const facets = examsResult.ok ? examsResult.data.exams : [];
      setExamFacets(facets);

      if (examsResult.ok && !query) {
        setAllCount(examsResult.data.allCenterCount);
      }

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
        setCenters(result.data.data);
        const totalCount =
          result.data.pagination?.totalCount ?? result.data.data.length;
        setPagination({ page, limit, totalCount });

        if (examId === undefined) {
          setAllCount(totalCount);
        }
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

  const onSortChange = (nextSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const parsed = parseOrgSortBy(nextSortBy);
    if (parsed === "rating") params.delete("sortBy");
    else params.set("sortBy", parsed);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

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

  const showSidebarLayout = centers.length > 0 || filtersActive;

  return (
    <Container size="landing" className="flex flex-1 flex-col pb-16 pt-5 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.testCenters}
        searchLabel="Search test centers"
        placeholder="Search test centers by exam or city..."
        query={query}
        hiddenFields={searchHiddenFields}
      />

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-lg font-medium text-ink" role="status">
          {isLoading
            ? "Searching test centers…"
            : `${pagination.totalCount} ${
                pagination.totalCount === 1 ? "test center" : "test centers"
              } found`}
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

      <ProviderExamFilter
        facets={filterFacets}
        total={allCount}
        query={query}
        examId={examId !== undefined ? String(examId) : undefined}
        sortBy={sortBy}
        extraQuery={filterRecord}
      />

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <ProviderFiltersSidebar
            kind="test-center"
            filters={filters}
            directoryHref={ROUTES.testCenters}
          />

          {centers.length > 0 ? (
            <ul className="grid gap-5">
              {centers.map((center) => (
                <ProviderResultCard key={center.userId} provider={center} />
              ))}
              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : isLoading ? null : (
            <div className="rounded-feature border border-border bg-surface px-6 py-14 text-center shadow-card">
              <h2 className="text-lg font-bold text-ink">No test centers match that search</h2>
              <p className="mt-2 text-[0.9375rem] text-muted">
                Try another exam or clear the filters to see every center.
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
          <h2 className="text-lg font-bold text-ink">No test centers match that search</h2>
          <p className="mt-2 text-[0.9375rem] text-muted">
            Try an exam such as SAT or IELTS, or clear the search to see every center.
          </p>
          <Link
            href={ROUTES.testCenters}
            className="mt-6 inline-flex h-10 items-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white"
          >
            Clear search
          </Link>
        </div>
      )}
    </Container>
  );
}
