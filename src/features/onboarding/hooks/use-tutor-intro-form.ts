"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import {
  authService,
  nextOnboardingStep,
  onboardingRoute,
  useAuthSession,
} from "@/features/auth";
import { ROUTES } from "@/config";
import type { AsyncStatus } from "@/types/common";
import { saveTutorIntro, uploadIntroVideo } from "../services/tutor-onboarding.service";

export interface TutorIntroFormValues {
  name: string;
  about: string;
  introVideo: string;
}

export type TutorIntroFormErrors = Partial<Record<keyof TutorIntroFormValues | "videoFile", string>>;

export interface UseTutorIntroFormResult {
  values: TutorIntroFormValues;
  errors: TutorIntroFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isSubmitting: boolean;
  isUploading: boolean;
  videoFileName: string | null;
  setField: <K extends keyof TutorIntroFormValues>(field: K, value: TutorIntroFormValues[K]) => void;
  handleVideoChange: (file: File | null) => Promise<void>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

function validate(values: TutorIntroFormValues): TutorIntroFormErrors {
  const errors: TutorIntroFormErrors = {};

  if (values.name.trim().length > 100) {
    errors.name = "Use no more than 100 characters.";
  }

  if (!values.about.trim()) {
    errors.about = "Please write a short about section.";
  } else if (values.about.trim().length > 5000) {
    errors.about = "Use no more than 5000 characters.";
  }

  if (!values.introVideo.trim()) {
    errors.introVideo = "Upload an intro video or paste its path.";
  } else if (values.introVideo.trim().length > 500) {
    errors.introVideo = "That video path is too long.";
  }

  return errors;
}

/**
 * Tutor onboarding step 1 — `PUT /tutors/me/onboarding/intro`.
 * On success refreshes `/user/profile` flags and routes to the next gate.
 */
export function useTutorIntroForm(): UseTutorIntroFormResult {
  const router = useRouter();
  const { session } = useAuthSession();
  const [values, setValues] = useState<TutorIntroFormValues>({
    name: session?.name ?? "",
    about: "",
    introVideo: "",
  });
  const [errors, setErrors] = useState<TutorIntroFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);

  const setField = useCallback(
    <K extends keyof TutorIntroFormValues>(field: K, value: TutorIntroFormValues[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field]) {
          return current;
        }
        const next = { ...current };
        delete next[field];
        return next;
      });
      setFormError(null);
    },
    [],
  );

  const handleVideoChange = useCallback(async (file: File | null) => {
    if (!file) {
      setVideoFileName(null);
      return;
    }

    setIsUploading(true);
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };
      delete next.videoFile;
      delete next.introVideo;
      return next;
    });

    const result = await uploadIntroVideo(file);
    setIsUploading(false);

    if (!result.ok) {
      setErrors((current) => ({ ...current, videoFile: result.error.message }));
      return;
    }

    setVideoFileName(file.name);
    setValues((current) => ({ ...current, introVideo: result.data }));
  }, []);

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
        about: values.about.trim(),
        introVideo: values.introVideo.trim(),
        ...(values.name.trim() ? { name: values.name.trim() } : {}),
      };

      const result = await saveTutorIntro(payload);
      if (!result.ok) {
        setStatus("error");
        setFormError(result.error.message);
        return;
      }

      const profile = await authService.fetchProfile();
      setStatus("success");

      if (profile.ok) {
        const step = nextOnboardingStep(profile.data);
        router.replace(
          (step ? onboardingRoute(step) : ROUTES.dashboard("tutor")) as Route,
        );
        return;
      }

      router.replace(ROUTES.onboardingTutorExpertise);
    },
    [router, values],
  );

  return {
    values,
    errors,
    status,
    formError,
    isSubmitting: status === "pending",
    isUploading,
    videoFileName,
    setField,
    handleVideoChange,
    handleSubmit,
  };
}
