import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import type { TestCenter } from "../types";

function DetailCard({ children }: { children: ReactNode }): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface p-6 shadow-card">
      {children}
    </section>
  );
}

function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center">
      {Array.from({ length: rating }, (_, index) => (
        <FaStar key={index} aria-hidden="true" className="size-3.5 text-ink" />
      ))}
    </span>
  );
}

/** The full `/test-centers/[slug]` profile, following the supplied details comp. */
export function TestCenterDetails({ center }: { center: TestCenter }): ReactNode {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.mapQuery)}`;
  const contactHref = { pathname: ROUTES.contact, query: { center: center.name } };

  return (
    <div className="flex flex-1 flex-col">
      <div className="bg-page pt-5">
        <div className="mx-auto w-full max-w-[90rem] px-4 sm:px-6 lg:px-10 xl:px-20">
          <div className="flex items-center gap-2">
            <Link href={ROUTES.testCenters} aria-label="Back to test centers" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:text-brand-600">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true" className="size-5">
                <path d="M19 12H5" />
                <path d="m11 18-6-6 6-6" />
              </svg>
            </Link>
            <p className="text-xl font-semibold text-ink">Test Center Details</p>
          </div>
          <Image src={center.heroImage} alt={`${center.name} campus`} width={1600} height={1067} priority className="mt-5 h-52 w-full object-cover object-center sm:h-56" />
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[90rem] flex-1 gap-7 px-4 py-7 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-8 lg:px-10 xl:px-20">
        <div className="min-w-0 space-y-6">
          <DetailCard>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Image src={center.crestImage} alt="" width={96} height={96} className="size-24 shrink-0 rounded-card object-cover" />
              <div>
                <h1 className="font-display text-3xl leading-tight font-bold text-ink sm:text-4xl">{center.name}</h1>
                <p className="mt-2 text-[0.9375rem] text-muted">{center.city}, {center.country}</p>
                <p className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-brand-50 px-3 text-sm font-semibold text-brand-600"><span aria-hidden="true" className="size-1.5 rounded-full bg-brand-500" />Verified Test Center</p>
              </div>
            </div>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">About</h2>
            <p className="mt-3 text-[0.9375rem] leading-5 text-muted">{center.description}</p>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">Available Exams</h2>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Available testing days">
              {center.hours.map((entry) => <li key={entry.day} className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-brand-50 px-3 text-sm font-semibold text-brand-600">{entry.day.charAt(0)}<span className="sr-only">{entry.day}</span></li>)}
            </ul>
          </DetailCard>

          <aside className="flex flex-col gap-4 rounded-feature bg-brand-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-5 text-ink"><span className="mr-3 inline-block h-4 w-4 bg-ink align-middle" aria-hidden="true" />This center doesn&apos;t sell exam registration directly — find tutors offering prep for your exam.</p>
            <Link href={{ pathname: ROUTES.tutors, query: { q: center.supportedExams[0] } }} className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white">Find Prep Tutors</Link>
          </aside>
          <DetailCard>
            <h2 className="text-base font-bold text-ink">Facilities</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {center.facilities.map((facility) => (
                <li key={facility} className="rounded-full border border-border px-3 py-1.5 text-sm text-ink">{facility}</li>
              ))}
            </ul>
          </DetailCard>

          <DetailCard>
            <h2 className="text-base font-bold text-ink">Reviews ({center.reviewCount})</h2>
            <ul className="mt-4 space-y-4">
              {center.reviews.map((review) => (
                <li key={review.author}>
                  <div className="flex items-center gap-2"><p className="font-semibold text-ink">{review.author}</p><StarRating rating={review.rating} /></div>
                  <p className="mt-1.5 text-[0.9375rem] leading-5 text-muted">{review.body}</p>
                </li>
              ))}
            </ul>
          </DetailCard>
        </div>

        <aside className="rounded-feature border border-border bg-surface p-5 shadow-card lg:sticky lg:top-28">
          <Image src={center.mapImage} alt={`Map showing ${center.city}`} width={600} height={400} className="h-36 w-full rounded-card object-cover" />
          <p className="mt-4 text-sm leading-5 text-ink">{center.address}</p>

          <div className="mt-5 grid gap-3">
            <a href={mapUrl} target="_blank" rel="noreferrer" className={buttonStyles({ variant: "outline", className: "w-full" })}>Get Directions</a>
            <Link href={contactHref} className={buttonStyles({ className: "w-full" })}>Contact Test Center</Link>
          </div>

          <dl className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
            <ContactLink href={`https://${center.website}`} external>{center.website}</ContactLink>
            <ContactLink href={`mailto:${center.email}`}>{center.email}</ContactLink>
            <ContactLink href={`tel:${center.phone.replace(/\s/g, "")}`}>{center.phone}</ContactLink>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function ContactLink({ href, children, external = false }: { href: string; children: string; external?: boolean }): ReactNode {
  return (
    <div className="flex gap-3">
      <dt className="sr-only">{children}</dt>
      <dd className="flex min-w-0 gap-3">
        <span className="mt-0.5 h-4 w-4 shrink-0 bg-ink" aria-hidden="true" />
        <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="break-all text-muted hover:text-brand-600">{children}</a>
      </dd>
    </div>
  );
}
