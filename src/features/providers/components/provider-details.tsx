import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaCheck, FaGlobe, FaLightbulb, FaPhoneAlt, FaStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { LuDot } from "react-icons/lu";
import type { IconType } from "react-icons";
import { MdEmail } from "react-icons/md";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { Button, buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import type { ProviderKind, ProviderProfile, ProviderProgram } from "../types";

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

function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center">
      {Array.from({ length: rating }, (_, index) => (
        <FaStar key={index} aria-hidden="true" className="size-3.5 text-amber-500" />
      ))}
    </span>
  );
}

function websiteHref(website: string): string {
  const trimmed = website.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/** Crest, name, location, verification chips and the rating line. */
function ProviderSummaryCard({ provider }: { provider: ProviderProfile }): ReactNode {
  const location = [provider.city, provider.country].filter(Boolean).join(", ");

  return (
    <DetailCard>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Image
          src={provider.crestImage}
          alt=""
          width={96}
          height={96}
          className="size-24 shrink-0 rounded-card object-cover"
          unoptimized
        />

        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">
            {provider.name}
          </h1>
          <p className="mt-1 flex flex-wrap items-center gap-1 text-[0.9375rem] text-muted">
            <span className="flex items-center gap-1">
              <FaStar aria-hidden="true" className="size-4 shrink-0 text-amber-500" />
              <span className="font-semibold text-ink">{provider.rating.toFixed(1)}</span>
              <span>({provider.reviewCount} reviews)</span>
            </span>
            {location ? (
              <>
                <LuDot />
                <span className="flex items-center gap-1">
                  <FaLocationDot />
                  <span>{location}</span>
                </span>
              </>
            ) : null}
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

function ProviderScheduleCard({ provider }: { provider: ProviderProfile }): ReactNode {
  if (provider.hours.length === 0) return null;

  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">
        {provider.kind === "test-center" ? "Testing Days" : "Opening Days"}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Schedule">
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
      {provider.reviews.length > 0 ? (
        <ul className="mt-4 space-y-4">
          {provider.reviews.map((review, index) => (
            <li key={`${review.author}-${index}`}>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-ink">{review.author}</p>
                <StarRating rating={review.rating} />
              </div>
              {review.body ? (
                <p className="mt-1.5 text-[0.9375rem] leading-5 text-muted">{review.body}</p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-[0.9375rem] text-muted">No reviews yet.</p>
      )}
    </DetailCard>
  );
}

function PrepTutorBanner({ exam }: { exam: string }): ReactNode {
  return (
    <aside className="flex flex-col gap-4 rounded-feature bg-brand-100/80 p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex text-sm leading-5 text-ink">
        <FaLightbulb className="text-lg text-amber-600" />
        This center doesn&apos;t sell exam registration directly — find tutors offering prep for
        your exam.
      </p>
      <Link
        href={{ pathname: ROUTES.tutors, query: { q: exam } }}
        className={buttonStyles({ size: "sm" })}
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
  Icon,
}: {
  href: string;
  children: string;
  external?: boolean;
  Icon: IconType;
}): ReactNode {
  return (
    <div className="flex gap-3">
      <dt className="sr-only">{children}</dt>
      <dd className="flex min-w-0 items-center gap-3">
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

function ProviderContactRail({
  provider,
  copy,
}: {
  provider: ProviderProfile;
  copy: ProviderCopy;
}): ReactNode {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(provider.mapQuery)}`;
  const site = websiteHref(provider.website);

  return (
    <aside className="rounded-feature border border-border bg-surface p-5 shadow-card lg:sticky lg:top-28">
      <Image
        src={provider.mapImage}
        alt={provider.city ? `Map showing ${provider.city}` : "Map"}
        width={600}
        height={400}
        className="h-36 w-full rounded-card object-cover"
      />
      {provider.address ? (
        <p className="mt-4 text-sm leading-5 text-ink">{provider.address}</p>
      ) : null}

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
        {site ? (
          <ContactLink Icon={FaGlobe} href={site} external>
            {provider.website.replace(/^https?:\/\//i, "")}
          </ContactLink>
        ) : null}
        {provider.email ? (
          <ContactLink Icon={MdEmail} href={`mailto:${provider.email}`}>
            {provider.email}
          </ContactLink>
        ) : null}
        {provider.phone ? (
          <ContactLink Icon={FaPhoneAlt} href={`tel:${provider.phone.replace(/\s/g, "")}`}>
            {provider.phone}
          </ContactLink>
        ) : null}
      </dl>

      {provider.facts.length > 0 ? (
        <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
          <p className="font-semibold text-ink">At a glance</p>
          {provider.facts.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5">
              <dt className="text-muted">{label}</dt>
              <dd className="text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </aside>
  );
}

function ProgramSection({
  title,
  programs,
}: {
  title: string;
  programs: readonly ProviderProgram[];
}): ReactNode {
  if (programs.length === 0) return null;

  return (
    <DetailCard>
      <h2 className="text-base font-bold text-ink">{title}</h2>
      <div className="mt-2 flex flex-col gap-2">
        {programs.map((item) => (
          <div key={item.label}>
            <div className="flex items-center">
              <LuDot />
              <h4>{item.label}</h4>
            </div>
            {item.description ? (
              <p className="ms-4 text-gray-500">{item.description}</p>
            ) : null}
          </div>
        ))}
      </div>
    </DetailCard>
  );
}

/**
 * Shared organization profile behind `/schools/[id]` and `/test-centers/[id]`.
 */
export function ProviderDetails({ provider }: { provider: ProviderProfile }): ReactNode {
  const copy = PROVIDER_COPY[provider.kind];
  const heroSrc = provider.heroImage || provider.crestImage;
  const prepExam = provider.offerings.items[0] || provider.programs[0]?.label || "";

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

          {provider.heroImage ? (
            <Image
              src={heroSrc}
              alt={`${provider.name} campus`}
              width={1600}
              height={1067}
              priority
              className="mt-5 h-52 w-full object-cover object-center sm:h-56"
              unoptimized
            />
          ) : (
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

          {(provider.description || provider.introVideo) && (
            <DetailCard>
              <h2 className="text-base font-bold text-ink">About</h2>
              {provider.introVideo ? (
                <video
                  className="mt-4 aspect-video w-full rounded-tile bg-ink/5 object-cover"
                  src={provider.introVideo}
                  controls
                  preload="metadata"
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              ) : null}
              {provider.description ? (
                <p className="mt-3 text-[0.9375rem] leading-5 text-muted">{provider.description}</p>
              ) : null}
            </DetailCard>
          )}

          {provider.kind === "school" ? (
            <>
              <ProgramSection title="Programs" programs={provider.programs} />

              {provider.admissionInfo ? (
                <DetailCard>
                  <h2 className="text-base font-bold text-ink">Admissions</h2>
                  <p className="mt-1 text-gray-500">{provider.admissionInfo}</p>
                  <Button className="mt-3" size="sm" disabled>
                    Send Admission Inquiry
                  </Button>
                </DetailCard>
              ) : null}

              {provider.tutoringServices.length > 0 ? (
                <DetailCard>
                  <h2 className="text-base font-bold text-ink">Tutoring Services</h2>
                  <ul className="mt-4 divide-y divide-border border-t border-border">
                    {provider.tutoringServices.map((service) => (
                      <li
                        key={service.id ?? service.title}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="m-0 text-base font-semibold">{service.title}</h3>
                          {service.enrolledCount > 0 ? (
                            <p className="mt-1 mb-0 text-sm text-gray-500">
                              {service.enrolledCount} enrolled
                            </p>
                          ) : null}
                        </div>
                        <Link
                          href={ROUTES.tutors}
                          className={buttonStyles({ variant: "outline", size: "sm" })}
                        >
                          View Tutors
                        </Link>
                      </li>
                    ))}
                  </ul>
                </DetailCard>
              ) : null}

              <ProviderScheduleCard provider={provider} />
            </>
          ) : (
            <>
              <ProgramSection title="Exams" programs={provider.programs} />
              <ProviderScheduleCard provider={provider} />
              {prepExam ? <PrepTutorBanner exam={prepExam} /> : null}
            </>
          )}

          {provider.facilities.length > 0 ? (
            <DetailCard>
              <h2 className="text-base font-bold text-ink">Facilities</h2>
              <TagList items={provider.facilities} />
            </DetailCard>
          ) : null}

          <ProviderReviewCard provider={provider} />
        </div>

        <ProviderContactRail provider={provider} copy={copy} />
      </Container>
    </div>
  );
}
