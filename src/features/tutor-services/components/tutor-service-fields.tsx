"use client";

import type { ReactNode } from "react";
import { describedBy, FormField, TextInput } from "@/components/ui";
import { cn } from "@/lib/utils";
import { SERVICE_MODE_OPTIONS, WEEKDAY_OPTIONS } from "../data/service-options";
import type { TutorServiceFormErrors, TutorServiceFormValues } from "../lib/service-form";
import type { Weekday } from "../data/service-options";

const FIELD_IDS = {
  title: "tutor-service-title",
  description: "tutor-service-description",
  durationHours: "tutor-service-duration",
  pricePerHour: "tutor-service-price",
} as const;

export interface TutorServiceFieldsProps {
  values: TutorServiceFormValues;
  errors: TutorServiceFormErrors;
  setField: <K extends keyof Omit<TutorServiceFormValues, "days">>(
    field: K,
    value: TutorServiceFormValues[K],
  ) => void;
  toggleDay: (day: Weekday) => void;
  setDayTime: (day: Weekday, field: "startTime" | "endTime", value: string) => void;
  /** Prefixed ids when multiple instances can mount (e.g. modal + page). */
  idPrefix?: string;
  /** Compact control sizing used inside dashboard modals. */
  compact?: boolean;
  /** Weekly availability is tutor-wide; hide it when editing a single service only. */
  showAvailability?: boolean;
  className?: string;
}

/**
 * Shared create/edit service fields used by onboarding and the tutor dashboard.
 */
export function TutorServiceFields({
  values,
  errors,
  setField,
  toggleDay,
  setDayTime,
  idPrefix = "",
  compact = false,
  showAvailability = true,
  className,
}: TutorServiceFieldsProps): ReactNode {
  const ids = {
    title: `${idPrefix}${FIELD_IDS.title}`,
    description: `${idPrefix}${FIELD_IDS.description}`,
    durationHours: `${idPrefix}${FIELD_IDS.durationHours}`,
    pricePerHour: `${idPrefix}${FIELD_IDS.pricePerHour}`,
  };
  const inputClass = compact ? "h-[2.9375rem] rounded-tile" : undefined;
  const textareaClass = cn(
    "w-full border border-border-strong bg-surface px-4 py-3 text-base text-ink transition-colors",
    "placeholder:text-muted/70 focus:border-brand-500",
    compact
      ? "h-[6.1875rem] resize-none rounded-tile border-border py-2"
      : "rounded-control",
  );

  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <FormField id={ids.title} label="Service Title" error={errors.title}>
        <TextInput
          id={ids.title}
          name="title"
          type="text"
          value={values.title}
          invalid={Boolean(errors.title)}
          describedById={describedBy(ids.title, Boolean(errors.title), false)}
          placeholder="e.g. Math Tutoring"
          onChange={(event) => setField("title", event.target.value)}
          className={inputClass}
        />
      </FormField>

      <FormField id={ids.description} label="Description">
        <textarea
          id={ids.description}
          name="description"
          rows={3}
          value={values.description}
          onChange={(event) => setField("description", event.target.value)}
          className={textareaClass}
          placeholder="Share lesson format, goals, and what to expect…"
        />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField id={ids.durationHours} label="Duration (hours)" error={errors.durationHours}>
          <TextInput
            id={ids.durationHours}
            name="durationHours"
            type="number"
            inputMode="numeric"
            min={1}
            max={24}
            step={1}
            value={values.durationHours}
            invalid={Boolean(errors.durationHours)}
            describedById={describedBy(
              ids.durationHours,
              Boolean(errors.durationHours),
              false,
            )}
            onChange={(event) => setField("durationHours", event.target.value)}
            className={inputClass}
          />
        </FormField>

        <FormField id={ids.pricePerHour} label="Price / hour" error={errors.pricePerHour}>
          <TextInput
            id={ids.pricePerHour}
            name="pricePerHour"
            type="number"
            inputMode="decimal"
            min={0.01}
            step="0.01"
            value={values.pricePerHour}
            invalid={Boolean(errors.pricePerHour)}
            describedById={describedBy(
              ids.pricePerHour,
              Boolean(errors.pricePerHour),
              false,
            )}
            placeholder="25.00"
            onChange={(event) => setField("pricePerHour", event.target.value)}
            className={inputClass}
          />
        </FormField>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-body">Mode</h2>
        <div className="flex flex-wrap gap-2.5">
          {SERVICE_MODE_OPTIONS.map((option) => {
            const selected = values.mode === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={selected}
                onClick={() => setField("mode", option.value)}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                  selected
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-border bg-surface text-ink hover:border-brand-300",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        {errors.mode ? (
          <p role="alert" className="text-sm text-danger">
            {errors.mode}
          </p>
        ) : null}
      </section>

      {showAvailability ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-semibold text-ink">Availability</h2>
          <div className="flex flex-col gap-1">
            {WEEKDAY_OPTIONS.map((option) => {
              const day = values.days[option.value];
              const enabled = day.enabled;

              return (
                <div
                  key={option.value}
                  className="flex min-h-10 items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={`${option.label} available`}
                      onClick={() => toggleDay(option.value)}
                      className={cn(
                        "relative h-5 w-9 shrink-0 rounded-full transition-colors",
                        enabled ? "bg-brand-500" : "bg-border",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-0.5 size-4 rounded-full bg-white transition-[left]",
                          enabled ? "left-[1.125rem]" : "left-0.5",
                        )}
                      />
                    </button>
                    <span className="text-sm font-medium text-ink">{option.label}</span>
                  </div>

                  <div
                    className={cn(
                      "flex items-center gap-1.5 text-sm tabular-nums",
                      enabled ? "text-muted" : "text-muted/50",
                    )}
                  >
                    <input
                      type="time"
                      value={day.startTime}
                      disabled={!enabled}
                      onChange={(event) =>
                        setDayTime(option.value, "startTime", event.target.value)
                      }
                      className={cn(
                        "w-[5.75rem] bg-transparent text-right text-sm tabular-nums outline-none",
                        "disabled:cursor-not-allowed",
                        enabled ? "text-muted" : "text-muted/50",
                      )}
                      aria-label={`${option.label} start time`}
                    />
                    <span aria-hidden="true">-</span>
                    <input
                      type="time"
                      value={day.endTime}
                      disabled={!enabled}
                      onChange={(event) =>
                        setDayTime(option.value, "endTime", event.target.value)
                      }
                      className={cn(
                        "w-[5.75rem] bg-transparent text-left text-sm tabular-nums outline-none",
                        "disabled:cursor-not-allowed",
                        enabled ? "text-muted" : "text-muted/50",
                      )}
                      aria-label={`${option.label} end time`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {errors.days ? (
            <p role="alert" className="text-sm text-danger">
              {errors.days}
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
