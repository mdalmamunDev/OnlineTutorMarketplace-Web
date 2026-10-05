import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config";
import {
  TUTOR_BOOKING_REQUESTS,
  TUTOR_DASHBOARD_STATS,
  TUTOR_NEXT_CLASS,
  type TutorBookingRequest,
} from "../data/tutor-dashboard";
import { FaStar } from "react-icons/fa";

/**
 * Tutor dashboard landing content.
 *
 * Implements `docs/design/tutor-dashboard/dashboard.svg`: four summary cards,
 * the dark next-class banner, and the new booking request list. The shared
 * dashboard shell already supplies the sidebar, top bar, and page gutters.
 */
export function TutorDashboard(): ReactNode {
  return (
    <div className="space-y-8">
      <section aria-label="Tutor summary" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {TUTOR_DASHBOARD_STATS.map((stat) => (
          <div
            key={stat.id}
            className="flex min-h-[6.5625rem] flex-col justify-center rounded-card border border-border bg-surface px-6 shadow-card"
          >
            <p className="flex gap-2 font-display text-[2rem] leading-none font-bold tracking-tight text-ink">
              {stat.value}
              {
                stat.label === 'Rating' && (
                  <FaStar className="text-amber-500"/>
                )
              }
            </p>
            <p className="mt-2.5 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <section
        aria-label="Next class"
        className="flex flex-col gap-5 rounded-feature bg-brand-950 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7"
      >
        <div className="min-w-0">
          <p className="text-sm font-bold text-brand-400">{TUTOR_NEXT_CLASS.eyebrow}</p>
          <p className="mt-2 font-display text-xl font-bold">{TUTOR_NEXT_CLASS.title}</p>
          <p className="mt-1.5 text-sm text-white/70">{TUTOR_NEXT_CLASS.detail}</p>
        </div>
        <Link
          href={ROUTES.dashboardSection("tutor", "bookings")}
          className="inline-flex h-[2.6875rem] shrink-0 items-center justify-center rounded-full bg-brand-500 px-7 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-600"
        >
          {TUTOR_NEXT_CLASS.action}
        </Link>
      </section>

      <section aria-labelledby="tutor-booking-requests-title">
        <h2
          id="tutor-booking-requests-title"
          className="font-display text-lg font-bold text-ink"
        >
          New Booking Requests
        </h2>

        <ul className="mt-4 space-y-4">
          {TUTOR_BOOKING_REQUESTS.map((request) => (
            <BookingRequestCard key={request.id} request={request} />
          ))}
        </ul>
      </section>
    </div>
  );
}

function BookingRequestCard({ request }: { request: TutorBookingRequest }): ReactNode {
  return (
    <li className="flex min-h-[4.4375rem] flex-col justify-center gap-4 rounded-card border border-border bg-surface px-5 py-3.5 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Image
          src={request.avatar}
          alt={request.avatarAlt}
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full bg-surface-muted object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {request.student} — {request.subject}
          </p>
          <p className="mt-1 text-xs text-muted">
            {request.cadence} — {request.schedule}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          className="inline-flex h-8 items-center justify-center rounded-full border border-border bg-surface px-4 text-xs font-medium text-body transition-colors hover:border-brand-300 hover:text-brand-600"
        >
          Decline
        </button>
        <button
          type="button"
          className="inline-flex h-8 items-center justify-center rounded-full bg-brand-500 px-4 text-xs font-medium text-white transition-colors hover:bg-brand-600"
        >
          Accept
        </button>
      </div>
    </li>
  );
}
