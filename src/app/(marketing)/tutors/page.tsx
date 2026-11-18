"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Container, DirectorySearchHeader } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  fetchTutors,
  fetchTutorSubjects,
  parseTutorSortBy,
  TutorResultCard,
  TutorSubjectFilter,
  TUTOR_SORT_OPTIONS,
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
 * `?q=`, `?subject=` (subject id), `?sortBy=`, and pagination params are read
 * on the client so browsing can react to auth session state and URL changes
 * without a full server round-trip.
 *
 * The layout follows `docs/design/find-a-tutor.svg`: a pale search band, a
 * subject tab row, a filter rail, and compact tutor result rows.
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
  const page = Number(searchParams.get("page") ?? 1) || 1;
  const limit = Number(searchParams.get("pageSize") ?? 10) || 10;

  const [tutors, setTutors] = useState<TutorListItem[]>([]);
  const [subjectFacets, setSubjectFacets] = useState<TutorSubjectFacet[]>([]);
  const [allCount, setAllCount] = useState(0);
  const [pagination, setPagination] = useState({ page, limit, totalCount: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);

    void (async () => {
      const subjectsResult = await fetchTutorSubjects();
      if (cancelled) return;

      const facets = subjectsResult.ok ? subjectsResult.data.subjects : [];
      setSubjectFacets(facets);

      // Prefer marketplace-wide total from subjects API for the All chip.
      // When searching tutors by name (`q`), use the list total instead.
      if (subjectsResult.ok && !query) {
        setAllCount(subjectsResult.data.allTutorCount);
      }

      const tutorsResult = await fetchTutors({
        q: query,
        subjectId,
        page,
        limit,
        sortBy,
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

      setIsLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [query, page, limit, subjectId, sortBy]);

  const filterFacets = subjectFacets.map((facet) => ({
    id: facet.id,
    label: facet.name,
    count: facet.tutorCount,
  }));

  const searchHiddenFields = {
    ...(subjectId !== undefined ? { subject: String(subjectId) } : {}),
    ...(sortBy !== "rating" ? { sortBy } : {}),
  };

  const onSortChange = (nextSortBy: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const parsed = parseTutorSortBy(nextSortBy);

    if (parsed === "rating") {
      params.delete("sortBy");
    } else {
      params.set("sortBy", parsed);
    }

    // Changing sort resets to the first page of results.
    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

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
      />

      {tutors.length > 0 ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <aside className="rounded-card border border-border bg-surface p-5 shadow-card">
            <h2 className="text-lg font-bold text-ink">Filter by</h2>

            {/* Price */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Price/Hour</legend>

              <div className="grid gap-3 text-sm text-body">
                {["Under $20", "$20 - $40", "$40 - $60", "$60+"].map((label) => (
                  <label key={label} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" className="size-4 accent-brand-500" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Lesson Format */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Mode</legend>

              <div className="grid gap-3 text-sm text-body">
                {["Online", "In-person", "Both"].map((label) => (
                  <label key={label} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" className="size-4 accent-brand-500" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Availability */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Availability</legend>

              <div className="grid gap-3 text-sm text-body">
                {["Available today", "This week", "Flexible"].map((label) => (
                  <label key={label} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" className="size-4 accent-brand-500" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Experience */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Experience</legend>

              <div className="grid gap-3 text-sm text-body">
                {["1-3 years", "3-5 years", "5+ years"].map((label) => (
                  <label key={label} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" className="size-4 accent-brand-500" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Rating */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Rating</legend>

              <div className="grid gap-3 text-sm text-body">
                {["4.5 & above", "4.0 & above", "3.5 & above"].map((label) => (
                  <label key={label} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" className="size-4 accent-brand-500" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Country */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Country</legend>

              <div className="relative mt-3">
                <input
                  type="text"
                  placeholder="Search country"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-body outline-none placeholder:text-gray-400 focus:border-brand-500"
                />
              </div>

              <div className="mt-3 grid max-h-48 gap-3 overflow-y-auto text-sm text-body">
                {[
                  "United States",
                  "United Kingdom",
                  "Canada",
                  "Australia",
                  "Germany",
                  "France",
                  "Bangladesh",
                  "India",
                  "Pakistan",
                  "United Arab Emirates",
                ].map((country) => (
                  <label key={country} className="flex cursor-pointer items-center gap-3">
                    <input type="checkbox" value={country} className="size-4 accent-brand-500" />
                    <span>{country}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <Link
              href={ROUTES.tutors}
              className="mt-8 block text-center text-sm font-bold text-brand-500 hover:text-brand-600"
            >
              Clear all filters
            </Link>
          </aside>
          <ul className="grid gap-4">
            {tutors.map((tutor, index) => (
              <TutorResultCard key={`${tutor.name}-${index}`} tutor={tutor} />
            ))}

            <PaginationComp total={pagination.totalCount} />
          </ul>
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
