"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  IntroVideoUpload,
  ProfileImageUpload,
  Spinner,
  TextInput,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { useOrgDetailsForm } from "../hooks/use-org-details-form";
import { OrgOnboardingFrame } from "./org-onboarding-frame";

const FIELD_IDS = {
  logo: "org-details-logo",
  name: "org-details-name",
  description: "org-details-description",
  videoFile: "org-details-video-file",
  country: "org-details-country",
  city: "org-details-city",
  address: "org-details-address",
  phone: "org-details-phone",
  email: "org-details-email",
  website: "org-details-website",
} as const;

const INPUT_CLASS = "h-[2.9375rem] rounded-tile";

/**
 * Organization onboarding details form:
 * shared profile image + intro video uploads, then contact fields.
 */
export function OrgDetailsForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    uploadingKind,
    videoFileName,
    setField,
    handleLogoChange,
    handleVideoChange,
    handleSubmit,
  } = useOrgDetailsForm();

  const busy = isLoading || isSubmitting || uploadingKind !== null;

  return (
    <form noValidate onSubmit={handleSubmit}>
      <OrgOnboardingFrame
        activeStep={3}
        title="Organization Details"
        footer={
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving organization details" />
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
              <Spinner className="size-4" label="Loading saved details" />
              Loading your saved details…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          <ProfileImageUpload
            id={FIELD_IDS.logo}
            value={values.logo}
            error={errors.logoFile ?? errors.logo}
            disabled={busy}
            uploading={uploadingKind === "image"}
            onFileChange={(file) => {
              void handleLogoChange(file);
            }}
          />

          <FormField
            id={FIELD_IDS.name}
            label="Organization Name"
            error={errors.name}
          >
            <TextInput
              id={FIELD_IDS.name}
              name="name"
              type="text"
              autoComplete="organization"
              placeholder="Organization Name"
              value={values.name}
              disabled={busy}
              invalid={Boolean(errors.name)}
              describedById={describedBy(FIELD_IDS.name, Boolean(errors.name), false)}
              onChange={(event) => setField("name", event.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>

          <FormField
            id={FIELD_IDS.description}
            label="Description"
            error={errors.description}
          >
            <textarea
              id={FIELD_IDS.description}
              name="description"
              rows={5}
              placeholder="Short description of your organization"
              value={values.description}
              disabled={busy}
              aria-invalid={Boolean(errors.description) || undefined}
              aria-describedby={describedBy(
                FIELD_IDS.description,
                Boolean(errors.description),
                false,
              )}
              onChange={(event) => setField("description", event.target.value)}
              className={cn(
                "w-full rounded-tile border bg-surface px-4 py-3 text-base text-ink transition-colors",
                "placeholder:text-muted/70 focus:border-brand-500 disabled:cursor-not-allowed disabled:bg-surface-muted",
                errors.description ? "border-danger" : "border-border-strong",
              )}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id={FIELD_IDS.country}
              label="Country"
              error={errors.country}
            >
              <TextInput
                id={FIELD_IDS.country}
                name="country"
                type="text"
                autoComplete="country-name"
                placeholder="Country"
                value={values.country}
                disabled={busy}
                invalid={Boolean(errors.country)}
                describedById={describedBy(
                  FIELD_IDS.country,
                  Boolean(errors.country),
                  false,
                )}
                onChange={(event) => setField("country", event.target.value)}
                className={INPUT_CLASS}
              />
            </FormField>
            <FormField id={FIELD_IDS.city} label="City" error={errors.city}>
              <TextInput
                id={FIELD_IDS.city}
                name="city"
                type="text"
                autoComplete="address-level2"
                placeholder="City"
                value={values.city}
                disabled={busy}
                invalid={Boolean(errors.city)}
                describedById={describedBy(
                  FIELD_IDS.city,
                  Boolean(errors.city),
                  false,
                )}
                onChange={(event) => setField("city", event.target.value)}
                className={INPUT_CLASS}
              />
            </FormField>
          </div>

          <FormField
            id={FIELD_IDS.address}
            label="Address"
            error={errors.address}
          >
            <TextInput
              id={FIELD_IDS.address}
              name="address"
              type="text"
              autoComplete="street-address"
              placeholder="Street address"
              value={values.address}
              disabled={busy}
              invalid={Boolean(errors.address)}
              describedById={describedBy(
                FIELD_IDS.address,
                Boolean(errors.address),
                false,
              )}
              onChange={(event) => setField("address", event.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id={FIELD_IDS.phone}
              label="Contact Phone"
              error={errors.phone}
            >
              <TextInput
                id={FIELD_IDS.phone}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 234 567 890"
                value={values.phone}
                disabled={busy}
                invalid={Boolean(errors.phone)}
                describedById={describedBy(
                  FIELD_IDS.phone,
                  Boolean(errors.phone),
                  false,
                )}
                onChange={(event) => setField("phone", event.target.value)}
                className={INPUT_CLASS}
              />
            </FormField>
            <FormField
              id={FIELD_IDS.email}
              label="Contact Email"
              hint="From your account — not editable here"
            >
              <TextInput
                id={FIELD_IDS.email}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                readOnly
                describedById={describedBy(FIELD_IDS.email, false, true)}
                className={cn(INPUT_CLASS, "cursor-default bg-surface-muted")}
              />
            </FormField>
          </div>

          <FormField
            id={FIELD_IDS.website}
            label="Website"
            error={errors.website}
          >
            <TextInput
              id={FIELD_IDS.website}
              name="website"
              type="url"
              autoComplete="url"
              placeholder="https://www.organization.com"
              value={values.website}
              disabled={busy}
              invalid={Boolean(errors.website)}
              describedById={describedBy(
                FIELD_IDS.website,
                Boolean(errors.website),
                false,
              )}
              onChange={(event) => setField("website", event.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>


          <IntroVideoUpload
            id={FIELD_IDS.videoFile}
            value={values.introVideo}
            error={errors.videoFile ?? errors.introVideo}
            fileName={videoFileName}
            disabled={busy}
            uploading={uploadingKind === "video"}
            onFileChange={(file) => {
              void handleVideoChange(file);
            }}
          />
        </div>
      </OrgOnboardingFrame>
    </form>
  );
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
