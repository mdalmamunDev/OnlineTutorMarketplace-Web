import type { ReactNode } from "react";
import type { Tutor } from "../types";

interface TutorAboutCardProps {
  tutor: Tutor;
}

/** "About Me" card: heading plus the tutor's free-text introduction. */
export function TutorAboutCard({ tutor }: TutorAboutCardProps): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface p-6 shadow-card">
      <h2 className="text-base leading-5 font-bold text-ink">About Me</h2>
      <p className="mt-2 text-[0.9375rem] leading-5 text-muted">{tutor.about}</p>
    </section>
  );
}
