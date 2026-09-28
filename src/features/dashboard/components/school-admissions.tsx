"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  SCHOOL_ADMISSION_COUNTS,
  SCHOOL_ADMISSION_FILTERS,
  SCHOOL_ADMISSION_INQUIRIES,
  type SchoolAdmissionFilter,
  type SchoolAdmissionInquiry,
} from "../data/school-admissions";

/**
 * Admissions inbox, implemented from
 * `docs/design/school-dashboard/admissions.svg`.
 *
 * The counts on the tabs are the full inbox totals from the mockup; the list
 * shows the recent inquiries, so "New" and "All" render the same recent rows
 * while "Responded" explains where to find the older, answered threads.
 */
export function SchoolAdmissions(): ReactNode {
  const [activeFilter, setActiveFilter] = useState<SchoolAdmissionFilter>("new");
  const inquiries =
    activeFilter === "responded"
      ? []
      : SCHOOL_ADMISSION_INQUIRIES.filter((inquiry) =>
          activeFilter === "all" ? true : inquiry.status === activeFilter,
        );

  return (
    <section aria-labelledby="school-admissions-title">
      <h1 id="school-admissions-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        Admissions Inquiries
      </h1>

      <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Inquiry status">
        {SCHOOL_ADMISSION_FILTERS.map((filter) => {
          const active = filter.id === activeFilter;

          return (
            <button
              key={filter.id}
              id={`admission-filter-${filter.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="school-admissions-list"
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "h-10 shrink-0 rounded-tile border px-5 text-sm transition-colors",
                active
                  ? "border-brand-500 bg-brand-500 font-medium text-white"
                  : "border-border bg-surface text-muted hover:border-brand-300 hover:text-ink",
              )}
            >
              {filter.label} ({SCHOOL_ADMISSION_COUNTS[filter.id]})
            </button>
          );
        })}
      </div>

      <div
        id="school-admissions-list"
        className="mt-[1.375rem] space-y-3"
        role="tabpanel"
        aria-labelledby={`admission-filter-${activeFilter}`}
      >
        {inquiries.length > 0 ? (
          inquiries.map((inquiry) => <InquiryCard key={inquiry.id} inquiry={inquiry} />)
        ) : (
          <p className="rounded-card border border-border bg-surface px-6 py-8 text-center text-sm text-muted shadow-card">
            Responded inquiries live in your message history - new inquiries appear here as they arrive.
          </p>
        )}
      </div>
    </section>
  );
}

function InquiryCard({ inquiry }: { inquiry: SchoolAdmissionInquiry }): ReactNode {
  return (
    <article className="flex min-h-[5.4375rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6">
      <div className="flex min-w-0 items-center gap-6">
        <Image
          src={inquiry.avatar}
          alt={inquiry.avatarAlt}
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-ink">{inquiry.name}</h2>
          <p className="mt-1.5 text-xs text-muted">{inquiry.message}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:pl-0">
        <span className="text-xs text-muted">{inquiry.received}</span>
        {/*
          Replies go through the shared messages inbox for now; a dedicated
          reply flow is wired up when the messaging API exists.
        */}
        <Button size="sm" className="h-8 px-4 text-xs">
          Reply
        </Button>
      </div>
    </article>
  );
}
