import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

/** Centered title and one-line supporting copy, as the mockup sets them. */
export function SectionHeading({ title, subtitle }: SectionHeadingProps): ReactNode {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="font-display text-3xl font-bold text-ink lg:text-[2.125rem]">{title}</h2>
      <p className="text-base text-muted">{subtitle}</p>
    </div>
  );
}