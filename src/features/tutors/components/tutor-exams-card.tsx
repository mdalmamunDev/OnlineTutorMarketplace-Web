import type { ReactNode } from "react";
import type { Tutor } from "../types";

interface TutorExamsCardProps {
  tutor: Tutor;
}

/** Splits the headline exams string into individual chip labels. */
function examLabels(exams: string): string[] {
  return exams
    .split(",")
    .map((label) => label.trim())
    .filter(Boolean);
}

/**
 * "Exams" card: outlined pills for each exam the tutor prepares students for.
 *
 * Matches the tutor-profile exams mockup (white feature card, bordered chips).
 */
export function TutorExamsCard({ tutor }: TutorExamsCardProps): ReactNode {
  const labels = examLabels(tutor.exams);
  if (labels.length === 0) return null;

  return (
    <section className="rounded-feature border border-border bg-surface p-6 shadow-card">
      <h2 className="text-base leading-5 font-bold text-ink">Exams prepare students for</h2>

      <ul className="mt-4 flex flex-wrap gap-2.5">
        {labels.map((label) => (
          <li
            key={label}
            className="inline-flex h-9 items-center rounded-[0.875rem] border border-border bg-surface px-4 text-sm text-ink"
          >
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
