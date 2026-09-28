"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  TUTOR_BOOKING_FILTERS,
  TUTOR_BOOKINGS,
  type TutorBookingFilter,
  type TutorBooking,
} from "../data/tutor-bookings";
import { Filters } from "./filters";

const STATUS_STYLES = {
  pending: "bg-brand-50 text-brand-600",
  confirmed: "bg-success-soft text-success",
  completed: "bg-surface-muted text-muted",
  cancelled: "bg-danger-soft text-danger",
} as const;

export function TutorBookings(): ReactNode {
  const [activeFilter, setActiveFilter] =
    useState<TutorBookingFilter>("all");

  const bookings =
    activeFilter === "all"
      ? TUTOR_BOOKINGS
      : TUTOR_BOOKINGS.filter(
        (booking) => booking.tone === activeFilter,
      );

  return (
    <section aria-labelledby="tutor-bookings-title">
      <h1
        id="tutor-bookings-title"
        className="font-display text-5xl font-bold tracking-tight text-ink"
      >
        Bookings
      </h1>

      <Filters />

      <div className="mt-[1.375rem] space-y-3">
        {bookings.map((booking) => (
          <BookingRow key={booking.id} booking={booking} />
        ))}
      </div>
    </section>
  );
}

function BookingRow({
  booking,
}: {
  booking: TutorBooking;
}): ReactNode {
  return (
    <article className="flex min-h-[4.6875rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <Image
          src={booking.image}
          alt={booking.student}
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="truncate text-sm font-semibold text-ink">
              {booking.student}{" "}
              <span className="font-normal text-muted">
                — {booking.subject}
              </span>
            </h2>

            <span
              className={cn(
                "shrink-0 rounded-md px-2.5 py-1 text-xs font-medium",
                STATUS_STYLES[booking.tone],
              )}
            >
              {booking.status}
            </span>
          </div>

          <p className="mt-1.5 text-xs text-muted">{booking.dateTime}</p>
        </div>
      </div>

      {booking.action === "accept" ? (
        <div className="flex shrink-0 gap-2.5">
          <button
            type="button"
            className="inline-flex h-8 items-center justify-center rounded-full border border-border px-4 text-xs font-medium text-body hover:border-brand-300 hover:text-brand-600"
          >
            Decline
          </button>

          <button
            type="button"
            className="inline-flex h-8 items-center justify-center rounded-full bg-brand-500 px-4 text-xs font-medium text-white hover:bg-brand-600"
          >
            Accept
          </button>
        </div>
      ) : booking.action === "message" ? (
        <button
          type="button"
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-full border border-border-strong px-4 text-xs font-medium text-body hover:border-brand-300 hover:text-brand-600"
        >
          Message
        </button>
      ) : null}
    </article>
  );
}