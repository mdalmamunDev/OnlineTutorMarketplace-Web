import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export interface DirectorySearchHeaderProps {
  /** Visible directory heading. */
  title: string;
  /** Destination for the circular back link. */
  backHref: string;
  /** Route that receives the native GET search. */
  action: string;
  /** Accessible search landmark and input label. */
  searchLabel: string;
  placeholder: string;
  /** Current search term, retained after submitting the form. */
  query?: string;
  /** Existing filters to carry into the next search request. */
  hiddenFields?: Readonly<Record<string, string>>;
}

export function DirectorySearchHeader({
  title,
  backHref,
  action,
  searchLabel,
  placeholder,
  query,
  hiddenFields,
}: DirectorySearchHeaderProps): ReactNode {
  return (
    <section className="bg-page">
      {/* Page heading */}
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

      {/* Search bar */}
      <form
        role="search"
        aria-label={searchLabel}
        action={action}
        method="get"
        className="mt-6 flex h-[59px] w-full items-center overflow-hidden rounded-[16px] border border-[#DDE8E7] bg-white"
      >
        <label className="min-w-0 flex-1">
          <span className="sr-only">{searchLabel}</span>

          <input
            name="q"
            type="search"
            defaultValue={query ?? ""}
            placeholder={placeholder}
            className="h-full w-full border-0 bg-transparent px-5 text-[16px] text-[#17343B] outline-none placeholder:text-[#17343B]"
          />
        </label>

        {Object.entries(hiddenFields ?? {}).map(([name, value]) => (
          <input
            key={name}
            type="hidden"
            name={name}
            value={value}
          />
        ))}

        <button
          type="submit"
          className="mr-2 flex h-[43px] w-[87px] shrink-0 items-center justify-center rounded-[10px] bg-brand-500 text-[16px] font-medium text-[#FAFAFA] transition-opacity hover:opacity-90"
        >
          Search
        </button>
      </form>
    </section>
  );
}