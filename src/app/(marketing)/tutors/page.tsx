"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Container, DirectorySearchHeader } from "@/components/layout";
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
  TutorSubjectFilter,
  TUTOR_SORT_OPTIONS,
  tutorListFiltersToRecord,
  type TutorListItem,
  type TutorSubjectFacet,
} from "@/features/tutors";
import { PaginationComp } from "@/components/PaginationComp";
import { StudentRoleWarning } from "@/components/student-role-warning";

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
  const subjectParam = searchParams.get("subject")?.trim() || undefined;
  const subjectId = (() => {
    if (!subjectParam) return undefined;
    const parsed = Number(subjectParam);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
  })();
  const sortBy = parseTutorSortBy(searchParams.get("sortBy"));
  const filters = useMemo(() => parseTutorListFilters(searchParams), [searchParams]);
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [tutors, setTutors] = useState<TutorListItem[]>([]);
  const [subjectFacets, setSubjectFacets] = useState<TutorSubjectFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [pagination, setPagination] = useState({ page, limit, totalCount: 0 });
  /** Marks which URL/filter snapshot the list currently reflects. */
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const filterRecord = tutorListFiltersToRecord(filters);
  const filtersActive = hasTutorListFilters(filters);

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
      const subjectsResult = await fetchTutorSubjects();
      if (cancelled) return;

      const facets = subjectsResult.ok ? subjectsResult.data.subjects : [];
      setSubjectFacets(facets);

      if (subjectsResult.ok && !query) {
        setAllCount(subjectsResult.data.allTutorCount);
      }

      const tutorsResult = await fetchTutors({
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
      });

      if (cancelled) return;

      if (tutorsResult.ok) {
        setTutors(tutorsResult.data.data);
        const totalCount =
          tutorsResult.data.pagination?.totalCount ?? tutorsResult.data.data.length;
        setPagination((prev) => ({ ...prev, totalCount }));

        if (!subjectId) {
          setAllCount(totalCount);
        }
      } else {
        setTutors([]);
        setPagination((prev) => ({ ...prev, totalCount: 0 }));
        if (!subjectId) setAllCount(0);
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
    params.delete("page");
    const qs = params.toString();
    return qs ? `${ROUTES.tutors}?${qs}` : ROUTES.tutors;
  })();

  const onSortChange = (nextSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const parsed = parseTutorSortBy(nextSortBy);

    if (parsed === "rating") {
      params.delete("sortBy");
    } else {
      params.set("sortBy", parsed);
    }

    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const showSidebarLayout = tutors.length > 0 || filtersActive;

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

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-[1.375rem] font-medium text-ink">
          {isLoading
            ? "Searching tutors…"
            : `${pagination.totalCount} ${pagination.totalCount === 1 ? "tutor" : "tutors"} found`}
        </p>
        <label className="hidden items-center gap-2 rounded-control border border-border bg-surface px-4 py-2 text-sm text-body sm:flex">
          <span className="text-muted">Sort by:</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="bg-transparent font-bold text-ink focus:outline-none"
          >
            {TUTOR_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <TutorSubjectFilter
        facets={filterFacets}
        total={allCount}
        query={query}
        subject={subjectId !== undefined ? String(subjectId) : undefined}
        sortBy={sortBy}
        extraQuery={filterRecord}
      />

      {showSidebarLayout ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <TutorFiltersSidebar filters={filters} />

          {tutors.length > 0 ? (
            <ul className="grid gap-4">
              {tutors.map((tutor, index) => (
                <TutorResultCard key={`${tutor.name}-${index}`} tutor={tutor} />
              ))}

              <PaginationComp total={pagination.totalCount} />
            </ul>
          ) : isLoading ? null : (
            <div className="rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card">
              <h2 className="text-lg font-semibold text-ink">No tutors match that search</h2>
              <p className="mx-auto mt-2 max-w-md text-[0.9375rem] text-muted">
                Try another subject or clear the filters to see every tutor on the marketplace.
              </p>
              <Link
                href={clearFiltersHref}
                className="mt-6 inline-flex h-10 items-center rounded-full bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white transition-opacity hover:opacity-90"
              >
                Clear filters
              </Link>
            </div>
          )}
        </div>
      ) : isLoading ? null : (
        <div className="mt-8 rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card">
          <h2 className="text-lg font-semibold text-ink">No tutors match that search</h2>
          <p className="mx-auto mt-2 max-w-md text-[0.9375rem] text-muted">
            Try another subject or clear the filters to see every tutor on the marketplace.
          </p>
          <Link
            href={ROUTES.tutors}
            className="mt-6 inline-flex h-10 items-center rounded-full bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white transition-opacity hover:opacity-90"
          >
            Clear filters
          </Link>
        </div>
      )}
    </Container>
  );
}
