"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import { Button, Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  TUTOR_EXPERIENCE_OPTIONS,
  TUTOR_MODE_OPTIONS,
} from "../data/tutor-expertise-options";
import { useTutorExpertiseForm } from "../hooks/use-tutor-expertise-form";
import { SearchableMultiSelect } from "./searchable-multi-select";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

/**
 * Tutor expertise step — API-backed searchable multiselects for subjects/exams,
 * pill chips for mode/experience, mockup stepper frame.
 */
export function TutorExpertiseForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    setMode,
    setExperience,
    setSubjects,
    setExams,
    handleSubmit,
  } = useTutorExpertiseForm();

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TutorOnboardingFrame
        activeStep={4}
        title="Your Expertise"
        footer={
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isLoading || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving expertise" />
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
              <Spinner className="size-4" label="Loading saved expertise" />
              Loading your saved expertise…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          <SearchableMultiSelect
            kind="subjects"
            label="Subjects you teach"
            selected={values.subjects}
            onChange={setSubjects}
            placeholder="Select subjects"
            searchPlaceholder="Search subjects…"
            error={errors.subjects}
          />

          <SearchableMultiSelect
            kind="exams"
            label="Exams you prepare students for"
            selected={values.exams}
            onChange={setExams}
            placeholder="Select exams (optional)"
            searchPlaceholder="Search exams…"
            error={errors.exams}
          />

          <ChipSection
            label="Teaching mode"
            error={errors.mode}
            options={TUTOR_MODE_OPTIONS.map((option) => ({
              id: option.value,
              name: option.label,
            }))}
            selectedIds={values.mode ? [values.mode] : []}
            onToggle={(id) => setMode(id as (typeof TUTOR_MODE_OPTIONS)[number]["value"])}
          />

          <ChipSection
            label="Years of experience"
            error={errors.experience}
            options={TUTOR_EXPERIENCE_OPTIONS.map((option) => ({
              id: option.value,
              name: option.label,
            }))}
            selectedIds={values.experience ? [values.experience] : []}
            onToggle={(id) =>
              setExperience(id as (typeof TUTOR_EXPERIENCE_OPTIONS)[number]["value"])
            }
          />
        </div>
      </TutorOnboardingFrame>
    </form>
  );
}

function ChipSection<T extends string>({
  label,
  error,
  options,
  selectedIds,
  onToggle,
}: {
  label: string;
  error?: string;
  options: readonly { id: T; name: string }[];
  selectedIds: readonly T[];
  onToggle: (id: T) => void;
}): ReactNode {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-ink">{label}</h2>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const selected = selectedIds.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onToggle(option.id)}
              className={cn(
                "inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                selected
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-border bg-surface text-body hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {option.name}
            </button>
          );
        })}
      </div>
      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </section>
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
