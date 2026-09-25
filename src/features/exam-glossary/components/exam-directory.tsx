import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import type { GlossaryEntry } from "../types";
import { FlagImage } from "./flag-image";

function ExamCard({ entry }: { entry: GlossaryEntry }): ReactNode {
  return (
    <article
      id={entry.id}
      aria-labelledby={`${entry.id}-title`}
      className="flex min-h-[11.1875rem] scroll-mt-32 flex-col rounded-[1.09375rem] border border-border bg-surface px-5 pt-5 pb-3"
    >
      <h3
        id={`${entry.id}-title`}
        className="font-display text-[2.25rem] leading-none font-medium text-ink"
      >
        {entry.acronym}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{entry.name}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-2.5 py-1.5 text-ink">
          <FlagImage compact src={entry.flagSrc} alt={`Flag representing ${entry.country}`} />
          {entry.country}
        </span>
        <span>{entry.level}</span>
      </div>

      <details className="group mt-auto pt-3">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-sm text-brand-500 marker:content-none hover:text-brand-600 [&::-webkit-details-marker]:hidden">
          View Details
          <ArrowRightIcon className="size-4 transition-transform group-open:translate-x-1" />
        </summary>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">{entry.summary}</p>
      </details>
    </article>
  );
}

export function ExamDirectory({ entries }: { entries: readonly GlossaryEntry[] }): ReactNode {
  const groups = entries.reduce<Map<string, GlossaryEntry[]>>((grouped, entry) => {
    const letter = entry.acronym.charAt(0);
    const current = grouped.get(letter) ?? [];
    grouped.set(letter, [...current, entry]);
    return grouped;
  }, new Map());

  return (
    <section id="exams" aria-label="Exam entries" className="scroll-mt-28 bg-surface">
      <Container size="landing" className="pb-10">
        {groups.size > 0 ? (
          <div className="space-y-5">
            {Array.from(groups, ([letter, letterEntries]) => (
              <section
                key={letter}
                id={`letter-${letter.toLowerCase()}`}
                aria-labelledby={`heading-${letter.toLowerCase()}`}
                className="scroll-mt-28"
              >
                <h3
                  id={`heading-${letter.toLowerCase()}`}
                  className="font-display text-[2.125rem] leading-tight font-medium text-brand-500"
                >
                  {letter}
                </h3>
                <div className="mt-6 grid gap-[1.0625rem] md:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,20.5625rem))]">
                  {letterEntries.map((entry) => (
                    <ExamCard key={entry.id} entry={entry} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-border bg-surface px-6 py-14 text-center shadow-card">
            <h2 className="font-display text-2xl font-bold text-ink">No matching exams found</h2>
            <p className="mt-2 text-sm text-muted">
              Try another name, acronym, or country, or return to the full glossary.
            </p>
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
