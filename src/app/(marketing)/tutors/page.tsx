import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, SearchIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  readSearchParam,
  searchTutors,
  subjectFacets,
  TutorResultCard,
  TutorSubjectFilter,
  TUTORS,
} from "@/features/tutors";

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
 * No tutor-list mockup exists. The layout follows the sibling list screen in
 * `docs/design/find-a-school.svg` (back row, search field, result count,
 * subject chips, result rows with a trailing call to action) with the result
 * rows carrying tutor content; the profile screen is `find-a-tutor.svg`.
 */
export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = {
    query: readSearchParam(params.q),
    subject: readSearchParam(params.subject),
  };

  const tutors = searchTutors(TUTORS, search);
  const matchedQuery = searchTutors(TUTORS, { query: search.query });

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <div className="flex items-center gap-3">
        <Link
          href={ROUTES.home}
          aria-label="Back to home"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:text-brand-600"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>
        <h1 className="font-display text-[1.75rem] font-bold text-ink">{PAGE.title}</h1>
      </div>

      {/* The selected subject rides along as a hidden field so re-running the
          search keeps the chip the visitor picked. */}
      <form
        role="search"
        action={ROUTES.tutors}
        method="get"
        className="mt-6 flex items-center gap-3 rounded-card border border-border bg-surface p-1.5 pl-5"
      >
        <SearchIcon className="size-5 shrink-0 text-muted" />
        <label htmlFor="tutor-search" className="sr-only">
          Search tutors
        </label>
        <input
          id="tutor-search"
          name="q"
          type="search"
          defaultValue={search.query ?? ""}
          placeholder="Search tutors by name, subject, or exam..."
          className="h-11 min-w-0 flex-1 bg-transparent text-lg text-ink placeholder:text-muted focus:outline-none"
        />
        {search.subject ? <input type="hidden" name="subject" value={search.subject} /> : null}
        <button
          type="submit"
          className="h-[2.6875rem] shrink-0 rounded-[0.625rem] bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white transition-opacity hover:opacity-90"
        >
          Search
        </button>
      </form>

      <p className="mt-6 text-[1.375rem] font-medium text-ink">
        {tutors.length} {tutors.length === 1 ? "tutor" : "tutors"} found
      </p>

      <TutorSubjectFilter
        facets={subjectFacets(TUTORS, search.query)}
        total={matchedQuery.length}
        query={search.query}
        subject={search.subject}
      />

      {tutors.length > 0 ? (
        <ul className="mt-8 grid gap-5">
          {tutors.map((tutor) => (
            <TutorResultCard key={tutor.slug} tutor={tutor} />
          ))}
        </ul>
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