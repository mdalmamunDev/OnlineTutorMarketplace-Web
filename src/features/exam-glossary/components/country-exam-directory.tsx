import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import type { GlossaryEntry } from "../types";
import { FlagImage } from "./flag-image";

interface CountryExamDirectoryProps {
  country: string;
  examCount: number;
  flagSrc: string | null;
  entries: readonly GlossaryEntry[];
}

function CountryExamRow({ entry }: { entry: GlossaryEntry }): ReactNode {
  return (
    <article className="grid w-full min-w-0 overflow-hidden min-h-[8.75rem] grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-[1rem] border border-border bg-surface px-4 py-4 sm:flex sm:min-h-[5.125rem] sm:gap-0 sm:px-0 sm:py-0">
      <h2 className="w-auto min-w-0 shrink-0 font-display text-[2.25rem] leading-none font-medium text-ink sm:w-[9rem] sm:pl-6">
        {entry.acronym}
      </h2>
      <div className="min-w-0 flex-1 sm:py-4">
        <p className="truncate text-base leading-5 text-ink">{entry.name}</p>
        <p className="mt-1 truncate text-sm leading-5 text-muted">{entry.level}</p>
      </div>
      <Link
        href={ROUTES.examGlossaryDetails(entry.id)}
        className="col-span-2 mt-1 inline-flex h-10 w-fit min-w-[6.5rem] shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm leading-none text-white transition-colors hover:bg-brand-600 sm:col-auto sm:mt-0 sm:mr-6 sm:w-[6.5rem]"
      >
        View Details
      </Link>
    </article>
  );
}

export function CountryExamDirectory({
  country,
  examCount,
  flagSrc,
  entries,
}: CountryExamDirectoryProps): ReactNode {
  return (
    <section className="bg-page">
      <Container size="landing" className="w-full min-w-0 pb-[6.25rem] pt-[1.6875rem]">
        <Link
          href={ROUTES.examGlossary}
          aria-label="Back to the Exam Glossary"
          className="inline-flex w-fit items-center gap-2 text-lg text-ink transition-colors hover:text-brand-600"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface">
            <ArrowLeftIcon className="size-5" />
          </span>
          <span>Exam Glossary Details</span>
        </Link>

        <nav aria-label="Breadcrumb" className="mt-10 flex items-center gap-2 text-sm">
          <Link href={ROUTES.examGlossary} className="text-brand-500 hover:text-brand-600">
            Exam Glossary
          </Link>
          <span aria-hidden="true" className="text-muted">
            /
          </span>
          <span className="text-muted">{country}</span>
        </nav>

        <div className="mt-5 flex items-start gap-4">
          <span className="mt-2">
            <FlagImage large src={flagSrc} alt={`Flag of ${country}`} />
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-[2.25rem] leading-none font-medium text-ink sm:text-[3rem]">
              Exams in {country}
            </h1>
            <p className="mt-2 text-sm leading-5 text-muted">{examCount} exams found</p>
          </div>
        </div>

        {entries.length > 0 ? (
          <div className="mt-6 space-y-3.5">
            {entries.map((entry) => (
              <CountryExamRow key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-card border border-border bg-surface px-6 py-14 text-center">
            <h2 className="font-display text-2xl font-bold text-ink">No matching exams found</h2>
            <p className="mt-2 text-sm text-muted">Try another search or return to the full glossary.</p>
            <Link
              href={ROUTES.examGlossary}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-brand-500 px-5 text-sm text-white hover:bg-brand-600"
            >
              View all exams
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}