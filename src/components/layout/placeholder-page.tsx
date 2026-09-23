import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { Container } from "./container";

interface PlaceholderPageProps {
  /** Small label above the heading, e.g. "For Organizations". */
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * Standing page for a destination the marketing site links to before that
 * screen has been designed or wired to the backend.
 *
 * Deliberately static: no data, no state, no client JavaScript. Replace each
 * usage with the real screen as it lands - do not grow logic here.
 */
export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps): ReactNode {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="text-sm font-bold tracking-wide text-brand-600 uppercase">{eyebrow}</p>
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
      <p className="max-w-lg text-base leading-relaxed text-muted">{description}</p>
      <Link href={ROUTES.home} className={buttonStyles()}>
        Back to home
      </Link>
    </Container>
  );
}