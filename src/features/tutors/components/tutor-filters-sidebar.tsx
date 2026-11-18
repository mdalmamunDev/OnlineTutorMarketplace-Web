"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ROUTES } from "@/config";
import {
  applyTutorListFilters,
  clearTutorListFilters,
  hasTutorListFilters,
  priceFilterIdFromFilters,
  TUTOR_EXPERIENCE_OPTIONS,
  TUTOR_MODE_OPTIONS,
  TUTOR_PRICE_OPTIONS,
  TUTOR_RATING_OPTIONS,
  type TutorListFilters,
  type TutorPriceFilterId,
} from "../lib/filters";

interface TutorFiltersSidebarProps {
  filters: TutorListFilters;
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
 * URL-driven sidebar filters for `/tutors`.
 * Single-select per group; updates query params without a full page reload.
 */
export function TutorFiltersSidebar({ filters }: TutorFiltersSidebarProps): ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activePriceId = priceFilterIdFromFilters(filters);
  const hasFilters = hasTutorListFilters(filters);

  const pushFilters = (next: TutorListFilters) => {
    const params = applyTutorListFilters(new URLSearchParams(searchParams.toString()), next);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const clearHref = (() => {
    const params = clearTutorListFilters(new URLSearchParams(searchParams.toString()));
    params.delete("page");
    const qs = params.toString();
    return qs ? `${ROUTES.tutors}?${qs}` : ROUTES.tutors;
  })();

  const togglePrice = (id: TutorPriceFilterId) => {
    if (activePriceId === id) {
      pushFilters({ ...filters, minPrice: undefined, maxPrice: undefined });
      return;
    }
    const option = TUTOR_PRICE_OPTIONS.find((entry) => entry.id === id);
    if (!option) return;
    pushFilters({
      ...filters,
      minPrice: option.minPrice,
      maxPrice: option.maxPrice,
    });
  };

  const toggleMode = (value: TutorListFilters["mode"]) => {
    pushFilters({
      ...filters,
      mode: filters.mode === value ? undefined : value,
    });
  };

  const toggleExperience = (value: TutorListFilters["experience"]) => {
    pushFilters({
      ...filters,
      experience: filters.experience === value ? undefined : value,
    });
  };

  const toggleRating = (value: number) => {
    pushFilters({
      ...filters,
      minRating: filters.minRating === value ? undefined : value,
    });
  };

  return (
    <aside className="rounded-card border border-border bg-surface p-5 shadow-card">
      <h2 className="text-lg font-bold text-ink">Filter by</h2>

      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-sm text-gray-500">Price/Hour</legend>
        <div className="grid gap-3 text-sm text-body">
          {TUTOR_PRICE_OPTIONS.map((option) => (
            <FilterOption
              key={option.id}
              label={option.label}
              checked={activePriceId === option.id}
              onToggle={() => togglePrice(option.id)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-sm text-gray-500">Mode</legend>
        <div className="grid gap-3 text-sm text-body">
          {TUTOR_MODE_OPTIONS.map((option) => (
            <FilterOption
              key={option.value}
              label={option.label}
              checked={filters.mode === option.value}
              onToggle={() => toggleMode(option.value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-sm text-gray-500">Experience</legend>
        <div className="grid gap-3 text-sm text-body">
          {TUTOR_EXPERIENCE_OPTIONS.map((option) => (
            <FilterOption
              key={option.value}
              label={option.label}
              checked={filters.experience === option.value}
              onToggle={() => toggleExperience(option.value)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-sm text-gray-500">Rating</legend>
        <div className="grid gap-3 text-sm text-body">
          {TUTOR_RATING_OPTIONS.map((option) => (
            <FilterOption
              key={option.value}
              label={option.label}
              checked={filters.minRating === option.value}
              onToggle={() => toggleRating(option.value)}
            />
          ))}
        </div>
      </fieldset>

      {/* Country — not supported by GET /tutors yet (no tutor country field).
      <fieldset className="mt-6 border-t border-border pt-5">
        <legend className="text-sm text-gray-500">Country</legend>

        <div className="relative mt-3">
          <input
            type="text"
            placeholder="Search country"
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-body outline-none placeholder:text-gray-400 focus:border-brand-500"
          />
        </div>

        <div className="mt-3 grid max-h-48 gap-3 overflow-y-auto text-sm text-body">
          {[
            "United States",
            "United Kingdom",
            "Canada",
            "Australia",
            "Germany",
            "France",
            "Bangladesh",
            "India",
            "Pakistan",
            "United Arab Emirates",
          ].map((country) => (
            <label key={country} className="flex cursor-pointer items-center gap-3">
              <input type="checkbox" value={country} className="size-4 accent-brand-500" />
              <span>{country}</span>
            </label>
          ))}
        </div>
      </fieldset>
      */}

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
