import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import type { ProviderKind, ProviderProfile } from "../types";

interface ProviderCopy {
  /** Section label beside the back link. */
  detailsTitle: string;
  /** Accessible name of the back link, which returns to the kind's directory. */
  backLabel: string;
  directory: string;
  contactLabel: string;
  /** Heading above the seven-day strip: schools open, test centers sit exams. */
  scheduleTitle: string;
  /**
   * Test centers do not sell exam registration, so their profile points learners
   * at tutors. A school lists its own programmes, so the banner is skipped.
   */
  showsPrepBanner: boolean;
}

/** The only per-kind differences between a school profile and a center profile. */
const PROVIDER_COPY: Record<ProviderKind, ProviderCopy> = {
  school: {
    detailsTitle: "School Details",
    backLabel: "Back to schools",
    directory: ROUTES.schools,
    contactLabel: "Contact school",
    scheduleTitle: "Opening Hours",
    showsPrepBanner: false,
  },
  "test-center": {
    detailsTitle: "Test Center Details",
    backLabel: "Back to test centers",
    directory: ROUTES.testCenters,
    contactLabel: "Contact Test Center",
    scheduleTitle: "Testing Days",
    showsPrepBanner: true,
  },
};

function DetailCard({ children, className }: { children: ReactNode; className?: string }): ReactNode {
  return (
    <section className={cn("rounded-feature border border-border bg-surface p-6 shadow-card", className)}>
      {children}
    </section>
  );
}

/**
 * Filled stars for a review.
 *
 * Decorative: the wrapper carries the rating as its accessible name, so the
 * stars are not announced one by one.
 */
function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center">
      {Array.from({ length: rating }, (_, index) => (
        <FaStar key={index} aria-hidden="true" className="size-3.5 text-amber-500" />
      ))}
    </span>
  );
}

/** Crest, name, location, verification chips and the rating line. */
function ProviderSummaryCard({ provider }: { provider: ProviderProfile }): ReactNode {
  return (
    <DetailCard>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Image
          src={provider.crestImage}
          alt=""
          width={96}
          height={96}
          className="size-24 shrink-0 rounded-card object-cover"
        />

        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">
            {provider.name}
          </h1>
          <p className="mt-2 text-[0.9375rem] text-muted">
            {provider.city}, {provider.country}
          </p>

          <ul className="mt-3 flex flex-wrap items-center gap-2">
            {provider.verified ? (
              <li className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-50 px-3 text-sm font-semibold text-brand-600">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-500" />
                Verified
              </li>
            ) : null}
            <li className="inline-flex h-8 items-center rounded-full border border-border px-3 text-sm font-semibold text-ink">
              {provider.badge}
            </li>
          </ul>

          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[0.9375rem] text-muted">
            <FaStar aria-hidden="true" className="size-4 shrink-0 text-amber-500" />
            <span className="font-semibold text-ink">{provider.rating.toFixed(1)}</span>
            <span>({provider.reviewCount} reviews)</span>
          </p>
        </div>
      </div>
    </DetailCard>
  );
}


/** Programmes or exams, as the chips on an offerings or facilities card. */
function TagList({ items }: { items: readonly string[] }): ReactNode {
  return (
    <ul className="mt-4 flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-border px-3 py-1.5 text-sm text-ink">
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * The seven-day strip: opening days for a school, testing days for a center.
 *
 * The day letter is the visible label; the full day and its hours go to the
 * screen reader and the tooltip so the times are not lost.
 */
function ProviderScheduleCard({ provider, title }: { provider: ProviderProfile; title: string }): ReactNode {
  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">{title}</h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={title}>
        {provider.hours.map((entry) => (
          <li
            key={entry.day}
            title={`${entry.day}: ${entry.hours}`}
            className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-brand-50 px-3 text-sm font-semibold text-brand-600"
          >
            {entry.day.charAt(0)}
            <span className="sr-only">
              {entry.day}: {entry.hours}
            </span>
          </li>
        ))}
      </ul>
    </DetailCard>
  );
}

function ProviderReviewCard({ provider }: { provider: ProviderProfile }): ReactNode {
  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">Reviews ({provider.reviewCount})</h2>
      <ul className="mt-4 space-y-4">
        {provider.reviews.map((review) => (
          <li key={review.author}>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-ink">{review.author}</p>
              <StarRating rating={review.rating} />
            </div>
            <p className="mt-1.5 text-[0.9375rem] leading-5 text-muted">{review.body}</p>
          </li>
        ))}
      </ul>
    </DetailCard>
  );
}

/** Test centers only: registration is bought from the exam board, not here. */
function PrepTutorBanner({ exam }: { exam: string }): ReactNode {
  return (
    <aside className="flex flex-col gap-4 rounded-feature bg-brand-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm leading-5 text-ink">
        <span className="mr-3 inline-block h-4 w-4 bg-ink align-middle" aria-hidden="true" />
        This center doesn&apos;t sell exam registration directly — find tutors offering prep for your exam.
      </p>
      <Link
        href={{ pathname: ROUTES.tutors, query: { q: exam } }}
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white"
      >
        Find Prep Tutors
      </Link>
    </aside>
  );
}

function ContactLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: string;
  external?: boolean;
}): ReactNode {
  return (
    <div className="flex gap-3">
      <dt className="sr-only">{children}</dt>
      <dd className="flex min-w-0 gap-3">
        <span className="mt-0.5 h-4 w-4 shrink-0 bg-ink" aria-hidden="true" />
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="break-all text-muted hover:text-brand-600"
        >
          {children}
        </a>
      </dd>
    </div>
  );
}

/** Map, address, the two actions, contact links and the "At a glance" facts. */
function ProviderContactRail({
  provider,
  copy,
}: {
  provider: ProviderProfile;
  copy: ProviderCopy;
}): ReactNode {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(provider.mapQuery)}`;

  return (
    <aside className="rounded-feature border border-border bg-surface p-5 shadow-card lg:sticky lg:top-28">
      <Image
        src={provider.mapImage}
        alt={`Map showing ${provider.city}`}
        width={600}
        height={400}
        className="h-36 w-full rounded-card object-cover"
      />
      <p className="mt-4 text-sm leading-5 text-ink">{provider.address}</p>

      <div className="mt-5 grid gap-3">
        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className={buttonStyles({ variant: "outline", className: "w-full" })}
        >
          Get Directions
        </a>
        <Link
          href={{ pathname: ROUTES.contact, query: { provider: provider.name } }}
          className={buttonStyles({ className: "w-full" })}
        >
          {copy.contactLabel}
        </Link>
      </div>

      <dl className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
        <ContactLink href={`https://${provider.website}`} external>
          {provider.website}
        </ContactLink>
        <ContactLink href={`mailto:${provider.email}`}>{provider.email}</ContactLink>
        <ContactLink href={`tel:${provider.phone.replace(/\s/g, "")}`}>{provider.phone}</ContactLink>
      </dl>

      {provider.facts.length > 0 ? (
        <>
          <h2 className="mt-6 border-t border-border pt-5 text-base font-bold text-ink">At a glance</h2>
          <dl className="mt-3 divide-y divide-border">
            {provider.facts.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 py-3">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}
    </aside>
  );
}

/**
 * The one organization profile behind `/schools/[slug]` and
 * `/test-centers/[slug]`.
 *
 * Both routes render this component with a `ProviderProfile`; only the labels in
 * `PROVIDER_COPY` and the test-center-only prep banner change. Layout follows
 * `docs/design/find-a-test-center-details.svg`.
 */
export function ProviderDetails({ provider }: { provider: ProviderProfile }): ReactNode {
  const copy = PROVIDER_COPY[provider.kind];

  return (
    <div className="flex flex-1 flex-col">
      <div className="bg-page pt-5">
        <Container size="landing">
          <div className="flex items-center gap-2">
            <Link
              href={copy.directory}
              aria-label={copy.backLabel}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:text-brand-600"
            >
              <ArrowLeftIcon className="size-5" />
            </Link>
            <p className="text-xl font-semibold text-ink">{copy.detailsTitle}</p>
          </div>

          {true ? (
            <Image
              src="/images/test-centers/abc-school.jpg"
              alt={`${provider.name} campus`}
              width={1600}
              height={1067}
              priority
              className="mt-5 h-52 w-full object-cover object-center sm:h-56"
            />
          ) : (
            /* No campus photography yet, so the banner keeps the provider's
               gradient instead of stretching a thumbnail across the band. */
            <div
              aria-hidden="true"
              className={cn("mt-5 h-52 w-full sm:h-56", `bg-gradient-to-br ${provider.tone}`)}
            />
          )}
        </Container>
      </div>

      <Container
        size="landing"
        className="flex-1 py-7 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-8"
      >
        <div className="min-w-0 space-y-6">
          <ProviderSummaryCard provider={provider} />

          <DetailCard>
            <h2 className="text-base font-bold text-ink">About</h2>
            <p className="mt-3 text-[0.9375rem] leading-5 text-muted">{provider.description}</p>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">{provider.offerings.title}</h2>
            <TagList items={provider.offerings.items} />
          </DetailCard>

          {copy.showsPrepBanner ? <PrepTutorBanner exam={provider.offerings.items[0]} /> : null}

          <ProviderScheduleCard provider={provider} title={copy.scheduleTitle} />

          <DetailCard>
            <h2 className="text-base font-bold text-ink">Facilities</h2>
            <TagList items={provider.facilities} />
          </DetailCard>

          <ProviderReviewCard provider={provider} />
        </div>

        <ProviderContactRail provider={provider} copy={copy} />
      </Container>
    </div>
  );
}
