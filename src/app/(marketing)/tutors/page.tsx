import type { Metadata } from "next";
import Link from "next/link";
import { Container, DirectorySearchHeader } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  readSearchParam,
  searchTutors,
  subjectFacets,
  TutorResultCard,
  TutorSubjectFilter,
  TUTORS,
} from "@/features/tutors";
import { PaginationComp } from "@/components/PaginationComp";

const PAGE = {
  title: "Find a Tutor",
  description:
    "Search verified tutors by name, subject, or exam, then open a profile to read reviews and book a session.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

interface PageProps {
  searchParams: Promise<{ q?: string | string[]; subject?: string | string[] }>;
}

/**
 * Route: /tutors - the tutor search screen.
 *
 * `?q=` and `?subject=` are read on the server, which is the URL the landing
 * page's hero search already submits to, so searching and filtering ship as
 * plain links and a GET form with no client JavaScript.
 *
 * The layout follows `docs/design/find-a-tutor.svg`: a pale search band, a
 * subject tab row, a filter rail, and compact tutor result rows.
 */
export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = {
    query: readSearchParam(params.q),
    subject: readSearchParam(params.subject),
  };

  const tutors = searchTutors(TUTORS, search);
  const matchedQuery = searchTutors(TUTORS, { query: search.query });

  const onChange = (a: any) => {
    console.log(a);
  }

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.tutors}
        searchLabel="Search tutors"
        placeholder="Search tutors by name, subject, or exam..."
        query={search.query}
        hiddenFields={search.subject ? { subject: search.subject } : undefined}
      />

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-[1.375rem] font-medium text-ink">
          {tutors.length} {tutors.length === 1 ? "tutor" : "tutors"} found
        </p>
        <label className="hidden items-center gap-2 rounded-control border border-border bg-surface px-4 py-2 text-sm text-body sm:flex">
          <span className="text-muted">Sort by:</span>
          <select defaultValue="Recommended" className="bg-transparent font-bold text-ink focus:outline-none">
            {
              ["Recommended", "Top Rated", "Less Rated"].map((item, index) => (
                <option key={index} value={item}>{item}</option>
              ))
            }
          </select>
        </label>
      </div>

      <TutorSubjectFilter
        facets={subjectFacets(TUTORS, search.query)}
        total={matchedQuery.length}
        query={search.query}
        subject={search.subject}
      />

      {tutors.length > 0 ? (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[17.5rem_minmax(0,1fr)]">
          <aside className="rounded-card border border-border bg-surface p-5 shadow-card">
            <h2 className="text-lg font-bold text-ink">Filter by</h2>

            {/* Price */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">
                Price/Hour
              </legend>

              <div className="grid gap-3 text-sm text-body">
                {[
                  "Under $20",
                  "$20 - $40",
                  "$40 - $60",
                  "$60+",
                ].map((label) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Lesson Format */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">
                Mode
              </legend>

              <div className="grid gap-3 text-sm text-body">
                {["Online", "In-person", "Both"].map((label) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Availability */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">
                Availability
              </legend>

              <div className="grid gap-3 text-sm text-body">
                {[
                  "Available today",
                  "This week",
                  "Flexible",
                ].map((label) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Experience */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">
                Experience
              </legend>

              <div className="grid gap-3 text-sm text-body">
                {["1-3 years", "3-5 years", "5+ years"].map((label) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Rating */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">
                Rating
              </legend>

              <div className="grid gap-3 text-sm text-body">
                {[
                  "4.5 & above",
                  "4.0 & above",
                  "3.5 & above",
                ].map((label) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      className="size-4 accent-brand-500"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Country */}
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Country</legend>

              {/* Search */}
              <div className="relative mt-3">
                <input
                  type="text"
                  placeholder="Search country"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-body outline-none placeholder:text-gray-400 focus:border-brand-500"
                />
              </div>

              {/* Countries */}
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
                  <label
                    key={country}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      value={country}
                      className="size-4 accent-brand-500"
                    />

                    <span>{country}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Clear Filters */}
            <Link
              href={ROUTES.tutors}
              className="mt-8 block text-center text-sm font-bold text-brand-500 hover:text-brand-600"
            >
              Clear all filters
            </Link>
          </aside>
          <ul className="grid gap-4">
            {tutors.map((tutor) => (
              <TutorResultCard key={tutor.slug} tutor={tutor} />
            ))}

            <PaginationComp total={100} />
          </ul>
        </div>
      ) : (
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