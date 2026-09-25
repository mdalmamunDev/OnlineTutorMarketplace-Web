"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import {
  STUDENT_BOOKING_FILTERS,
  STUDENT_BOOKINGS,
  type StudentBooking,
  type StudentBookingFilter,
  type StudentBookingTone,
} from "../data/student-bookings";

const STATUS_STYLES: Record<StudentBookingTone, string> = {
  confirmed: "bg-brand-50 text-brand-600",
  pending: "bg-surface-muted text-muted",
  completed: "bg-success-soft text-success",
  cancelled: "bg-danger-soft text-danger",
};

/** Student booking history implemented from the supplied design. */
export function StudentBookings(): ReactNode {
  const [activeFilter, setActiveFilter] = useState<StudentBookingFilter>("upcoming");
  const bookings = STUDENT_BOOKINGS[activeFilter];

  return (
    <section aria-labelledby="student-bookings-title">
      <h1 id="student-bookings-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        My Bookings
      </h1>

      <div className="mt-8 flex w-fit max-w-full overflow-x-auto rounded-tile border border-border bg-surface" role="tablist" aria-label="Booking status">
        {STUDENT_BOOKING_FILTERS.map((filter) => {
          const active = filter.id === activeFilter;

          return (
            <button
              key={filter.id}
              id={`booking-filter-${filter.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="student-bookings-list"
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "h-10 shrink-0 px-5 text-sm transition-colors first:rounded-l-[0.6875rem] last:rounded-r-[0.6875rem]",
                active ? "bg-brand-50 font-medium text-brand-600" : "text-muted hover:bg-surface-muted hover:text-ink",
              )}
            >
              {filter.label} ({STUDENT_BOOKINGS[filter.id].length})
            </button>
          );
        })}
      </div>

      <div
        id="student-bookings-list"
        className="mt-[1.375rem] space-y-3"
        role="tabpanel"
        aria-labelledby={`booking-filter-${activeFilter}`}
      >
        {bookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </section>
  );
}

interface BookingCardProps {
  booking: StudentBooking;
}

function BookingCard({ booking }: BookingCardProps): ReactNode {
  return (
    <article className="flex min-h-[5.4375rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6">
      <div className="flex min-w-0 items-center gap-6">
        <Image
          src={booking.image}
          alt={booking.imageAlt}
          width={44}
          height={44}
          style={{ objectPosition: booking.imagePosition }}
          className="size-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h2 className="truncate text-sm font-semibold text-ink">{booking.title}</h2>
            <span className={cn("shrink-0 rounded-md px-2.5 py-1 text-xs font-medium", STATUS_STYLES[booking.tone])}>
              {booking.status}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-muted">{booking.dateTime}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:pl-0">
        <Link
          href={ROUTES.dashboardSection("student", "messages")}
          className="inline-flex h-8 items-center justify-center rounded-full border border-border-strong bg-surface px-4 text-xs font-medium text-body transition-colors hover:border-brand-300 hover:text-brand-600"
        >
          Message
        </Link>
        {booking.action ? (
          <Link
            href={booking.action === "book" ? ROUTES.tutors : ROUTES.dashboardSection("student", "bookings")}
            className="inline-flex h-8 items-center justify-center rounded-full bg-brand-500 px-4 text-xs font-medium text-white transition-colors hover:bg-brand-600"
          >
            {booking.action === "book" ? "Book again" : "Join Class"}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
