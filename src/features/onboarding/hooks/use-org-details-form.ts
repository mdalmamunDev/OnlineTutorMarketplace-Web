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
  fetchMyOrganizationProfile,
  saveOrgDetails,
  uploadOrgIntroVideo,
  uploadOrgLogo,
} from "../services/org-onboarding.service";

export interface OrgDetailsFormValues {
  name: string;
  description: string;
  introVideo: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logo: string;
}

export type OrgDetailsFormErrors = Partial<
  Record<keyof OrgDetailsFormValues | "logoFile" | "videoFile", string>
>;

export type OrgDetailsUploadKind = "image" | "video" | null;

export interface UseOrgDetailsFormResult {
  values: OrgDetailsFormValues;
  errors: OrgDetailsFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  uploadingKind: OrgDetailsUploadKind;
  videoFileName: string | null;
  setField: <K extends keyof OrgDetailsFormValues>(
    field: K,
    value: OrgDetailsFormValues[K],
  ) => void;
  handleLogoChange: (file: File | null) => Promise<void>;
  handleVideoChange: (file: File | null) => Promise<void>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

const EMPTY_VALUES: OrgDetailsFormValues = {
  name: "",
  description: "",
  introVideo: "",
  country: "",
  city: "",
  address: "",
  phone: "",
  email: "",
  website: "",
  logo: "",
};

function validate(values: OrgDetailsFormValues): OrgDetailsFormErrors {
  const errors: OrgDetailsFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Organization name is required.";
  } else if (values.name.trim().length > 150) {
    errors.name = "Use no more than 150 characters.";
  }

  if (!values.description.trim()) {
    errors.description = "Add a short description.";
  } else if (values.description.trim().length > 5000) {
    errors.description = "Use no more than 5000 characters.";
  }

  if (!values.introVideo.trim()) {
    errors.introVideo = "Upload an intro video.";
  } else if (values.introVideo.trim().length > 500) {
    errors.introVideo = "That video path is too long.";
  }

  if (!values.country.trim()) {
    errors.country = "Country is required.";
  }

  if (!values.city.trim()) {
    errors.city = "City is required.";
  }

  if (!values.address.trim()) {
    errors.address = "Address is required.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  }

  if (values.website.trim()) {
    try {
      const parsed = new URL(
        values.website.trim().startsWith("http")
          ? values.website.trim()
          : `https://${values.website.trim()}`,
      );
      if (!parsed.hostname.includes(".")) {
        errors.website = "Enter a valid website URL.";
      }
    } catch {
      errors.website = "Enter a valid website URL.";
    }
  }

  return errors;
}

/**
 * Organization onboarding step 3 — `PUT /organizations/me/onboarding/details`.
 * Prefills from `GET /organizations/me/profile`.
 */
export function useOrgDetailsForm(): UseOrgDetailsFormResult {
  const router = useRouter();
  const { session } = useAuthSession();
  const [values, setValues] = useState<OrgDetailsFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<OrgDetailsFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadingKind, setUploadingKind] = useState<OrgDetailsUploadKind>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await fetchMyOrganizationProfile();
      if (cancelled) {
        return;
      }

      if (result.ok) {
        const { user, profile } = result.data;
        const introVideo = profile?.introVideo?.trim() || "";
        setValues({
          name: user.name?.trim() || session?.name || "",
          description: profile?.description?.trim() || "",
          introVideo,
          country: profile?.country?.trim() || "",
          city: profile?.city?.trim() || "",
          address: user.address?.trim() || "",
          phone: user.phone?.trim() || "",
          email: user.email?.trim() || session?.email || "",
          website: profile?.website?.trim() || "",
          logo: user.profileImage?.trim() || "",
        });
        if (introVideo) {
          setVideoFileName(introVideo.split("/").pop() ?? null);
        }
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [session?.email, session?.name]);

  const setField = useCallback(
    <K extends keyof OrgDetailsFormValues>(
      field: K,
      value: OrgDetailsFormValues[K],
    ) => {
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

  const handleLogoChange = useCallback(async (file: File | null) => {
    if (!file) {
      return;
    }

    setUploadingKind("image");
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };
      delete next.logoFile;
      delete next.logo;
      return next;
    });

    const result = await uploadOrgLogo(file);
    setUploadingKind(null);

    if (!result.ok) {
      setErrors((current) => ({ ...current, logoFile: result.error.message }));
      return;
    }

    setValues((current) => ({ ...current, logo: result.data }));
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

    const result = await uploadOrgIntroVideo(file);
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

      const website = values.website.trim();
      const payload = {
        name: values.name.trim(),
        description: values.description.trim(),
        introVideo: values.introVideo.trim(),
        country: values.country.trim(),
        city: values.city.trim(),
        phone: values.phone.trim(),
        address: values.address.trim(),
        ...(website ? { website } : {}),
        ...(values.logo.trim() ? { profileImage: values.logo.trim() } : {}),
      };

      const result = await saveOrgDetails(payload);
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
          (step
            ? onboardingRoute(step)
            : ROUTES.onboardingOrgPrograms) as Route,
        );
        return;
      }

      router.replace(ROUTES.onboardingOrgPrograms);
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
    uploadingKind,
    videoFileName,
    setField,
    handleLogoChange,
    handleVideoChange,
    handleSubmit,
  };
}
