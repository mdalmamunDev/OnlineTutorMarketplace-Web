import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { formatHourlyRate } from "../lib/price";
import type { TutorService } from "../types";

interface TutorServiceListProps {
  services: readonly TutorService[];
}

/**
 * "Services" card: one row per bookable lesson, separated by hairlines.
 *
 * "Book Now" is inert - there is no booking flow yet, so it renders as an
 * `aria-disabled` control instead of a button that silently does nothing. Swap
 * it for `Button`/`Link` once bookings exist.
 */
function durationLabel(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return "";
  return hours === 1 ? "1 hr" : `${hours} hrs`;
}

export function TutorServiceList({ services }: TutorServiceListProps): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface p-6 shadow-card">
      <h2 className="text-base leading-5 font-bold text-ink">Services</h2>

      <ul className="mt-4 divide-y divide-border border-t border-border">
        {services.map((service) => {
          const duration = durationLabel(service.durationHours);
          const meta = [service.summary, duration, service.mode].filter(Boolean).join(" • ");

          return (
          <li
            key={service.id ?? service.title}
            className="flex flex-col gap-4 pt-4 pb-8 last:pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
          >
            <div className="min-w-0">
              <h3 className="text-base leading-6 font-bold text-ink">{service.title}</h3>
              {meta ? (
                <p className="mt-3 text-[0.9375rem] leading-5 text-muted">{meta}</p>
              ) : null}
            </div>

            <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
              <p className="text-[0.9375rem] leading-5 text-ink">
                {formatHourlyRate(service.pricePerHour)}
              </p>
              {/* Inert until a booking flow exists: `role="button"` +
                  `aria-disabled` makes AT announce a proper disabled control
                  instead of bare text. Not focusable, like a real disabled
                  button, so there is no dead tab stop. */}
              <span
                className={buttonStyles({ size: "sm" })}
                role="button"
                aria-disabled="true"
              >
                Book Now
              </span>
            </div>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
