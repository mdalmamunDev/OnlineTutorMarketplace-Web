import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import { GLOSSARY_COUNTRIES } from "../data/glossary";
import type { GlossaryEntry } from "../types";
import { FlagImage } from "./flag-image";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface CountryBrowserProps {
  entries: readonly GlossaryEntry[];
}

export function CountryBrowser({ entries }: CountryBrowserProps): ReactNode {
  const availableLetters = new Set(entries.map((entry) => entry.acronym.charAt(0)));
  return (
    <section aria-labelledby="country-heading" className="bg-surface">
      <Container size="landing" className="pb-4 pt-6">
        <h2
          id="country-heading"
          className="font-display text-[2.125rem] leading-none font-bold text-ink"
        >
          Browse by Country
        </h2>

        <ul className="mt-4 grid gap-[1.0625rem] sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,19.9375rem))]">
          {GLOSSARY_COUNTRIES.map((country) => (
            <li key={country.name}>
              <Link
                href={`${ROUTES.examGlossary}?country=${encodeURIComponent(country.filter)}#exams`}
                className="flex min-h-[4.3125rem] items-center gap-3 rounded-[0.96875rem] border border-border bg-surface px-4 transition-colors hover:border-brand-300 hover:bg-brand-50/40"
              >
                <FlagImage src={country.flagSrc} alt={`Flag of ${country.name}`} />
                <span className="flex min-w-0 flex-col">
                  <span className="text-base leading-tight text-ink">{country.name}</span>
                  <span className="mt-0.5 text-xs text-muted">{country.count} exams</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <h2 className="font-display text-[2.125rem] leading-none font-bold text-ink">
            Browse Alphabetically
          </h2>

          <nav
            aria-label="Browse exams alphabetically"
            className="mt-4 overflow-x-auto rounded-[0.84375rem] border border-border bg-surface p-3"
          >
            <ol className="mx-auto flex min-w-max items-center gap-1">
              {ALPHABET.split("").map((letter) => {
                const hasEntries = availableLetters.has(letter);
                const className = `flex size-8 items-center justify-center rounded-lg text-sm transition-colors ${
                  hasEntries
                    ? "bg-brand-50 text-brand-500 hover:bg-brand-100"
                    : "cursor-default text-muted"
                }`;

                return (
                  <li key={letter}>
                    {hasEntries ? (
                      <Link href={`#letter-${letter.toLowerCase()}`} className={className}>
                        {letter}
                      </Link>
                    ) : (
                      <span className={className} aria-disabled="true">
                        {letter}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </Container>
    </section>
  );
}
