import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { cn } from "@/lib/utils";
import { formatHourlyRate } from "../lib/price";
import type { Tutor } from "../types";

interface TutorBookingCardProps {
  tutor: Tutor;
  /** Grid placement, owned by the page that lays the profile out. */
  className?: string;
}

/**
 * Booking rail beside the profile: headline price, reply time, the two primary
 * actions and the availability strip.
 *
 * Both actions are deliberately inert - messaging and booking need an account
 * and a backend, so they render as `aria-disabled` controls rather than
 * pretending to work. Swap them for `Button`/`Link` once those flows exist.
 */
export function TutorBookingCard({ tutor, className }: TutorBookingCardProps): ReactNode {
  return (
    <aside
      className={cn(
        "rounded-feature border border-border bg-surface p-6 shadow-card lg:sticky lg:top-28",
        className,
      )}
    >
      <p className="text-base leading-5 font-bold text-ink">
        From {formatHourlyRate(tutor.fromPricePerHour, "long")}
      </p>
      <p className="mt-1 text-sm leading-5 text-muted">
        Usually responds within {tutor.responseTime}
      </p>

      <div className="mt-4 flex flex-col gap-5">
        <span
          className={buttonStyles({ variant: "outline", className: "w-full" })}
          role="button"
          aria-disabled="true"
        >
          Message Tutor
        </span>
        <span className={buttonStyles({ className: "w-full" })} role="button" aria-disabled="true">
          Book a Session
        </span>
      </div>

      <p className="mt-5 text-sm leading-5 text-muted">Availability</p>

      <ul className="mt-4 flex items-center gap-1.5">
        {tutor.availability.map((day) => {
          const label = day.available
            ? day.hours
              ? `${day.name}: ${day.hours}`
              : `${day.name}: available`
            : `${day.name}: unavailable`;

          return (
            <li key={day.name}>
              <span
                title={label}
                className={cn(
                  "flex size-9 items-center justify-center rounded-tile text-[0.8125rem]",
                  day.available ? "bg-brand-500/15 text-brand-500" : "text-muted",
                )}
              >
                <span aria-hidden="true">{day.short}</span>
                <span className="sr-only">{label}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
