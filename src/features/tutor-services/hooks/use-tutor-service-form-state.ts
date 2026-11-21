"use client";

import { useCallback, useState, type Dispatch, type SetStateAction } from "react";
import type { Weekday } from "../data/service-options";
import {
  emptyTutorServiceFormValues,
  validateTutorServiceForm,
  type TutorServiceFormErrors,
  type TutorServiceFormValues,
} from "../lib/service-form";

export interface UseTutorServiceFormStateOptions {
  initialValues?: TutorServiceFormValues;
  /** When true, at least one availability day must be enabled. */
  requireAvailability?: boolean;
}

export interface UseTutorServiceFormStateResult {
  values: TutorServiceFormValues;
  errors: TutorServiceFormErrors;
  setValues: Dispatch<SetStateAction<TutorServiceFormValues>>;
  setErrors: Dispatch<SetStateAction<TutorServiceFormErrors>>;
  setField: <K extends keyof Omit<TutorServiceFormValues, "days">>(
    field: K,
    value: TutorServiceFormValues[K],
  ) => void;
  toggleDay: (day: Weekday) => void;
  setDayTime: (day: Weekday, field: "startTime" | "endTime", value: string) => void;
  /** Runs validation, updates errors, and returns whether the form is valid. */
  validate: () => boolean;
  reset: (next?: TutorServiceFormValues) => void;
}

/**
 * Shared controlled state for the tutor create/edit service form.
 * Submit, loading, and navigation stay in the calling feature.
 */
export function useTutorServiceFormState(
  options: UseTutorServiceFormStateOptions = {},
): UseTutorServiceFormStateResult {
  const { initialValues, requireAvailability = false } = options;
  const [values, setValues] = useState<TutorServiceFormValues>(
    () => initialValues ?? emptyTutorServiceFormValues(),
  );
  const [errors, setErrors] = useState<TutorServiceFormErrors>({});

  const clearFieldError = useCallback((field: keyof TutorServiceFormErrors) => {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
  }, []);

  const setField = useCallback(
    <K extends keyof Omit<TutorServiceFormValues, "days">>(
      field: K,
      value: TutorServiceFormValues[K],
    ) => {
      setValues((current) => ({ ...current, [field]: value }));
      clearFieldError(field as keyof TutorServiceFormErrors);
    },
    [clearFieldError],
  );

  const toggleDay = useCallback(
    (day: Weekday) => {
      setValues((current) => ({
        ...current,
        days: {
          ...current.days,
          [day]: { ...current.days[day], enabled: !current.days[day].enabled },
        },
      }));
      clearFieldError("days");
    },
    [clearFieldError],
  );

  const setDayTime = useCallback(
    (day: Weekday, field: "startTime" | "endTime", value: string) => {
      setValues((current) => ({
        ...current,
        days: {
          ...current.days,
          [day]: { ...current.days[day], [field]: value },
        },
      }));
      clearFieldError("days");
    },
    [clearFieldError],
  );

  const validate = useCallback(() => {
    const nextErrors = validateTutorServiceForm(values, { requireAvailability });
    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  }, [requireAvailability, values]);

  const reset = useCallback((next?: TutorServiceFormValues) => {
    setValues(next ?? emptyTutorServiceFormValues());
    setErrors({});
  }, []);

  return {
    values,
    errors,
    setValues,
    setErrors,
    setField,
    toggleDay,
    setDayTime,
    validate,
    reset,
  };
}
