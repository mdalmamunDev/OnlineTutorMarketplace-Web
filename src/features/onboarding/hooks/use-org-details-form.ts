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
  ORG_TYPE_OPTIONS,
  type OrgTypeOption,
} from "../data/org-details-options";
import {
  fetchMyOrganizationProfile,
  saveOrgDetails,
  uploadOrgLogo,
} from "../services/org-onboarding.service";

export interface OrgDetailsFormValues {
  name: string;
  organizationType: string;
  description: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logo: string;
}

export type OrgDetailsFormErrors = Partial<
  Record<keyof OrgDetailsFormValues | "logoFile", string>
>;

export interface UseOrgDetailsFormResult {
  values: OrgDetailsFormValues;
  errors: OrgDetailsFormErrors;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isUploadingLogo: boolean;
  setField: <K extends keyof OrgDetailsFormValues>(
    field: K,
    value: OrgDetailsFormValues[K],
  ) => void;
  handleLogoChange: (file: File | null) => Promise<void>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

const EMPTY_VALUES: OrgDetailsFormValues = {
  name: "",
  organizationType: "",
  description: "",
  country: "",
  city: "",
  address: "",
  phone: "",
  email: "",
  website: "",
  logo: "",
};

function isOrgType(value: string): value is OrgTypeOption {
  return (ORG_TYPE_OPTIONS as readonly string[]).includes(value);
}

function validate(values: OrgDetailsFormValues): OrgDetailsFormErrors {
  const errors: OrgDetailsFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Organisation name is required.";
  } else if (values.name.trim().length > 150) {
    errors.name = "Use no more than 150 characters.";
  }

  if (!values.organizationType.trim()) {
    errors.organizationType = "Select an organisation type.";
  } else if (!isOrgType(values.organizationType.trim())) {
    errors.organizationType = "Choose a valid organisation type.";
  }

  if (!values.description.trim()) {
    errors.description = "Add a short description.";
  } else if (values.description.trim().length > 1000) {
    errors.description = "Use no more than 1000 characters.";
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

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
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
 * Organisation onboarding step 3 — `PUT /organizations/me/onboarding/details`.
 * Prefills from `GET /organizations/me`.
 */
export function useOrgDetailsForm(): UseOrgDetailsFormResult {
  const router = useRouter();
  const { session } = useAuthSession();
  const [values, setValues] = useState<OrgDetailsFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<OrgDetailsFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await fetchMyOrganizationProfile();
      if (cancelled) {
        return;
      }

      if (result.ok) {
        const data = result.data;
        setValues({
          name: data.name?.trim() || session?.name || "",
          organizationType: data.organizationType?.trim() || "",
          description: data.description?.trim() || "",
          country: data.country?.trim() || "",
          city: data.city?.trim() || "",
          address: data.address?.trim() || "",
          phone: data.phone?.trim() || "",
          email: data.email?.trim() || session?.email || "",
          website: data.website?.trim() || "",
          logo: data.logo?.trim() || "",
        });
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

    setIsUploadingLogo(true);
    setFormError(null);
    setErrors((current) => {
      const next = { ...current };
      delete next.logoFile;
      delete next.logo;
      return next;
    });

    const result = await uploadOrgLogo(file);
    setIsUploadingLogo(false);

    if (!result.ok) {
      setErrors((current) => ({ ...current, logoFile: result.error.message }));
      return;
    }

    setValues((current) => ({ ...current, logo: result.data }));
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
        organizationType: values.organizationType.trim(),
        description: values.description.trim(),
        country: values.country.trim(),
        city: values.city.trim(),
        address: values.address.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        ...(website ? { website } : {}),
        ...(values.logo.trim() ? { logo: values.logo.trim() } : {}),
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
    isUploadingLogo,
    setField,
    handleLogoChange,
    handleSubmit,
  };
}
