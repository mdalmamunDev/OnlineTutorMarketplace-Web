import Link from "next/link";
import type { ReactNode } from "react";
import { FaFlag } from "react-icons/fa";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import type { GlossaryEntry } from "../types";
import { FlagImage } from "./flag-image";

interface ExamGlossaryDetailsProps {
  entry: GlossaryEntry;
}

function DetailCard({ children }: { children: ReactNode }): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface px-5 py-6 sm:px-7 sm:py-7">
      {children}
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }): ReactNode {
  return (
    <div className="grid gap-1 border-b border-border py-3.5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-sm text-body">{value}</dd>
    </div>
  );
}

/** Full `/exam-glossary/[slug]` profile, following the supplied details comp. */
export function ExamGlossaryDetails({ entry }: ExamGlossaryDetailsProps): ReactNode {
  const countries = entry.countries.join(", ");
  const tutorHref = { pathname: ROUTES.tutors, query: { q: entry.acronym } };

  return (
    <div className="flex flex-1 flex-col bg-page">
      <div className="border-b border-border bg-page">
        <Container size="landing" className="flex min-h-[3.5rem] items-center gap-2 py-3">
          <Link
            href={ROUTES.examGlossary}
            aria-label="Back to Exam Glossary"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:text-brand-600"
          >
            <ArrowLeftIcon className="size-5" />
          </Link>
          <span className="text-lg font-bold text-ink">Exam Glossary Details</span>
        </Container>
      </div>

      <section className="bg-brand-950 text-white">
        <Container size="landing" className="flex min-h-[21.25rem] flex-col items-center justify-center py-12 text-center sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <Link href={ROUTES.examGlossary} className="text-brand-400 transition-colors hover:text-brand-200">
              Exam Glossary
            </Link>
            <span aria-hidden="true" className="text-white/60">/</span>
            <span className="text-white/80">{entry.acronym}</span>
          </nav>
          <h1 className="mt-5 font-display text-5xl leading-none font-medium sm:text-6xl">{entry.acronym}</h1>
          <p className="mt-6 text-xl text-white/90">{entry.name}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-white/75">
            <FlagImage compact src={entry.flagSrc} alt={`Flag representing ${entry.country}`} />
            {entry.country} — {countries}
          </p>
          <Link href={tutorHref} className={buttonStyles({ className: "mt-7 min-w-40" })}>
            Find {entry.acronym} Tutors
          </Link>
        </Container>
      </section>

      <Container size="landing" className="grid flex-1 items-start gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8 lg:py-10">
        <div className="min-w-0 space-y-6">
          <DetailCard>
            <h2 className="text-base font-bold text-ink">Quick Information</h2>
            <dl className="mt-5">
              <InfoRow label="Full Name" value={entry.name} />
              <InfoRow label="Acronym" value={entry.acronym} />
              <InfoRow label="Countries" value={countries} />
              <InfoRow label="Exam Type" value={entry.level} />
              <InfoRow label="Region" value={entry.country} />
            </dl>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">What is {entry.acronym}?</h2>
            <p className="mt-4 text-sm leading-6 text-muted">{entry.description}</p>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">Related Subjects</h2>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${entry.acronym} subjects`}>
              {entry.subjects.map((subject) => (
                <li key={subject} className="rounded-full border border-border px-3 py-1.5 text-sm text-body">
                  {subject}
                </li>
              ))}
            </ul>
          </DetailCard>
        </div>

        <aside className="rounded-feature border border-brand-500 bg-surface px-5 py-7 sm:px-6">
          <span className="mx-auto flex size-8 items-center justify-center rounded-lg bg-ink text-white" aria-hidden="true">
            <FaFlag className="size-4" />
          </span>
          <h2 className="mt-4 text-center text-base font-bold text-ink">Need help preparing for {entry.acronym}?</h2>
          <p className="mx-auto mt-3 max-w-[16rem] text-center text-sm leading-5 text-muted">
            Connect with tutors experienced in {entry.acronym} prep across Mathematics, English, and the sciences.
          </p>
          <Link href={tutorHref} className={buttonStyles({ className: "mt-5 w-full text-sm" })}>
            Find {entry.acronym} Tutors
          </Link>
          <div className="mt-6 border-t border-border pt-5">
            <h3 className="text-center text-sm text-muted">Available in</h3>
            <ul className="mt-3 space-y-2">
              {entry.countries.map((country) => (
                <li key={country} className="flex items-center gap-2 text-sm text-body">
                  <FlagImage compact src={entry.flagSrc} alt="" />
                  {country}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </div>
  );
}