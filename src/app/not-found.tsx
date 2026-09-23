import Link from "next/link";
import { Container } from "@/components/layout";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";

/** Rendered for any URL that does not match a route. */
export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
      <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Error 404</p>
      <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
        We could not find that page
      </h1>
      <p className="max-w-lg text-base leading-relaxed text-muted">
        The link may be out of date, or the page may have moved.
      </p>
      <Link href={ROUTES.home} className={buttonStyles()}>
        Back to home
      </Link>
    </Container>
  );
}
