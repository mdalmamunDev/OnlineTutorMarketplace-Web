"use client";

import { useState, type ReactNode } from "react";
import { FiChevronLeft, FiChevronRight, FiPlus } from "react-icons/fi";

interface CalendarEvent {
  day: number;
  title: string;
  time: string;
  tone: "orange" | "amber" | "teal";
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const EVENTS: readonly CalendarEvent[] = [
  { day: 3, title: "SAT Math Prep", time: "5:00 PM", tone: "orange" },
  { day: 5, title: "Calculus Fundamentals", time: "4:00 PM", tone: "amber" },
  { day: 7, title: "SAT Math Prep", time: "6:00 PM", tone: "teal" },
  { day: 12, title: "AP Physics Review", time: "3:00 PM", tone: "orange" },
  { day: 14, title: "Calculus Fundamentals", time: "4:00 PM", tone: "amber" },
  { day: 18, title: "SAT Math Prep", time: "5:00 PM", tone: "teal" },
  { day: 21, title: "SAT Math Prep", time: "6:00 PM", tone: "orange" },
  { day: 26, title: "Calculus Fundamentals", time: "4:00 PM", tone: "amber" },
];

const EVENT_STYLES = {
  orange: "border-brand-200 bg-brand-50 text-brand-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  teal: "border-border-strong bg-surface-muted text-body",
} as const;

export function TutorCalendar(): ReactNode {
  const [month, setMonth] = useState(new Date(2026, 7, 1));
  const monthLabel = month.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((firstDay + daysInMonth) / 7) * 7 }, (_, index) => {
    const day = index - firstDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  function shiftMonth(offset: number): void {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  function goToToday(): void {
    setMonth(new Date(2026, 7, 1));
  }

  return (
    <section aria-labelledby="tutor-calendar-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1
            id="tutor-calendar-title"
            className="font-display text-5xl font-bold tracking-tight text-ink"
          >
            Calendar
          </h1>

          <p className="mt-3 text-sm text-muted">
            Keep your teaching schedule clear and up to date.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-brand-500 px-5 text-sm font-medium text-white hover:bg-brand-600"
        >
          <FiPlus className="size-4" aria-hidden="true" />
          Edit availability
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-card border border-border bg-surface shadow-card">
        {/* Calendar Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className="flex size-9 items-center justify-center rounded-full border border-border text-body hover:border-brand-300 hover:text-brand-600"
            >
              <FiChevronLeft className="size-4" />
            </button>

            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className="flex size-9 items-center justify-center rounded-full border border-border text-body hover:border-brand-300 hover:text-brand-600"
            >
              <FiChevronRight className="size-4" />
            </button>

            <h2 className="ml-2 font-display text-xl font-bold text-ink">
              {monthLabel}
            </h2>
          </div>

          <button
            type="button"
            onClick={goToToday}
            className="h-9 rounded-full border border-border-strong px-4 text-sm font-medium text-body hover:border-brand-300 hover:text-brand-600"
          >
            Today
          </button>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 border-b border-border bg-surface-muted">
          {WEEKDAYS.map((weekday) => (
            <div
              key={weekday}
              className="border-r border-border px-2 py-3 text-center text-xs font-medium text-muted last:border-r-0 sm:px-4"
            >
              {weekday}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {cells.map((day, index) => (
            <div
              key={`${day ?? "empty"}-${index}`}
              className="min-h-28 border-r border-b border-border p-2 last:border-r-0 sm:min-h-32 sm:p-3"
            >
              <div
                className={
                  day === 18 &&
                    month.getMonth() === 7 &&
                    month.getFullYear() === 2026
                    ? "flex size-7 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white"
                    : "flex size-7 items-center justify-center text-sm text-muted"
                }
              >
                {day}
              </div>

              {day ? (
                <div className="mt-1 space-y-1">
                  {EVENTS.filter(
                    (event) =>
                      event.day === day &&
                      month.getMonth() === 7 &&
                      month.getFullYear() === 2026
                  ).map((event) => (
                    <div
                      key={event.title}
                      className={`rounded-control border px-2 py-1.5 text-[0.6875rem] leading-tight ${EVENT_STYLES[event.tone]
                        }`}
                    >
                      <p className="truncate font-bold">{event.title}</p>
                      <p className="mt-0.5 opacity-80">{event.time}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}