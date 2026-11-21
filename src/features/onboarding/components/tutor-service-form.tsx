"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import { Button, Spinner, SurfaceCard } from "@/components/ui";
import { TutorServiceFields } from "@/features/tutor-services";
import { useTutorServiceForm } from "../hooks/use-tutor-service-form";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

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

          <SurfaceCard className="px-5 py-6 sm:px-8 sm:py-8">
            <TutorServiceFields
              values={values}
              errors={errors}
              setField={setField}
              toggleDay={toggleDay}
              setDayTime={setDayTime}
              showAvailability
            />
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
