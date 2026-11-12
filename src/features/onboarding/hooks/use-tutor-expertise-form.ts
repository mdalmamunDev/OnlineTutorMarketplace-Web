"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { authService, nextOnboardingStep, onboardingRoute } from "@/features/auth";
import { ROUTES } from "@/config";
import type { AsyncStatus } from "@/types/common";
import {
  TUTOR_EXPERIENCES,
  TUTOR_MODES,
  type TutorExperience,
  type TutorMode,
} from "../data/tutor-expertise-options";
import {
  fetchMyTutorProfile,
  saveTutorExpertise,
  type CatalogOption,
} from "../services/tutor-onboarding.service";

export interface TutorExpertiseFormValues {
  mode: TutorMode | "";
  experience: TutorExperience | "";
  subjects: CatalogOption[];
  exams: CatalogOption[];
}

export type TutorExpertiseFormErrors = Partial<
  Record<"mode" | "experience" | "subjects" | "exams", string>
>;

export interface UseTutorExpertiseFormResult {
  values: TutorExpertiseFormValues;
  errors: TutorExpertiseFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  setMode: (mode: TutorMode) => void;
  setExperience: (experience: TutorExperience) => void;
  setSubjects: (subjects: CatalogOption[]) => void;
  setExams: (exams: CatalogOption[]) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

function asMode(value: string | null | undefined): TutorMode | "" {
  if (value && (TUTOR_MODES as readonly string[]).includes(value)) {
    return value as TutorMode;
  }
  return "";
}

function asExperience(value: string | null | undefined): TutorExperience | "" {
  if (value && (TUTOR_EXPERIENCES as readonly string[]).includes(value)) {
    return value as TutorExperience;
  }
  return "";
}

function validate(values: TutorExpertiseFormValues): TutorExpertiseFormErrors {
  const errors: TutorExpertiseFormErrors = {};

  if (!values.mode || !(TUTOR_MODES as readonly string[]).includes(values.mode)) {
    errors.mode = "Please choose how you teach.";
  }

  if (
    !values.experience ||
    !(TUTOR_EXPERIENCES as readonly string[]).includes(values.experience)
  ) {
    errors.experience = "Please choose your experience.";
  }

  if (values.subjects.length === 0) {
    errors.subjects = "Select at least one subject.";
  }

  return errors;
}

/**
 * Tutor onboarding step 2 — `PUT /tutors/me/onboarding/expertise`.
 * Prefills from `GET /tutors/me/profile`.
 */
export function useTutorExpertiseForm(): UseTutorExpertiseFormResult {
  const router = useRouter();
  const [values, setValues] = useState<TutorExpertiseFormValues>({
    mode: "",
    experience: "",
    subjects: [],
    exams: [],
  });
  const [errors, setErrors] = useState<TutorExpertiseFormErrors>({});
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
        setValues({
          mode: asMode(profile.mode),
          experience: asExperience(profile.experience),
          subjects: profile.subjects ?? [],
          exams: profile.exams ?? [],
        });
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const clearFieldError = useCallback((field: keyof TutorExpertiseFormErrors) => {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFormError(null);
  }, []);

  const setMode = useCallback(
    (mode: TutorMode) => {
      setValues((current) => ({ ...current, mode }));
      clearFieldError("mode");
    },
    [clearFieldError],
  );

  const setExperience = useCallback(
    (experience: TutorExperience) => {
      setValues((current) => ({ ...current, experience }));
      clearFieldError("experience");
    },
    [clearFieldError],
  );

  const setSubjects = useCallback(
    (subjects: CatalogOption[]) => {
      setValues((current) => ({ ...current, subjects }));
      clearFieldError("subjects");
    },
    [clearFieldError],
  );

  const setExams = useCallback(
    (exams: CatalogOption[]) => {
      setValues((current) => ({ ...current, exams }));
      clearFieldError("exams");
    },
    [clearFieldError],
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

      const result = await saveTutorExpertise({
        mode: values.mode as TutorMode,
        experience: values.experience as TutorExperience,
        subjectIds: values.subjects.map((subject) => subject.id),
        ...(values.exams.length > 0
          ? { examIds: values.exams.map((exam) => exam.id) }
          : {}),
      });

      if (!result.ok) {
        setStatus("error");
        setFormError(result.error.message);
        return;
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

      router.replace(ROUTES.onboardingTutorService);
    },
    [router, values],
  );

  return {
    values,
    errors,
    status,
    formError,
    isLoading,
    isSubmitting: status === "pending",
    setMode,
    setExperience,
    setSubjects,
    setExams,
    handleSubmit,
  };
}
