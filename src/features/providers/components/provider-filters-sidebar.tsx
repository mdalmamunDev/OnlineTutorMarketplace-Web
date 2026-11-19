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
 * Draft inputs for country/city. Remount via `key` when URL filters change
 * instead of syncing with an effect.
 */
function LocationFilterForm({
  country,
  city,
  onApply,
}: {
  country: string;
  city: string;
  onApply: (next: { country: string; city: string }) => void;
}): ReactNode {
  const [countryDraft, setCountryDraft] = useState(country);
  const [cityDraft, setCityDraft] = useState(city);

  const applyLocation = (event: FormEvent) => {
    event.preventDefault();
    onApply({
      country: countryDraft.trim(),
      city: cityDraft.trim(),
    });
  };

  return (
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
  );
}

/**
 * URL-driven sidebar filters for `/schools` and `/test-centers`.
 * Schools: location + facilities (education-level chips live in the top row).
 * Test centers: location only (exam chips live in `DirectoryFacetFilter`).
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

  const [facilities, setFacilities] = useState<OrgFilterOption[]>([]);

  useEffect(() => {
    if (kind !== "school") return;
    let cancelled = false;
    void (async () => {
      const result = await fetchOrgFilterOptions();
      if (cancelled || !result.ok) return;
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

  const toggleFacility = (value: number) => {
    pushFilters({
      ...filters,
      facilityId: filters.facilityId === value ? undefined : value,
    });
  };

  const country = filters.country ?? "";
  const city = filters.city ?? "";

  return (
    <aside className="rounded-card border border-border bg-surface p-5 shadow-card">
      <h2 className="text-lg font-bold text-ink">Filter by</h2>

      <LocationFilterForm
        key={`${country}|${city}`}
        country={country}
        city={city}
        onApply={({ country: nextCountry, city: nextCity }) => {
          pushFilters({
            ...filters,
            country: nextCountry || undefined,
            city: nextCity || undefined,
          });
        }}
      />

      {kind === "school" && facilities.length > 0 ? (
        <fieldset className="mt-6 border-t border-border pt-5">
          <legend className="text-sm text-gray-500">Facilities</legend>
          <div className="mt-3 grid max-h-48 gap-3 overflow-y-auto text-sm text-body">
            {facilities.map((option) => (
              <FilterOption
                key={option.id}
                label={option.name}
                checked={filters.facilityId === option.id}
                onToggle={() => toggleFacility(option.id)}
              />
            ))}
          </div>
        </fieldset>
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
