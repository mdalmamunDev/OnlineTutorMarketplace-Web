"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  Spinner,
  TextInput,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  SERVICE_MODE_OPTIONS,
  WEEKDAY_OPTIONS,
} from "../data/tutor-service-options";
import { useTutorServiceForm } from "../hooks/use-tutor-service-form";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

const FIELD_IDS = {
  title: "tutor-service-title",
  description: "tutor-service-description",
  durationHours: "tutor-service-duration",
  pricePerHour: "tutor-service-price",
} as const;

/**
 * Tutor onboarding step 3 — first service + weekly availability.
 */
export function TutorServiceForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    setField,
    toggleDay,
    setDayTime,
    handleSubmit,
  } = useTutorServiceForm();

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TutorOnboardingFrame
        activeStep={5}
        title="Services & Availability"
        footer={
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isLoading || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving service" />
                Saving…
              </>
            ) : (
              "Continue"
            )}
          </Button>
        }
      >
        <div className="flex flex-col gap-7">
          {isLoading ? (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Spinner className="size-4" label="Loading saved service" />
              Loading your saved service…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          <FormField id={FIELD_IDS.title} label="Service title" error={errors.title}>
            <TextInput
              id={FIELD_IDS.title}
              name="title"
              type="text"
              value={values.title}
              invalid={Boolean(errors.title)}
              describedById={describedBy(FIELD_IDS.title, Boolean(errors.title), false)}
              placeholder="e.g. Algebra 1:1 tutoring"
              onChange={(event) => setField("title", event.target.value)}
            />
          </FormField>

          <FormField
            id={FIELD_IDS.description}
            label="Description"
            hint="Optional — what students get in this service."
          >
            <textarea
              id={FIELD_IDS.description}
              name="description"
              rows={4}
              value={values.description}
              onChange={(event) => setField("description", event.target.value)}
              className={cn(
                "w-full rounded-control border border-border-strong bg-surface px-4 py-3 text-base text-ink transition-colors",
                "placeholder:text-muted/70 focus:border-brand-500",
              )}
              placeholder="Share lesson format, goals, and what to expect…"
            />
          </FormField>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-ink">Service mode</h2>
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
                      "inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                      selected
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-border bg-surface text-body hover:border-brand-300 hover:text-brand-700",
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

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id={FIELD_IDS.durationHours}
              label="Duration (hours)"
              error={errors.durationHours}
            >
              <TextInput
                id={FIELD_IDS.durationHours}
                name="durationHours"
                type="number"
                inputMode="numeric"
                min={1}
                max={24}
                step={1}
                value={values.durationHours}
                invalid={Boolean(errors.durationHours)}
                describedById={describedBy(
                  FIELD_IDS.durationHours,
                  Boolean(errors.durationHours),
                  false,
                )}
                onChange={(event) => setField("durationHours", event.target.value)}
              />
            </FormField>

            <FormField
              id={FIELD_IDS.pricePerHour}
              label="Price per hour"
              error={errors.pricePerHour}
            >
              <TextInput
                id={FIELD_IDS.pricePerHour}
                name="pricePerHour"
                type="number"
                inputMode="decimal"
                min={0.01}
                step="0.01"
                value={values.pricePerHour}
                invalid={Boolean(errors.pricePerHour)}
                describedById={describedBy(
                  FIELD_IDS.pricePerHour,
                  Boolean(errors.pricePerHour),
                  false,
                )}
                placeholder="25.00"
                onChange={(event) => setField("pricePerHour", event.target.value)}
              />
            </FormField>
          </div>

          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-semibold text-ink">Weekly availability</h2>
              <p className="text-sm text-muted">
                Optional — pick the days you teach and set your hours.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {WEEKDAY_OPTIONS.map((option) => {
                const selected = values.days[option.value].enabled;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleDay(option.value)}
                    className={cn(
                      "inline-flex h-10 min-w-12 items-center justify-center rounded-full border px-3 text-sm font-medium transition-colors",
                      selected
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-border bg-surface text-body hover:border-brand-300 hover:text-brand-700",
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3">
              {WEEKDAY_OPTIONS.filter((option) => values.days[option.value].enabled).map(
                (option) => {
                  const day = values.days[option.value];
                  return (
                    <div
                      key={option.value}
                      className="grid grid-cols-[3.5rem_1fr_1fr] items-center gap-3 rounded-control border border-border px-3 py-2.5"
                    >
                      <span className="text-sm font-medium text-ink">{option.label}</span>
                      <input
                        type="time"
                        value={day.startTime}
                        onChange={(event) =>
                          setDayTime(option.value, "startTime", event.target.value)
                        }
                        className="h-10 rounded-control border border-border-strong bg-surface px-3 text-sm text-ink focus:border-brand-500"
                        aria-label={`${option.label} start time`}
                      />
                      <input
                        type="time"
                        value={day.endTime}
                        onChange={(event) =>
                          setDayTime(option.value, "endTime", event.target.value)
                        }
                        className="h-10 rounded-control border border-border-strong bg-surface px-3 text-sm text-ink focus:border-brand-500"
                        aria-label={`${option.label} end time`}
                      />
                    </div>
                  );
                },
              )}
            </div>

            {errors.days ? (
              <p role="alert" className="text-sm text-danger">
                {errors.days}
              </p>
            ) : null}
          </section>
        </div>
      </TutorOnboardingFrame>
    </form>
  );
}

function FormAlert({ message }: { message: string }): ReactNode {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-control border border-danger/30 bg-danger-soft p-4 text-sm text-danger"
    >
      <AlertCircleIcon className="mt-0.5 size-5 shrink-0" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
