"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ROUTES } from "@/config";
import { Button, buttonStyles } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  AVAILABLE_DAY_OPTIONS,
  DEFAULT_SCHOOL_ORGANIZATION_PROFILE,
  type SchoolOrganizationProfileData,
} from "../data/school-organization-profile";
import { SchoolOrganizationProfileEdit } from "./school-organization-profile-edit";

const CARD_CLASS =
  "rounded-card border border-border bg-surface shadow-card divide-y divide-border";
const ROW_CLASS = "flex flex-col gap-1.5 px-5 py-4 sm:px-6 sm:py-5";
const LABEL_CLASS = "text-sm font-medium text-muted";
const VALUE_CLASS = "text-base text-ink break-words";

function Section({ title, children }: { title: string; children: ReactNode }): ReactNode {
  return (
    <section aria-label={title} className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{title}</h2>
      <dl className={CARD_CLASS}>{children}</dl>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }): ReactNode {
  return (
    <div className={ROW_CLASS}>
      <dt className={LABEL_CLASS}>{label}</dt>
      <dd className={VALUE_CLASS}>{children}</dd>
    </div>
  );
}

function Empty(): ReactNode {
  return <span className="text-muted italic">Not provided</span>;
}

function ChipList({ items }: { items: ReadonlyArray<string> }): ReactNode {
  if (!items.length) return <Empty />;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-brand-100 px-3.5 py-1 text-sm font-medium text-brand-500"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function SchoolOrganizationProfile(): ReactNode {
  /*
   * TODO: load the school profile from the API once it exists. Until then the
   * view seeds from the mock record and the edit form writes back to local
   * state, so a save shows up immediately but does not survive a reload.
   */
  const [profile, setProfile] = useState<SchoolOrganizationProfileData>(
    DEFAULT_SCHOOL_ORGANIZATION_PROFILE,
  );
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  if (editing) {
    return (
      <SchoolOrganizationProfileEdit
        key={`${profile.organizationName}-${profile.contactEmail}`}
        profile={profile}
        onCancel={() => setEditing(false)}
        onSave={(next) => {
          setProfile(next);
          setEditing(false);
          setSaved(true);
          window.setTimeout(() => setSaved(false), 4000);
        }}
      />
    );
  }

  return (
    <div aria-labelledby="school-organization-profile-title" role="region" className="space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1
          id="school-organization-profile-title"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
        >
          Organization Profile
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          {/* Placeholder until the public school detail route exists. */}
          <Link
            href={ROUTES.schools}
            className={buttonStyles({
              variant: "secondary",
              size: "md",
              className: "h-[2.6875rem] px-6 text-[0.9375rem]",
            })}
          >
            View Public Profile
          </Link>
          <Button
            variant="primary"
            size="md"
            className="h-[2.6875rem] px-8"
            onClick={() => setEditing(true)}
          >
            Edit Profile
          </Button>
        </div>
      </header>

      <p role="status" aria-live="polite" className={cn(!saved && "sr-only")}>
        {saved && (
          <span className="inline-flex items-center rounded-card bg-brand-100 px-4 py-2 text-sm font-medium text-brand-500">
            Profile saved successfully.
          </span>
        )}
      </p>

      <Section title="Overview">
        <Field label="Organization Name">{profile.organizationName || <Empty />}</Field>
        <Field label="Organization Type">{profile.organizationType || <Empty />}</Field>
        <Field label="About">
          {profile.about ? (
            <span className="whitespace-pre-line leading-relaxed">{profile.about}</span>
          ) : (
            <Empty />
          )}
        </Field>
      </Section>

      <Section title="Academics">
        <Field label="Exams">
          <ChipList items={profile.exams} />
        </Field>
        <Field label="Programs">
          <ChipList items={profile.programs} />
        </Field>
        <Field label="Available Days">
          <ul className="flex flex-wrap gap-2">
            {AVAILABLE_DAY_OPTIONS.map((option) => {
              const isActive = profile.availableDays.includes(option.label);
              return (
                <li
                  key={option.label}
                  title={option.label}
                  aria-label={`${option.label}: ${isActive ? "available" : "unavailable"}`}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl text-base font-medium",
                    isActive
                      ? "bg-brand-100 text-brand-500"
                      : "bg-gray-100 text-gray-400 line-through",
                  )}
                >
                  {option.shortLabel}
                </li>
              );
            })}
          </ul>
        </Field>
      </Section>

      <Section title="Contact">
        <Field label="Address">{profile.address || <Empty />}</Field>
        <Field label="Website">
          {profile.contactWeb ? (
            <a
              href={profile.contactWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-500 underline-offset-2 hover:underline focus-visible:underline"
            >
              {profile.contactWeb}
            </a>
          ) : (
            <Empty />
          )}
        </Field>
        <Field label="Email">
          {profile.contactEmail ? (
            <a
              href={`mailto:${profile.contactEmail}`}
              className="text-brand-500 underline-offset-2 hover:underline focus-visible:underline"
            >
              {profile.contactEmail}
            </a>
          ) : (
            <Empty />
          )}
        </Field>
        <Field label="Phone">
          {profile.contactPhone ? (
            <a
              href={`tel:${profile.contactPhone.replace(/[^\d+]/g, "")}`}
              className="text-brand-500 underline-offset-2 hover:underline focus-visible:underline"
            >
              {profile.contactPhone}
            </a>
          ) : (
            <Empty />
          )}
        </Field>
      </Section>

      <Section title="Facilities">
        <Field label="Available Facilities">
          <ChipList items={profile.facilities} />
        </Field>
      </Section>
    </div>
  );
}