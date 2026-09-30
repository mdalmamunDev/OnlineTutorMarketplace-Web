import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaCheck, FaGlobe, FaLightbulb, FaPhoneAlt, FaStar } from "react-icons/fa";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { Button, buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import type { ProviderKind, ProviderProfile } from "../types";
import { FaLocationDot } from "react-icons/fa6";
import { LuDot } from "react-icons/lu";
import { IconType } from "react-icons";
import { MdEmail } from "react-icons/md";

interface ProviderCopy {
  /** Section label beside the back link. */
  detailsTitle: string;
  /** Accessible name of the back link, which returns to the kind's directory. */
  backLabel: string;
  directory: string;
  contactLabel: string;
}

/** The only per-kind differences between a school profile and a center profile. */
const PROVIDER_COPY: Record<ProviderKind, ProviderCopy> = {
  school: {
    detailsTitle: "School Details",
    backLabel: "Back to schools",
    directory: ROUTES.schools,
    contactLabel: "Contact school",
  },
  "test-center": {
    detailsTitle: "Test Center Details",
    backLabel: "Back to test centers",
    directory: ROUTES.testCenters,
    contactLabel: "Contact Test Center",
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
          <p className="mt-1 flex flex-wrap items-center gap-1 text-[0.9375rem] text-muted">
            <div className="flex items-center gap-1">
              <FaStar aria-hidden="true" className="size-4 shrink-0 text-amber-500" />
              <span className="font-semibold text-ink">{provider.rating.toFixed(1)}</span>
              <span>({provider.reviewCount} reviews)</span>
            </div>
            <LuDot />
            <div className="flex items-center gap-1">
              <FaLocationDot />
              <span>{provider.city}, {provider.country}</span>
            </div>
          </p>

          <ul className="mt-3 flex flex-wrap items-center gap-2">
            {provider.verified ? (
              <li className="inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-50 px-3 text-sm font-semibold text-brand-600">
                <FaCheck />
                Verified
              </li>
            ) : null}
            <li className="inline-flex h-8 items-center rounded-full border border-border px-3 text-sm font-semibold text-ink">
              {provider.badge}
            </li>
          </ul>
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
function ProviderScheduleCard({ provider }: { provider: ProviderProfile }): ReactNode {
  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">Opening Days</h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Opening Days">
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
    <aside className="flex flex-col gap-4 rounded-feature bg-brand-100/80 p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm leading-5 text-ink flex">
        <FaLightbulb className="text-amber-600 text-lg" />
        This center doesn&apos;t sell exam registration directly — find tutors offering prep for your exam.
      </p>
      <Link
        href={{ pathname: ROUTES.tutors, query: { q: exam } }}
        className={buttonStyles({ size: 'sm' })}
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
  Icon
}: {
  href: string;
  children: string;
  external?: boolean;
  Icon: IconType
}): ReactNode {
  return (
    <div className="flex gap-3">
      <dt className="sr-only">{children}</dt>
      <dd className="flex items-center min-w-0 gap-3">
        <Icon />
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
        <ContactLink Icon={FaGlobe} href={`https://${provider.website}`} external>
          {provider.website}
        </ContactLink>
        <ContactLink Icon={MdEmail} href={`mailto:${provider.email}`}>{provider.email}</ContactLink>
        <ContactLink Icon={FaPhoneAlt} href={`tel:${provider.phone.replace(/\s/g, "")}`}>{provider.phone}</ContactLink>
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

function ProgramSection({ title, programs }: { title: string, programs: { label: string, description: string }[] }): ReactNode {
  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">{title}</h2>
      <div className="mt-2 flex flex-col gap-2">
        {
          programs.map((item, index) => (
            <div key={index}>
              <div className="flex items-center">
                <LuDot />
                <h4>{item.label}</h4>
              </div>
              <p className="ms-4 text-gray-500">{item.description}</p>
            </div>
          ))
        }
      </div>
    </DetailCard>
  )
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

          {provider.kind === 'school' &&
            <>
              <ProgramSection
                title="Programs"
                programs={[
                  { label: "K-12 General Curriculum", description: "Full primary through secondary education, IB-aligned." },
                  { label: "IB Diploma Programme", description: "Two-year pre-university program for grades 11–12." },
                  { label: "SAT / IELTS Prep Track", description: "Integrated exam-prep track alongside regular coursework." },
                ]}
              />

              <DetailCard>
                <h2 className="text-base font-bold text-ink">Admissions</h2>
                <p className="text-gray-500 mt-1">Admissions are open for the upcoming academic year. Applications are reviewed on a rolling basis and include an entrance assessment and family interview.</p>

                <Button className="mt-3" size="sm">Send Admission Inquiry</Button>
              </DetailCard>

              <DetailCard>
                <h2 className="text-base font-bold text-ink">Tutoring Services</h2>
                <div className="mt-4 flex items-center justify-between gap-6">
                  <div>
                    <h3 className="m-0 text-base font-semibold">SAT & IELTS Group Prep</h3>
                    <p className="mt-2 mb-0 text-sm text-gray-500">Small-group sessions with expert tutors and regular practice tests.</p>
                  </div>

                  <Button variant="outline" size="sm">View Tutors</Button>
                </div>
              </DetailCard>
            </>
          }
          {provider.kind === 'test-center' &&
            <>
              <ProgramSection
                title="Exams"
                programs={[
                  { label: "STA Exam", description: "Full primary through secondary education, IB-aligned." },
                  { label: "SAT / IELTS Prep Track Exam", description: "Integrated exam-prep track alongside regular coursework." },
                ]}
              />

              <ProviderScheduleCard provider={provider} />
              <PrepTutorBanner exam={provider.offerings.items[0]} />
            </>
          }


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
