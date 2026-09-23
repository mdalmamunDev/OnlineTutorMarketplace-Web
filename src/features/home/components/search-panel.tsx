import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config";
import { POPULAR_SEARCHES } from "../data/searches";

/**
 * Hero search field and popular-search chips.
 *
 * A plain GET form: submitting navigates to `/tutors?q=...`, so searching needs
 * no JavaScript and the query can be handed to the backend later.
 */
export function SearchPanel(): ReactNode {
  return (
    <div className="flex w-full flex-col gap-4">
      <form
        role="search"
        action={ROUTES.tutors}
        method="get"
        className="flex items-center gap-2 rounded-card border border-brand-200 bg-surface p-2 shadow-card sm:max-w-[32.5rem]"
      >
        <label htmlFor="hero-search" className="sr-only">
          Search subject, exam, or tutor name
        </label>
        <input
          id="hero-search"
          name="q"
          type="search"
          placeholder="Search subject, exam, or tutor name..."
          className="h-11 min-w-0 flex-1 rounded-control bg-transparent px-3 text-base text-ink placeholder:text-muted"
        />
        <button
          type="submit"
          className="h-11 shrink-0 rounded-control bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white transition-opacity hover:opacity-90"
        >
          Search
        </button>
      </form>

      <ul className="flex flex-wrap items-center gap-2 text-sm">
        <li className="text-muted">Popular:</li>
        {POPULAR_SEARCHES.map((term) => (
          <li key={term}>
            <Link
              href={{ pathname: ROUTES.tutors, query: { q: term } }}
              className="flex h-7 items-center rounded-full border border-brand-200 bg-surface px-3 text-[0.8125rem] text-ink transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              {term}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}