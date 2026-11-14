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
import type { CatalogOption } from "../types";
import {
  fetchMyOrganizationProfile,
  saveOrgPrograms,
} from "../services/org-onboarding.service";

export interface OrgProgramsFormValues {
  admissionInfo: string;
  educationLevels: CatalogOption[];
  facilities: CatalogOption[];
  exams: CatalogOption[];
}

export type OrgProgramsFormErrors = Partial<
  Record<"admissionInfo" | "educationLevels" | "facilities" | "exams", string>
>;

export interface OrgRoleFlags {
  isSchool: boolean;
  isCenter: boolean;
}

export interface UseOrgProgramsFormResult {
  values: OrgProgramsFormValues;
  errors: OrgProgramsFormErrors;
  roles: OrgRoleFlags;
  status: AsyncStatus;
  formError: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  setAdmissionInfo: (value: string) => void;
  setEducationLevels: (next: CatalogOption[]) => void;
  setFacilities: (next: CatalogOption[]) => void;
  setExams: (next: CatalogOption[]) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

const EMPTY_VALUES: OrgProgramsFormValues = {
  admissionInfo: "",
  educationLevels: [],
  facilities: [],
  exams: [],
};

function roleFlags(roles: readonly string[] | null | undefined): OrgRoleFlags {
  return {
    isSchool: Boolean(roles?.includes("school")),
    isCenter: Boolean(roles?.includes("center")),
  };
}

function validate(
  values: OrgProgramsFormValues,
  roles: OrgRoleFlags,
): OrgProgramsFormErrors {
  const errors: OrgProgramsFormErrors = {};

  if (roles.isSchool) {
    if (!values.admissionInfo.trim()) {
      errors.admissionInfo = "Add admission information.";
    } else if (values.admissionInfo.trim().length > 5000) {
      errors.admissionInfo = "Use no more than 5000 characters.";
    }
    if (values.educationLevels.length === 0) {
      errors.educationLevels = "Select at least one education level.";
    }
    if (values.facilities.length === 0) {
      errors.facilities = "Select at least one facility.";
    }
  }

  if (roles.isCenter && values.exams.length === 0) {
    errors.exams = "Select at least one exam.";
  }

  return errors;
}

/**
 * Organization onboarding step 4 — `PUT /organizations/me/onboarding/programs`.
 * Prefills from `GET /organizations/me/profile`. Fields depend on school/center roles.
 */
export function useOrgProgramsForm(): UseOrgProgramsFormResult {
  const router = useRouter();
  const { session } = useAuthSession();
  const roles = roleFlags(session?.roles);

  const [values, setValues] = useState<OrgProgramsFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<OrgProgramsFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      const result = await fetchMyOrganizationProfile();
      if (cancelled) {
        return;
      }

      if (result.ok && result.data.profile) {
        const profile = result.data.profile;
        setValues({
          admissionInfo: profile.admissionInfo?.trim() || "",
          educationLevels: profile.educationLevels ?? [],
          facilities: profile.facilities ?? [],
          exams: profile.centerExams ?? [],
        });
      }

      setIsLoading(false);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const clearFieldError = useCallback((field: keyof OrgProgramsFormErrors) => {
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

  const setAdmissionInfo = useCallback(
    (admissionInfo: string) => {
      setValues((current) => ({ ...current, admissionInfo }));
      clearFieldError("admissionInfo");
    },
    [clearFieldError],
  );

  const setEducationLevels = useCallback(
    (educationLevels: CatalogOption[]) => {
      setValues((current) => ({ ...current, educationLevels }));
      clearFieldError("educationLevels");
    },
    [clearFieldError],
  );

  const setFacilities = useCallback(
    (facilities: CatalogOption[]) => {
      setValues((current) => ({ ...current, facilities }));
      clearFieldError("facilities");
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

      const nextErrors = validate(values, roles);
      setErrors(nextErrors);
      if (Object.values(nextErrors).some(Boolean)) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      if (!roles.isSchool && !roles.isCenter) {
        setStatus("error");
        setFormError("This account is missing a school or test-center role.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const payload = {
        ...(roles.isSchool
          ? {
              admissionInfo: values.admissionInfo.trim(),
              educationLevelIds: values.educationLevels.map((row) => row.id),
              facilityIds: values.facilities.map((row) => row.id),
            }
          : {}),
        ...(roles.isCenter
          ? { examIds: values.exams.map((row) => row.id) }
          : {}),
      };

      const result = await saveOrgPrograms(payload);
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
            : ROUTES.onboardingOrgVerification) as Route,
        );
        return;
      }

      router.replace(ROUTES.onboardingOrgVerification);
    },
    [roles, router, values],
  );

  return {
    values,
    errors,
    roles,
    status,
    formError,
    isLoading,
    isSubmitting: status === "pending",
    setAdmissionInfo,
    setEducationLevels,
    setFacilities,
    setExams,
    handleSubmit,
  };
}
