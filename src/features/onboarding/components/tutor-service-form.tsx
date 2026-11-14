"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  Spinner,
  SurfaceCard,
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
        title="Create Your First Service"
        wrapInCard={false}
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
        <div className="flex flex-col gap-5">
          {isLoading ? (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Spinner className="size-4" label="Loading saved service" />
              Loading your saved service…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          <SurfaceCard className="flex flex-col gap-5 px-5 py-6 sm:px-8 sm:py-8">
            <FormField id={FIELD_IDS.title} label="Service Title" error={errors.title}>
              <TextInput
                id={FIELD_IDS.title}
                name="title"
                type="text"
                value={values.title}
                invalid={Boolean(errors.title)}
                describedById={describedBy(FIELD_IDS.title, Boolean(errors.title), false)}
                placeholder="e.g. Math Tutoring"
                onChange={(event) => setField("title", event.target.value)}
              />
            </FormField>

            <FormField id={FIELD_IDS.description} label="Description">
              <textarea
                id={FIELD_IDS.description}
                name="description"
                rows={3}
                value={values.description}
                onChange={(event) => setField("description", event.target.value)}
                className={cn(
                  "w-full rounded-control border border-border-strong bg-surface px-4 py-3 text-base text-ink transition-colors",
                  "placeholder:text-muted/70 focus:border-brand-500",
                )}
                placeholder="Share lesson format, goals, and what to expect…"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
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
                label="Price / hour"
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
          </SurfaceCard>

          <SurfaceCard className="flex flex-col gap-5 px-5 py-6 sm:px-8 sm:py-8">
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
          </SurfaceCard>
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
