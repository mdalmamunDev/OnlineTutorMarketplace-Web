"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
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
import {
  fetchMyTutorProfile,
  saveTutorIntro,
  saveTutorProfileImage,
  uploadIntroVideo,
  uploadProfileImage,
} from "../services/tutor-onboarding.service";

export interface TutorIntroFormValues {
  name: string;
  about: string;
  introVideo: string;
  profileImage: string;
}

export type TutorIntroFormErrors = Partial<
  Record<keyof TutorIntroFormValues | "videoFile" | "imageFile", string>
>;

export type TutorIntroUploadKind = "image" | "video" | null;

export interface UseTutorIntroFormResult {
  values: TutorIntroFormValues;
  errors: TutorIntroFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  uploadingKind: TutorIntroUploadKind;
  videoFileName: string | null;
  setField: <K extends keyof TutorIntroFormValues>(field: K, value: TutorIntroFormValues[K]) => void;
  handleImageChange: (file: File | null) => Promise<void>;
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

  if (values.profileImage.trim().length > 500) {
    errors.profileImage = "That image path is too long.";
  }

  return errors;
}

/**
 * Tutor onboarding step 1 — profile image (`PUT /user/profile`) +
 * `PUT /tutors/me/onboarding/intro`. Prefills from `GET /tutors/me/profile`.
 */
export function useTutorIntroForm(): UseTutorIntroFormResult {
  const router = useRouter();
  const { session } = useAuthSession();
  const [values, setValues] = useState<TutorIntroFormValues>({
    name: session?.name ?? "",
    about: "",
    introVideo: "",
    profileImage: session?.profileImage ?? "",
  });
  const [errors, setErrors] = useState<TutorIntroFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadingKind, setUploadingKind] = useState<TutorIntroUploadKind>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await fetchMyTutorProfile();
      if (cancelled) {
        return;
      }

      if (result.ok) {
        const { user, profile } = result.data;
        setValues({
          name: user.name || session?.name || "",
          about: profile?.about?.trim() || "",
          introVideo: profile?.introVideo?.trim() || "",
          profileImage: user.profileImage?.trim() || session?.profileImage || "",
        });
        if (profile?.introVideo?.trim()) {
          setVideoFileName(profile.introVideo.trim().split("/").pop() ?? null);
        }
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [session?.name, session?.profileImage]);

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

  const handleImageChange = useCallback(async (file: File | null) => {
    if (!file) {
      return;
    }

    setUploadingKind("image");
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };
      delete next.imageFile;
      delete next.profileImage;
      return next;
    });

    const result = await uploadProfileImage(file);
    setUploadingKind(null);

    if (!result.ok) {
      setErrors((current) => ({ ...current, imageFile: result.error.message }));
      return;
    }

    setValues((current) => ({ ...current, profileImage: result.data }));
  }, []);

  const handleVideoChange = useCallback(async (file: File | null) => {
    if (!file) {
      setVideoFileName(null);
      return;
    }

    setUploadingKind("video");
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };
      delete next.videoFile;
      delete next.introVideo;
      return next;
    });

    const result = await uploadIntroVideo(file);
    setUploadingKind(null);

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

      const profileImage = values.profileImage.trim();
      const initialImage = (session?.profileImage ?? "").trim();
      if (profileImage && profileImage !== initialImage) {
        const imageResult = await saveTutorProfileImage(profileImage);
        if (!imageResult.ok) {
          setStatus("error");
          setFormError(imageResult.error.message);
          setErrors((current) => ({
            ...current,
            profileImage: imageResult.error.message,
          }));
          return;
        }
      }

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

      const profile = await authService.fetchProfile({ force: true });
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
    [router, session?.profileImage, values],
  );

  return {
    values,
    errors,
    status,
    formError,
    isLoading,
    isSubmitting: status === "pending",
    uploadingKind,
    videoFileName,
    setField,
    handleImageChange,
    handleVideoChange,
    handleSubmit,
  };
}
