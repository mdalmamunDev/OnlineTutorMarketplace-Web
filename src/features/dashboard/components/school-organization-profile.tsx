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

const ROW_CLASS =
  "flex flex-col justify-center gap-3 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-6";


/**
 * Organization profile screen, implemented from
 * `docs/design/school-dashboard/organization-profile.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; this renders the heading row plus one card per profile field.
 */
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

  if (editing) {
    return (
      <SchoolOrganizationProfileEdit
        key={`${profile.organizationName}-${profile.contactEmail}`}
        profile={profile}
        onCancel={() => setEditing(false)}
        onSave={(next) => {
          setProfile(next);
          setEditing(false);
        }}
      />
    );
  }

  const introFields = [
    { label: "Organization Name", value: profile.organizationName },
    { label: "About", value: profile.about },
    { label: "Organization Type", value: profile.organizationType },
  ];
  const contactFields = [
    { label: "Address", value: profile.address },
    {
      label: "Contact",
      value: [profile.contactEmail, profile.contactPhone].filter(Boolean).join(" · "),
    },
  ];
  return (
    <section aria-labelledby="school-organization-profile-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1
          id="school-organization-profile-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          Organization Profile
        </h1>

        {/*
          The public school page is not built yet, so this is a placeholder
          link - it matches the mockup and lands on the schools listing until
          the detail route exists.
        */}
        <Link href={ROUTES.schools} className={buttonStyles({ size: "md", className: "h-[2.6875rem] px-7 text-[0.9375rem]" })}>
          View Public Profile
        </Link>
      </div>

      <ul className="mt-8 space-y-5">
        {introFields.map(({ label, value }) => (
          <li key={label} className={ROW_CLASS}>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-1.5 text-base text-ink">{value}</p>
            </div>
          </li>
        ))}

        <li className={ROW_CLASS}>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Exam</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.exams.map((item) => (
                <span key={item} className={buttonStyles({ variant: "secondary", size: "sm" })}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </li>

        <li className={ROW_CLASS}>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Program</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.programs.map((item) => (
                <span key={item} className={buttonStyles({ variant: "secondary", size: "sm" })}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </li>

        <li className={ROW_CLASS}>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Available Days</p>
            <div className="mt-2 flex gap-2">
              {AVAILABLE_DAY_OPTIONS.map((option) => {
                const isActive = profile.availableDays.includes(option.label);

                return (
                  <span
                    key={option.label}
                    title={option.label}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl text-lg",
                      isActive ? "bg-brand-100 text-brand-500" : "text-gray-400",
                    )}
                  >
                    {option.shortLabel}
                  </span>
                );
              })}
            </div>
          </div>
        </li>

        {contactFields.map(({ label, value }) => (
          <li key={label} className={ROW_CLASS}>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-1.5 text-base text-ink">{value}</p>
            </div>
          </li>
        ))}

        <li className={ROW_CLASS}>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">Facilities</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.facilities.map((item) => (
                <span key={item} className={buttonStyles({ variant: "secondary", size: "sm" })}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </li>

        <li className="flex justify-end">
          <Button variant="secondary" size="md" className="px-10" onClick={() => setEditing(true)}>
            Edit
          </Button>
        </li>
      </ul>
    </section>
  );
}
