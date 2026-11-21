"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { authService, nextOnboardingStep, onboardingRoute } from "@/features/auth";
import {
  createTutorService,
  saveTutorAvailability,
  toAvailabilitySlots,
  toTutorServicePayload,
  updateTutorService,
  useTutorServiceFormState,
  valuesFromService,
  type TutorServiceFormErrors,
  type TutorServiceFormValues,
  type Weekday,
} from "@/features/tutor-services";
import { ROUTES } from "@/config";
import type { AsyncStatus } from "@/types/common";
import { fetchMyTutorProfile } from "../services/tutor-onboarding.service";

export type {
  DayAvailability,
  TutorServiceFormErrors,
  TutorServiceFormValues,
} from "@/features/tutor-services";

export interface UseTutorServiceFormResult {
  values: TutorServiceFormValues;
  errors: TutorServiceFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  setField: <K extends keyof Omit<TutorServiceFormValues, "days">>(
    field: K,
    value: TutorServiceFormValues[K],
  ) => void;
  toggleDay: (day: Weekday) => void;
  setDayTime: (day: Weekday, field: "startTime" | "endTime", value: string) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

/**
 * Tutor onboarding step 3 — create/update first service + optional weekly availability.
 * Prefills from `GET /tutors/me/profile`.
 */
export function useTutorServiceForm(): UseTutorServiceFormResult {
  const router = useRouter();
  const {
    values,
    errors,
    setValues,
    setField: setFormField,
    toggleDay: toggleFormDay,
    setDayTime: setFormDayTime,
    validate,
  } = useTutorServiceFormState();
  const [existingServiceId, setExistingServiceId] = useState<number | null>(null);
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await fetchMyTutorProfile();
      if (cancelled) {
        return;
      }

      if (result.ok && result.data.profile) {
        const profile = result.data.profile;
        const service = profile.services?.[0];
        if (service) {
          setExistingServiceId(service.id);
          setValues(
            valuesFromService({
              ...service,
              availability: profile.availability ?? [],
            }),
          );
        } else if ((profile.availability?.length ?? 0) > 0) {
          setValues((current) => ({
            ...current,
            days: valuesFromService({
              title: current.title,
              availability: profile.availability ?? [],
            }).days,
          }));
        }
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [setValues]);

  const setField = useCallback(
    <K extends keyof Omit<TutorServiceFormValues, "days">>(
      field: K,
      value: TutorServiceFormValues[K],
    ) => {
      setFormField(field, value);
      setFormError(null);
    },
    [setFormField],
  );

  const toggleDay = useCallback(
    (day: Weekday) => {
      toggleFormDay(day);
      setFormError(null);
    },
    [toggleFormDay],
  );

  const setDayTime = useCallback(
    (day: Weekday, field: "startTime" | "endTime", value: string) => {
      setFormDayTime(day, field, value);
      setFormError(null);
    },
    [setFormDayTime],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!validate()) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const payload = toTutorServicePayload(values);
      const serviceResult = existingServiceId
        ? await updateTutorService(existingServiceId, payload)
        : await createTutorService(payload);

      if (!serviceResult.ok) {
        setStatus("error");
        setFormError(serviceResult.error.message);
        return;
      }

      const slots = toAvailabilitySlots(values);
      if (slots.length > 0 || existingServiceId !== null) {
        const availabilityResult = await saveTutorAvailability(slots);
        if (!availabilityResult.ok) {
          setStatus("error");
          setFormError(
            `Service saved, but availability failed: ${availabilityResult.error.message}`,
          );
        }
      }

      const profile = await authService.fetchProfile({ force: true });
      setStatus("success");

      if (profile.ok) {
        const step = nextOnboardingStep(profile.data);
        router.replace(
          (step ? onboardingRoute(step) : ROUTES.dashboard("tutor")) as Route,
        );
        return;
      }

      router.replace(ROUTES.dashboard("tutor"));
    },
    [existingServiceId, router, validate, values],
  );

  return {
    values,
    errors,
    status,
    formError,
    isLoading,
    isSubmitting: status === "pending",
    setField,
    toggleDay,
    setDayTime,
    handleSubmit,
  };
}
