"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { Button, describedBy, FormField, TextInput } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  AVAILABLE_DAY_OPTIONS,
  EXAM_OPTIONS,
  FACILITY_OPTIONS,
  ORGANIZATION_TYPE_OPTIONS,
  PROGRAM_OPTIONS,
  organizationProfileDraftFrom,
  type SchoolOrganizationProfileData,
  type SchoolOrganizationProfileDraft,
} from "../data/school-organization-profile";

const PROFILE_FIELD_IDS = {
  organizationName: "organization-profile-name",
  about: "organization-profile-about",
  address: "organization-profile-address",
  contactEmail: "organization-profile-email",
  contactPhone: "organization-profile-phone",
  customFacility: "organization-profile-custom-facility",
} as const;

const EDIT_INPUT_CLASS = "h-[2.9375rem] rounded-tile";
const CARD_CLASS = "rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:px-6";
const CHIP_CLASS =
  "inline-flex min-h-10 items-center gap-1.5 rounded-[0.625rem] border px-4 text-[0.9375rem] transition-colors";
const CHIP_ON = "border-brand-200 bg-brand-50 font-semibold text-brand-600";
const CHIP_OFF =
  "border-border bg-surface font-medium text-muted hover:border-border-strong hover:text-ink";

interface EditProps {
  profile: SchoolOrganizationProfileData;
  onCancel: () => void;
  onSave: (profile: SchoolOrganizationProfileData) => void;
}

export function SchoolOrganizationProfileEdit({ profile, onCancel, onSave }: EditProps): ReactNode {
  const [draft, setDraft] = useState<SchoolOrganizationProfileDraft>(() =>
    organizationProfileDraftFrom(profile),
  );
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  function setField<Field extends keyof SchoolOrganizationProfileDraft>(
    field: Field,
    value: SchoolOrganizationProfileDraft[Field],
  ): void {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function toggleList(key: "exams" | "programs" | "facilities", value: string): void {
    setDraft((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  }

  function toggleDay(day: string): void {
    setDraft((current) => ({
      ...current,
      availableDays: current.availableDays.includes(day)
        ? current.availableDays.filter((item) => item !== day)
        : [...current.availableDays, day],
    }));
  }

  function addCustomFacility(): void {
    const custom = draft.customFacility.trim();
    if (!custom || draft.facilities.includes(custom)) return;
    setDraft((current) => ({
      ...current,
      facilities: [...current.facilities, custom],
      customFacility: "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const next: typeof errors = {};
    if (!draft.organizationName.trim()) next.name = "Organization name is required.";
    if (!draft.contactEmail.trim()) next.email = "Contact email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.contactEmail.trim()))
      next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const { customFacility: _custom, ...saved } = draft;
    void _custom;
    onSave({
      ...saved,
      organizationName: saved.organizationName.trim(),
      about: saved.about.trim(),
      address: saved.address.trim(),
      contactEmail: saved.contactEmail.trim(),
      contactPhone: saved.contactPhone.trim(),
    });
  }

  const customFacilities = draft.facilities.filter((f) => !FACILITY_OPTIONS.includes(f));
  return (
    <section aria-labelledby="org-profile-edit-title">
      <h1 id="org-profile-edit-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        Edit Organization Profile
      </h1>
      <p className="mt-2 text-base text-muted">Update how your organization appears.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className={CARD_CLASS}>
          <div className="grid gap-5">
            <FormField id={PROFILE_FIELD_IDS.organizationName} label="Organization Name" error={errors.name}>
              <TextInput
                id={PROFILE_FIELD_IDS.organizationName}
                name="organizationName"
                required
                autoComplete="organization"
                placeholder="e.g. ABC International School"
                value={draft.organizationName}
                invalid={Boolean(errors.name)}
                describedById={describedBy(PROFILE_FIELD_IDS.organizationName, Boolean(errors.name), false)}
                onChange={(e) => {
                  setField("organizationName", e.target.value);
                  setErrors((c) => ({ ...c, name: undefined }));
                }}
                className={EDIT_INPUT_CLASS}
              />
            </FormField>
            <FormField id={PROFILE_FIELD_IDS.about} label="About">
              <textarea
                id={PROFILE_FIELD_IDS.about}
                name="about"
                rows={3}
                placeholder="Share your story and curriculum."
                value={draft.about}
                onChange={(e) => setField("about", e.target.value)}
                className="min-h-[6.1875rem] w-full resize-y rounded-tile border border-border-strong bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-500"
              />
            </FormField>
            <fieldset>
              <legend className="text-sm font-medium text-body">Organization Type</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {ORGANIZATION_TYPE_OPTIONS.map((o) => (
                  <button key={o} type="button" aria-pressed={draft.organizationType === o}
                    onClick={() => setField("organizationType", o)}
                    className={cn(CHIP_CLASS, draft.organizationType === o ? CHIP_ON : CHIP_OFF)}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
        {/* <fieldset className={CARD_CLASS}>
          <legend className="text-sm text-muted">Exam</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {EXAM_OPTIONS.map((o) => (
              <button key={o} type="button" aria-pressed={draft.exams.includes(o)}
                onClick={() => toggleList("exams", o)}
                className={cn(CHIP_CLASS, draft.exams.includes(o) ? CHIP_ON : CHIP_OFF)}>
                {o}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className={CARD_CLASS}>
          <legend className="text-sm text-muted">Program</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PROGRAM_OPTIONS.map((o) => (
              <button key={o} type="button" aria-pressed={draft.programs.includes(o)}
                onClick={() => toggleList("programs", o)}
                className={cn(CHIP_CLASS, draft.programs.includes(o) ? CHIP_ON : CHIP_OFF)}>
                {o}
              </button>
            ))}
          </div>
        </fieldset> */}
        <fieldset className={CARD_CLASS}>
          <legend className="text-sm text-muted">Available Days</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {AVAILABLE_DAY_OPTIONS.map((o) => {
              const on = draft.availableDays.includes(o.label);
              return (
                <button key={o.label} type="button" aria-pressed={on} aria-label={o.label} title={o.label}
                  onClick={() => toggleDay(o.label)}
                  className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-lg transition-colors",
                    on ? "bg-brand-100 font-semibold text-brand-500" : "text-gray-400 hover:bg-surface-muted hover:text-ink")}>
                  {o.shortLabel}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className={CARD_CLASS}>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id={PROFILE_FIELD_IDS.address} label="Address">
              <TextInput
                id={PROFILE_FIELD_IDS.address}
                name="address"
                autoComplete="street-address"
                placeholder="Street, area, city, country"
                value={draft.address}
                onChange={(e) => setField("address", e.target.value)}
                className={EDIT_INPUT_CLASS}
              />
            </FormField>
            <FormField id={PROFILE_FIELD_IDS.contactEmail} label="Contact Email" error={errors.email}>
              <TextInput
                id={PROFILE_FIELD_IDS.contactEmail}
                name="contactEmail"
                type="email"
                required
                autoComplete="email"
                placeholder="admissions@school.edu"
                value={draft.contactEmail}
                invalid={Boolean(errors.email)}
                describedById={describedBy(PROFILE_FIELD_IDS.contactEmail, Boolean(errors.email), false)}
                onChange={(e) => {
                  setField("contactEmail", e.target.value);
                  setErrors((c) => ({ ...c, email: undefined }));
                }}
                className={EDIT_INPUT_CLASS}
              />
            </FormField>
            <FormField id={PROFILE_FIELD_IDS.contactPhone} label="Contact Phone" className="sm:col-span-2">
              <TextInput
                id={PROFILE_FIELD_IDS.contactPhone}
                name="contactPhone"
                type="tel"
                autoComplete="tel"
                placeholder="+234 801 234 5678"
                value={draft.contactPhone}
                onChange={(e) => setField("contactPhone", e.target.value)}
                className={EDIT_INPUT_CLASS}
              />
            </FormField>
          </div>
        </div>
        <div className={CARD_CLASS}>
          <fieldset>
            <legend className="text-sm text-muted">Facilities</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {FACILITY_OPTIONS.map((o) => (
                <button key={o} type="button" aria-pressed={draft.facilities.includes(o)}
                  onClick={() => toggleList("facilities", o)}
                  className={cn(CHIP_CLASS, draft.facilities.includes(o) ? CHIP_ON : CHIP_OFF)}>
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
          {customFacilities.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {customFacilities.map((f) => (
                <li key={f} className="inline-flex min-h-10 items-center gap-2 rounded-[0.625rem] border border-brand-200 bg-brand-50 px-4 text-[0.9375rem] font-semibold text-brand-600">
                  {f}
                  <button type="button" aria-label={`Remove ${f}`}
                    onClick={() => setField("facilities", draft.facilities.filter((x) => x !== f))}
                    className="flex size-6 items-center justify-center rounded-full hover:bg-brand-100">
                    <FiX className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <label htmlFor={PROFILE_FIELD_IDS.customFacility} className="sr-only">Add a custom facility</label>
              <TextInput
                id={PROFILE_FIELD_IDS.customFacility}
                name="customFacility"
                placeholder="Add a facility, e.g. Swimming pool"
                value={draft.customFacility}
                onChange={(e) => setField("customFacility", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomFacility();
                  }
                }}
                className={EDIT_INPUT_CLASS}
              />
            </div>
            <Button variant="secondary" size="md" onClick={addCustomFacility} className="shrink-0 px-6">
              <FiPlus className="size-4" aria-hidden="true" />
              Add
            </Button>
          </div>
        </div>
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button variant="secondary" size="md" onClick={onCancel} className="px-10">
            Cancel
          </Button>
          <Button type="submit" size="md" className="px-10">
            Save Changes
          </Button>
        </div>
      </form>
    </section>
  );
}


