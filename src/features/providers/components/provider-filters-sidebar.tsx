"use client";

import type { FormEvent, ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  applyOrgListFilters,
  clearOrgListFilters,
  hasOrgListFilters,
  type OrgListFilters,
} from "../lib/filters";
import {
  fetchOrgFilterOptions,
  type OrgFilterOption,
} from "../services/organizations.service";
import type { ProviderKind } from "../types";

interface ProviderFiltersSidebarProps {
  kind: ProviderKind;
  filters: OrgListFilters;
  /** Directory root used for "Clear all" links. */
  directoryHref: string;
}

function FilterOption({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}): ReactNode {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="size-4 accent-brand-500"
      />
      {label}
    </label>
  );
}

/**
 * URL-driven sidebar filters for `/schools` and `/test-centers`.
 * Schools: location + education level + facilities.
 * Test centers: location only (exam chips live in `ProviderExamFilter`).
 */
export function ProviderFiltersSidebar({
  kind,
  filters,
  directoryHref,
}: ProviderFiltersSidebarProps): ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hasFilters = hasOrgListFilters(filters);

  const [countryDraft, setCountryDraft] = useState(filters.country ?? "");
  const [cityDraft, setCityDraft] = useState(filters.city ?? "");
  const [educationLevels, setEducationLevels] = useState<OrgFilterOption[]>([]);
  const [facilities, setFacilities] = useState<OrgFilterOption[]>([]);

  useEffect(() => {
    setCountryDraft(filters.country ?? "");
    setCityDraft(filters.city ?? "");
  }, [filters.country, filters.city]);

  useEffect(() => {
    if (kind !== "school") return;
    let cancelled = false;
    void (async () => {
      const result = await fetchOrgFilterOptions();
      if (cancelled || !result.ok) return;
      setEducationLevels(result.data.educationLevels);
      setFacilities(result.data.facilities);
    })();
    return () => {
      cancelled = true;
    };
  }, [kind]);

  const pushFilters = (next: OrgListFilters) => {
    const params = applyOrgListFilters(new URLSearchParams(searchParams.toString()), next);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const clearHref = (() => {
    const params = clearOrgListFilters(new URLSearchParams(searchParams.toString()));
    params.delete("page");
    const qs = params.toString();
    return qs ? `${directoryHref}?${qs}` : directoryHref;
  })();

  const applyLocation = (event: FormEvent) => {
    event.preventDefault();
    pushFilters({
      ...filters,
      country: countryDraft.trim() || undefined,
      city: cityDraft.trim() || undefined,
    });
  };

  const toggleId = (key: "educationLevelId" | "facilityId", value: number) => {
    pushFilters({
      ...filters,
      [key]: filters[key] === value ? undefined : value,
    });
  };

  return (
    <aside className="rounded-card border border-border bg-surface p-5 shadow-card">
      <h2 className="text-lg font-bold text-ink">Filter by</h2>

      <form onSubmit={applyLocation} className="mt-6 border-t border-border pt-5">
        <fieldset>
          <legend className="text-sm text-gray-500">Location</legend>
          <div className="mt-3 grid gap-3">
            <input
              type="text"
              value={countryDraft}
              onChange={(event) => setCountryDraft(event.target.value)}
              placeholder="Country"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-body outline-none placeholder:text-gray-400 focus:border-brand-500"
            />
            <input
              type="text"
              value={cityDraft}
              onChange={(event) => setCityDraft(event.target.value)}
              placeholder="City"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-body outline-none placeholder:text-gray-400 focus:border-brand-500"
            />
            <button
              type="submit"
              className="h-9 rounded-full border border-brand-500 text-sm font-semibold text-brand-600 hover:bg-brand-50"
            >
              Apply location
            </button>
          </div>
        </fieldset>
      </form>

      {kind === "school" ? (
        <>
          {educationLevels.length > 0 ? (
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Education level</legend>
              <div className="mt-3 grid max-h-48 gap-3 overflow-y-auto text-sm text-body">
                {educationLevels.map((option) => (
                  <FilterOption
                    key={option.id}
                    label={option.name}
                    checked={filters.educationLevelId === option.id}
                    onToggle={() => toggleId("educationLevelId", option.id)}
                  />
                ))}
              </div>
            </fieldset>
          ) : null}

          {facilities.length > 0 ? (
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-sm text-gray-500">Facilities</legend>
              <div className="mt-3 grid max-h-48 gap-3 overflow-y-auto text-sm text-body">
                {facilities.map((option) => (
                  <FilterOption
                    key={option.id}
                    label={option.name}
                    checked={filters.facilityId === option.id}
                    onToggle={() => toggleId("facilityId", option.id)}
                  />
                ))}
              </div>
            </fieldset>
          ) : null}
        </>
      ) : null}

      {hasFilters ? (
        <Link
          href={clearHref}
          className="mt-8 block text-center text-sm font-bold text-brand-500 hover:text-brand-600"
        >
          Clear all filters
        </Link>
      ) : null}
    </aside>
  );
}
