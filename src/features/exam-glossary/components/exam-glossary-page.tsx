import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  GLOSSARY_COUNTRIES,
  GLOSSARY_COUNTRY_ENTRIES,
  GLOSSARY_ENTRIES,
} from "../data/glossary";
import type { GlossaryEntry } from "../types";
import { CountryBrowser } from "./country-browser";
import { CountryExamDirectory } from "./country-exam-directory";
import { ExamDirectory } from "./exam-directory";

interface ExamGlossaryPageProps {
  query: string;
  countryFilter: string;
}

function matchesEntry(entry: GlossaryEntry, query: string, countryFilter: string): boolean {
  const searchableText = [
    entry.acronym,
    entry.name,
    entry.country,
    entry.level,
    entry.summary,
  ]
    .join(" ")
    .toLowerCase();
  const matchesQuery = !query || searchableText.includes(query.toLowerCase());
  const matchesCountry = !countryFilter || entry.countryValue === countryFilter;

  return matchesQuery && matchesCountry;
}

function entriesForCountry(country: string): readonly GlossaryEntry[] {
  return (
    GLOSSARY_COUNTRY_ENTRIES[country] ??
    GLOSSARY_ENTRIES.filter((entry) => entry.countryValue === country)
  );
}

export function ExamGlossaryPage({
  query,
  countryFilter,
}: ExamGlossaryPageProps): ReactNode {
  const normalizedQuery = query.trim();
  const normalizedCountry = countryFilter.trim();
  const sourceEntries = normalizedCountry
    ? entriesForCountry(normalizedCountry)
    : GLOSSARY_ENTRIES;
  const entries = sourceEntries.filter((entry) =>
    matchesEntry(entry, normalizedQuery, normalizedCountry),
  );

  if (normalizedCountry) {
    const country = GLOSSARY_COUNTRIES.find((item) => item.filter === normalizedCountry);

    return (
      <CountryExamDirectory
        country={country?.name ?? normalizedCountry}
        examCount={country?.count ?? entries.length}
        flagSrc={country?.flagSrc ?? null}
        entries={entries}
      />
    );
  }

  return (
    <>
      <section className="bg-page">
        <Container size="landing" className="pb-11 pt-6">
          <Link
            href={ROUTES.home}
            aria-label="Back to home from Exam Glossary"
            className="inline-flex w-fit items-center gap-2 text-lg text-ink transition-colors hover:text-brand-600"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface">
              <ArrowLeftIcon className="size-5" />
            </span>
            <span>Exam Glossary</span>
          </Link>

          <div className="mt-10 text-center">
            <h1 className="font-display text-[2.75rem] leading-none font-bold text-ink">
              Exam Glossary
            </h1>
            <p className="mx-auto mt-4 max-w-[40rem] text-lg leading-relaxed text-body">
              Explore exams from around the world and learn what they mean, where they&apos;re
              offered, and how to prepare for them.
            </p>

            <form
              action={ROUTES.examGlossary}
              method="get"
              role="search"
              className="mx-auto mt-9 w-full max-w-[37.5rem]"
            >
              <label htmlFor="glossary-search" className="sr-only">
                Search exams
              </label>
              <div className="flex h-[3.75rem] items-center rounded-card border border-border bg-surface p-2 shadow-card focus-within:border-brand-300">
                <input
                  id="glossary-search"
                  name="q"
                  type="search"
                  defaultValue={query}
                  placeholder="Search by exam name, acronym, or country..."
                  className="h-full min-w-0 flex-1 bg-transparent px-4 text-[0.9375rem] text-ink outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  className="h-[2.6875rem] w-[5.4375rem] shrink-0 rounded-[0.625rem] bg-brand-500 text-sm text-white transition-colors hover:bg-brand-600"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </Container>
      </section>

      <CountryBrowser entries={entries} />
      <ExamDirectory entries={entries} />
    </>
  );
}
