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
import { StudentRoleWarning } from "@/components/student-role-warning";
import { ROUTES } from "@/config";
import {
  clearTutorListFilters,
  fetchTutors,
  fetchTutorSubjects,
  hasTutorListFilters,
  parseTutorListFilters,
  parseTutorSortBy,
  TutorFiltersSidebar,
  TutorResultCard,
  TUTOR_SORT_OPTIONS,
  tutorListFiltersToRecord,
  type TutorListItem,
  type TutorSubjectFacet,
} from "@/features/tutors";
import {
  parsePositiveIntParam,
  pushSortParam,
} from "@/lib/url/directory-params";

const PAGE = {
  title: "Find a Tutor",
} as const;

/**
 * Route: /tutors - the tutor search screen.
 *
 * Search, subject chips, sort, and sidebar filters are all URL-driven so views
 * stay shareable and update without a full page reload.
 */
export default function Page() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() || undefined;
  const subjectId = parsePositiveIntParam(searchParams, "subject");
  const sortBy = parseTutorSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseTutorListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [tutors, setTutors] = useState<TutorListItem[]>([]);
  const [subjectFacets, setSubjectFacets] = useState<TutorSubjectFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [pagination, setPagination] = useState({ page, limit, totalCount: 0 });
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const filterRecord = tutorListFiltersToRecord(filters);
  const filtersActive = hasTutorListFilters(filters) || subjectId !== undefined;

  const fetchKey = [
    query ?? "",
    subjectId ?? "",
    page,
    limit,
    sortBy,
    filters.mode ?? "",
    filters.experience ?? "",
    filters.minPrice ?? "",
    filters.maxPrice ?? "",
    filters.minRating ?? "",
  ].join("|");
  const isLoading = loadedKey !== fetchKey;

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      // Fetch in parallel and commit once — avoids chips painting before cards.
      const [subjectsResult, tutorsResult] = await Promise.all([
        fetchTutorSubjects(),
        fetchTutors({
          q: query,
          subjectId,
          page,
          limit,
          sortBy,
          mode: filters.mode,
          experience: filters.experience,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          minRating: filters.minRating,
        }),
      ]);
      if (cancelled) return;

      const facets = subjectsResult.ok ? subjectsResult.data.subjects : [];
      let nextAllCount = 0;
      if (subjectsResult.ok && !query) {
        nextAllCount = subjectsResult.data.allTutorCount;
      }

      if (tutorsResult.ok) {
        const totalCount =
          tutorsResult.data.pagination?.totalCount ?? tutorsResult.data.data.length;
        setTutors(tutorsResult.data.data);
        setPagination((prev) => ({ ...prev, totalCount }));
        if (subjectId === undefined) nextAllCount = totalCount;
      } else {
        setTutors([]);
        setPagination((prev) => ({ ...prev, totalCount: 0 }));
        if (subjectId === undefined) nextAllCount = 0;
      }

      setSubjectFacets(facets);
      setAllCount(nextAllCount);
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
    subjectId,
    sortBy,
    filters.mode,
    filters.experience,
    filters.minPrice,
    filters.maxPrice,
    filters.minRating,
  ]);

  const filterFacets = subjectFacets.map((facet) => ({
    id: facet.id,
    label: facet.name,
    count: facet.tutorCount,
  }));

  const searchHiddenFields = {
    ...(subjectId !== undefined ? { subject: String(subjectId) } : {}),
    ...(sortBy !== "rating" ? { sortBy } : {}),
    ...filterRecord,
  };

  const clearFiltersHref = (() => {
    const params = clearTutorListFilters(new URLSearchParams(searchParams.toString()));
    params.delete("subject");
    params.delete("page");
    const qs = params.toString();
    return qs ? `${ROUTES.tutors}?${qs}` : ROUTES.tutors;
  })();

  const showSidebarLayout = tutors.length > 0 || filtersActive || isLoading;

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <StudentRoleWarning />

      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.tutors}
        searchLabel="Search tutors"
        placeholder="Search tutors by name, subject, or exam..."
        query={query}
        hiddenFields={searchHiddenFields}
      />

      <DirectoryResultsToolbar
        isLoading={isLoading}
        totalCount={pagination.totalCount}
        entityLabel="tutor"
        entityLabelPlural="tutors"
        sortBy={sortBy}
        sortOptions={TUTOR_SORT_OPTIONS}
        onSortChange={(next) =>
          pushSortParam(router, pathname, searchParams, parseTutorSortBy(next))
        }
      />

      {isLoading ? (
        <DirectoryFacetSkeleton />
      ) : (
        <DirectoryFacetFilter
          pathname={ROUTES.tutors}
          ariaLabel="Filter tutors by subject"
          facets={filterFacets}
          total={allCount}
          paramName="subject"
          selectedId={subjectId}
          query={query}
          sortBy={sortBy}
          extraQuery={filterRecord}
        />
      )}

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <TutorFiltersSidebar filters={filters} />

          {isLoading ? (
            <DirectoryResultsSkeleton count={limit} />
          ) : tutors.length > 0 ? (
            <ul className="grid gap-4">
              {tutors.map((tutor) => (
                <TutorResultCard key={tutor.userId} tutor={tutor} />
              ))}
              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : (
            <DirectoryEmptyState
              title="No tutors match that search"
              description="Try another subject or clear the filters to see every tutor on the marketplace."
              clearHref={clearFiltersHref}
            />
          )}
        </div>
      ) : (
        <DirectoryEmptyState
          spaced
          title="No tutors match that search"
          description="Try another subject or clear the filters to see every tutor on the marketplace."
          clearHref={ROUTES.tutors}
          clearLabel="Clear search"
        />
      )}
    </Container>
  );
}
