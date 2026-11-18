"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { buttonStyles } from "../ui";

export interface DirectorySearchHeaderProps {
  /** Visible directory heading. */
  title: string;
  /** Destination for the circular back link. */
  backHref: string;
  /** Route that receives the search query. */
  action: string;
  /** Accessible search landmark and input label. */
  searchLabel: string;
  placeholder: string;
  /** Current search term from the URL. */
  query?: string;
  /** Existing filters to carry into the next search request. */
  hiddenFields?: Readonly<Record<string, string>>;
}

/**
 * Directory heading + search field.
 *
 * Submits via client-side navigation (`router.push`) so the page does not fully
 * reload; `?q=` and hidden filters stay shareable in the URL.
 */
export function DirectorySearchHeader({
  title,
  backHref,
  action,
  searchLabel,
  placeholder,
  query,
  hiddenFields,
}: DirectorySearchHeaderProps): ReactNode {
  const router = useRouter();
  const [value, setValue] = useState(query ?? "");
  const [committedQuery, setCommittedQuery] = useState(query);

  // Keep the input in sync when the URL `q` changes (chips, back, clear).
  if (query !== committedQuery) {
    setCommittedQuery(query);
    setValue(query ?? "");
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();
    const trimmed = value.trim();
    if (trimmed) params.set("q", trimmed);

    for (const [name, fieldValue] of Object.entries(hiddenFields ?? {})) {
      if (fieldValue) params.set(name, fieldValue);
    }

    // New search always starts at page 1.
    params.delete("page");

    const qs = params.toString();
    router.push(qs ? `${action}?${qs}` : action);
  };

  return (
    <section className="bg-page">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          aria-label="Back to home"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-card transition-colors hover:text-brand-600"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>

        <h1 className="font-display text-[1.75rem] font-bold text-ink">
          {title}
        </h1>
      </div>

      <form
        role="search"
        aria-label={searchLabel}
        onSubmit={onSubmit}
        className="mt-6 flex h-[59px] w-full items-center overflow-hidden rounded-[16px] border border-[#DDE8E7] bg-white"
      >
        <label className="min-w-0 flex-1">
          <span className="sr-only">{searchLabel}</span>

          <input
            name="q"
            type="search"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="h-full w-full border-0 bg-transparent px-5 text-[16px] text-[#17343B] outline-none placeholder:text-[#17343B]"
          />
        </label>

        <button
          type="submit"
          className={buttonStyles() + " !px !py-3 !rounded-lg"}
        >
          Search
        </button>
      </form>
    </section>
  );
}
