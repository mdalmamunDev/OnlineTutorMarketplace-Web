"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  Spinner,
  SurfaceCard,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { useOrgProgramsForm } from "../hooks/use-org-programs-form";
import { OrgOnboardingFrame } from "./org-onboarding-frame";
import { SearchableMultiSelect } from "./searchable-multi-select";

const FIELD_IDS = {
  admissionInfo: "org-programs-admission-info",
} as const;

/**
 * Organization onboarding step 4 — role-aware programs / exams form.
 * School and center content each sit in their own form card.
 */
export function OrgProgramsForm(): ReactNode {
  const {
    values,
    errors,
    roles,
    formError,
    isLoading,
    isSubmitting,
    setAdmissionInfo,
    setEducationLevels,
    setFacilities,
    setExams,
    handleSubmit,
  } = useOrgProgramsForm();

  const busy = isLoading || isSubmitting;
  const { title, subtitle } = copyForRoles(roles.isSchool, roles.isCenter);

  return (
    <form noValidate onSubmit={handleSubmit}>
      <OrgOnboardingFrame
        activeStep={4}
        title={title}
        subtitle={subtitle}
        wrapInCard={false}
        footer={
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving programs" />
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
              <Spinner className="size-4" label="Loading saved programs" />
              Loading your saved programs…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          {!roles.isSchool && !roles.isCenter ? (
            <p className="text-sm text-danger" role="alert">
              Sign in with a school or test-center account to continue.
            </p>
          ) : null}

          {roles.isSchool ? (
            <FormBox title="School programs">
              <FormField
                id={FIELD_IDS.admissionInfo}
                label="Admission Info"
                error={errors.admissionInfo}
              >
                <textarea
                  id={FIELD_IDS.admissionInfo}
                  name="admissionInfo"
                  rows={5}
                  value={values.admissionInfo}
                  disabled={busy}
                  aria-invalid={Boolean(errors.admissionInfo) || undefined}
                  aria-describedby={describedBy(
                    FIELD_IDS.admissionInfo,
                    Boolean(errors.admissionInfo),
                    false,
                  )}
                  onChange={(event) => setAdmissionInfo(event.target.value)}
                  placeholder="How students apply, deadlines, requirements…"
                  className={cn(
                    "w-full rounded-tile border bg-surface px-4 py-3 text-base text-ink transition-colors",
                    "placeholder:text-muted/70 focus:border-brand-500 disabled:cursor-not-allowed disabled:bg-surface-muted",
                    errors.admissionInfo ? "border-danger" : "border-border-strong",
                  )}
                />
              </FormField>

              <SearchableMultiSelect
                kind="education_levels"
                label="Education levels"
                selected={values.educationLevels}
                onChange={setEducationLevels}
                placeholder="Select education levels"
                searchPlaceholder="Search education levels…"
                error={errors.educationLevels}
              />

              <SearchableMultiSelect
                kind="facilities"
                label="Facilities"
                selected={values.facilities}
                onChange={setFacilities}
                placeholder="Select facilities"
                searchPlaceholder="Search facilities…"
                error={errors.facilities}
              />
            </FormBox>
          ) : null}

          {roles.isCenter ? (
            <FormBox title="Test center exams">
              <SearchableMultiSelect
                kind="exams"
                label="Exams you offer"
                selected={values.exams}
                onChange={setExams}
                placeholder="Select exams"
                searchPlaceholder="Search exams…"
                error={errors.exams}
              />
            </FormBox>
          ) : null}
        </div>
      </OrgOnboardingFrame>
    </form>
  );
}

function FormBox({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode {
  return (
    <SurfaceCard className="flex flex-col gap-5 px-5 py-6 sm:px-8 sm:py-8">
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {children}
    </SurfaceCard>
  );
}

function copyForRoles(
  isSchool: boolean,
  isCenter: boolean,
): { title: string; subtitle: string } {
  if (isSchool && isCenter) {
    return {
      title: "Programs & Exams",
      subtitle:
        "Add school programs and facilities, plus the exams your test center offers.",
    };
  }
  if (isCenter) {
    return {
      title: "Exams",
      subtitle: "Select the exams your test center offers.",
    };
  }
  return {
    title: "Programs & Facilities",
    subtitle: "Add admission info, education levels, and facilities.",
  };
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
