"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  Spinner,
  TextInput,
} from "@/components/ui";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { ORG_TYPE_OPTIONS } from "../data/org-details-options";
import { useOrgDetailsForm } from "../hooks/use-org-details-form";
import { OrgOnboardingFrame } from "./org-onboarding-frame";

const FIELD_IDS = {
  logo: "org-details-logo",
  name: "org-details-name",
  organizationType: "org-details-type",
  description: "org-details-description",
  country: "org-details-country",
  city: "org-details-city",
  address: "org-details-address",
  phone: "org-details-phone",
  email: "org-details-email",
  website: "org-details-website",
} as const;

const INPUT_CLASS = "h-[2.9375rem] rounded-tile";

/**
 * Organisation onboarding details form from the mockup:
 * logo + name, type, description, country/city, address, phone/email, website.
 */
export function OrgDetailsForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    isUploadingLogo,
    setField,
    handleLogoChange,
    handleSubmit,
  } = useOrgDetailsForm();

  const busy = isLoading || isSubmitting || isUploadingLogo;
  const logoPath = values.logo.trim();
  const previewUrl = logoPath ? resolveUploadUrl(logoPath) : null;

  return (
    <form noValidate onSubmit={handleSubmit}>
      <OrgOnboardingFrame
        activeStep={3}
        title="Organization Details"
        footer={
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving organisation details" />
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

          <div className="flex items-start gap-4">
            <label
              className={cn(
                "relative flex size-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-brand-500/14 transition-opacity",
                "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
                busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
              )}
            >
              <span className="sr-only">Organisation logo</span>
              <input
                id={FIELD_IDS.logo}
                name="logoFile"
                type="file"
                accept="image/*"
                disabled={busy}
                aria-describedby={describedBy(
                  FIELD_IDS.logo,
                  Boolean(errors.logoFile ?? errors.logo),
                  true,
                )}
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  void handleLogoChange(file);
                }}
                className="sr-only"
              />
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- remote upload preview URL
                <img
                  src={previewUrl}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                <BuildingIcon className="size-9 text-brand-500" />
              )}
              {isUploadingLogo ? (
                <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                  <Spinner className="size-5" label="Uploading logo" />
                </span>
              ) : null}
            </label>

            <FormField
              id={FIELD_IDS.name}
              label="Organization Name"
              error={errors.name}
              className="min-w-0 flex-1"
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
          </div>
          {errors.logoFile || errors.logo ? (
            <p
              id={`${FIELD_IDS.logo}-error`}
              role="alert"
              className="-mt-3 text-sm text-danger"
            >
              {errors.logoFile ?? errors.logo}
            </p>
          ) : (
            <p
              id={`${FIELD_IDS.logo}-hint`}
              className="-mt-3 text-sm text-muted"
            >
              Tap the logo to upload
            </p>
          )}

          <FormField
            id={FIELD_IDS.organizationType}
            label="Organization Type"
            error={errors.organizationType}
          >
            <select
              id={FIELD_IDS.organizationType}
              name="organizationType"
              value={values.organizationType}
              disabled={busy}
              aria-invalid={Boolean(errors.organizationType) || undefined}
              aria-describedby={describedBy(
                FIELD_IDS.organizationType,
                Boolean(errors.organizationType),
                false,
              )}
              onChange={(event) =>
                setField("organizationType", event.target.value)
              }
              className={cn(
                "h-[2.9375rem] w-full rounded-tile border bg-surface px-4 text-base text-ink transition-colors",
                "focus:border-brand-500 disabled:cursor-not-allowed disabled:bg-surface-muted",
                values.organizationType ? "text-ink" : "text-muted/70",
                errors.organizationType ? "border-danger" : "border-border-strong",
              )}
            >
              <option value="">Select organization type</option>
              {ORG_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id={FIELD_IDS.description}
            label="Description"
            error={errors.description}
          >
            <TextInput
              id={FIELD_IDS.description}
              name="description"
              type="text"
              placeholder="Short description of your organisation"
              value={values.description}
              disabled={busy}
              invalid={Boolean(errors.description)}
              describedById={describedBy(
                FIELD_IDS.description,
                Boolean(errors.description),
                false,
              )}
              onChange={(event) => setField("description", event.target.value)}
              className={INPUT_CLASS}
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
              error={errors.email}
            >
              <TextInput
                id={FIELD_IDS.email}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="hello@organisation.com"
                value={values.email}
                disabled={busy}
                invalid={Boolean(errors.email)}
                describedById={describedBy(
                  FIELD_IDS.email,
                  Boolean(errors.email),
                  false,
                )}
                onChange={(event) => setField("email", event.target.value)}
                className={INPUT_CLASS}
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
              placeholder="https://www.organisation.com"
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

function BuildingIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M8 34V12.5L20 6l12 6.5V34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 34V22h12v12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 16h2.5M23.5 16H26M14 20.5h2.5M23.5 20.5H26"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
