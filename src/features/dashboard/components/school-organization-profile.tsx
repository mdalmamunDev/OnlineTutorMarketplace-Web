import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config";
import { buttonStyles } from "@/components/ui";
import { SCHOOL_ORGANIZATION_PROFILE_FIELDS } from "../data/school-organization-profile";

/**
 * Organization profile screen, implemented from
 * `docs/design/school-dashboard/organization-profile.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; this renders the heading row plus one card per profile field.
 */
export function SchoolOrganizationProfile(): ReactNode {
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
        {SCHOOL_ORGANIZATION_PROFILE_FIELDS.map((field) => (
          <li
            key={field.id}
            className="flex min-h-[4.6875rem] flex-col justify-center gap-3 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-6"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">{field.label}</p>
              <p className="mt-1.5 text-base text-ink">{field.value}</p>
            </div>

            {/*
              The edit form is not built yet, so this control has no handler -
              it exists to match the design and to host that flow later.
            */}
            <button
              type="button"
              className="inline-flex h-8 shrink-0 items-center justify-center self-start rounded-full border border-border bg-surface px-4 text-xs font-medium text-body transition-colors hover:border-brand-300 hover:text-brand-600 sm:self-center"
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
