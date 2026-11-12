"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { authService, nextOnboardingStep, onboardingRoute } from "@/features/auth";
import { ROUTES } from "@/config";
import type { AsyncStatus } from "@/types/common";
import {
  SERVICE_MODES,
  WEEKDAYS,
  type AvailabilitySlotInput,
  type ServiceMode,
  type Weekday,
} from "../data/tutor-service-options";
import {
  createTutorService,
  fetchMyTutorProfile,
  saveTutorAvailability,
  updateTutorService,
} from "../services/tutor-onboarding.service";

export interface DayAvailability {
  enabled: boolean;
  startTime: string;
  endTime: string;
}

export interface TutorServiceFormValues {
  title: string;
  description: string;
  mode: ServiceMode | "";
  durationHours: string;
  pricePerHour: string;
  days: Record<Weekday, DayAvailability>;
}

export type TutorServiceFormErrors = Partial<
  Record<"title" | "mode" | "durationHours" | "pricePerHour" | "days", string>
>;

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

const DEFAULT_DAY: DayAvailability = {
  enabled: false,
  startTime: "09:00",
  endTime: "17:00",
};

function emptyDays(): Record<Weekday, DayAvailability> {
  return {
    mon: { ...DEFAULT_DAY },
    tue: { ...DEFAULT_DAY },
    wed: { ...DEFAULT_DAY },
    thu: { ...DEFAULT_DAY },
    fri: { ...DEFAULT_DAY },
    sat: { ...DEFAULT_DAY },
    sun: { ...DEFAULT_DAY },
  };
}

function toHhMm(value: string): string {
  return value.slice(0, 5);
}

function asServiceMode(value: string | null | undefined): ServiceMode | "" {
  if (value && (SERVICE_MODES as readonly string[]).includes(value)) {
    return value as ServiceMode;
  }
  return "";
}

function daysFromAvailability(
  slots: { weekday: string; startTime: string; endTime: string }[],
): Record<Weekday, DayAvailability> {
  const days = emptyDays();
  for (const slot of slots) {
    if (!(WEEKDAYS as readonly string[]).includes(slot.weekday)) {
      continue;
    }
    const day = slot.weekday as Weekday;
    days[day] = {
      enabled: true,
      startTime: toHhMm(slot.startTime),
      endTime: toHhMm(slot.endTime),
    };
  }
  return days;
}

function validate(values: TutorServiceFormValues): TutorServiceFormErrors {
  const errors: TutorServiceFormErrors = {};

  if (!values.title.trim()) {
    errors.title = "Please enter a service title.";
  } else if (values.title.trim().length > 150) {
    errors.title = "Use no more than 150 characters.";
  }

  if (!values.mode || !(SERVICE_MODES as readonly string[]).includes(values.mode)) {
    errors.mode = "Please choose a teaching mode.";
  }

  const duration = Number(values.durationHours);
  if (!values.durationHours.trim() || !Number.isInteger(duration) || duration < 1 || duration > 24) {
    errors.durationHours = "Duration must be a whole number from 1 to 24 hours.";
  }

  const price = Number(values.pricePerHour);
  if (!values.pricePerHour.trim() || Number.isNaN(price) || price < 0.01) {
    errors.pricePerHour = "Enter a price of at least 0.01.";
  }

  const enabledDays = WEEKDAYS.filter((day) => values.days[day].enabled);
  for (const day of enabledDays) {
    const { startTime, endTime } = values.days[day];
    if (!/^\d{2}:\d{2}$/.test(startTime) || !/^\d{2}:\d{2}$/.test(endTime)) {
      errors.days = "Use HH:MM times for each available day.";
      break;
    }
    if (startTime >= endTime) {
      errors.days = "End time must be after start time on each available day.";
      break;
    }
  }

  return errors;
}

function toSlots(values: TutorServiceFormValues): AvailabilitySlotInput[] {
  return WEEKDAYS.flatMap((day) => {
    const slot = values.days[day];
    if (!slot.enabled) {
      return [];
    }
    return [{ weekday: day, startTime: slot.startTime, endTime: slot.endTime }];
  });
}

/**
 * Tutor onboarding step 3 — create/update first service + optional weekly availability.
 * Prefills from `GET /tutors/me/profile`.
 */
export function useTutorServiceForm(): UseTutorServiceFormResult {
  const router = useRouter();
  const [values, setValues] = useState<TutorServiceFormValues>({
    title: "",
    description: "",
    mode: "",
    durationHours: "1",
    pricePerHour: "",
    days: emptyDays(),
  });
  const [existingServiceId, setExistingServiceId] = useState<number | null>(null);
  const [errors, setErrors] = useState<TutorServiceFormErrors>({});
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
          setValues({
            title: service.title,
            description: service.description?.trim() || "",
            mode: asServiceMode(service.mode),
            durationHours: String(service.durationHours || 1),
            pricePerHour: String(service.pricePerHour ?? ""),
            days: daysFromAvailability(profile.availability ?? []),
          });
        } else if ((profile.availability?.length ?? 0) > 0) {
          setValues((current) => ({
            ...current,
            days: daysFromAvailability(profile.availability ?? []),
          }));
        }
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const setField = useCallback(
    <K extends keyof Omit<TutorServiceFormValues, "days">>(
      field: K,
      value: TutorServiceFormValues[K],
    ) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field as keyof TutorServiceFormErrors]) {
          return current;
        }
        const next = { ...current };
        delete next[field as keyof TutorServiceFormErrors];
        return next;
      });
      setFormError(null);
    },
    [],
  );

  const toggleDay = useCallback((day: Weekday) => {
    setValues((current) => ({
      ...current,
      days: {
        ...current.days,
        [day]: { ...current.days[day], enabled: !current.days[day].enabled },
      },
    }));
    setErrors((current) => {
      if (!current.days) {
        return current;
      }
      const next = { ...current };
      delete next.days;
      return next;
    });
    setFormError(null);
  }, []);

  const setDayTime = useCallback(
    (day: Weekday, field: "startTime" | "endTime", value: string) => {
      setValues((current) => ({
        ...current,
        days: {
          ...current.days,
          [day]: { ...current.days[day], [field]: value },
        },
      }));
      setErrors((current) => {
        if (!current.days) {
          return current;
        }
        const next = { ...current };
        delete next.days;
        return next;
      });
      setFormError(null);
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validate(values);
      setErrors(nextErrors);
      if (Object.values(nextErrors).some(Boolean)) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const payload = {
        title: values.title.trim(),
        mode: values.mode as ServiceMode,
        durationHours: Number(values.durationHours),
        pricePerHour: Number(values.pricePerHour).toFixed(2),
        ...(values.description.trim()
          ? { description: values.description.trim() }
          : {}),
      };

      const serviceResult = existingServiceId
        ? await updateTutorService(existingServiceId, payload)
        : await createTutorService(payload);

      if (!serviceResult.ok) {
        setStatus("error");
        setFormError(serviceResult.error.message);
        return;
      }

      const slots = toSlots(values);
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
    [existingServiceId, router, values],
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
