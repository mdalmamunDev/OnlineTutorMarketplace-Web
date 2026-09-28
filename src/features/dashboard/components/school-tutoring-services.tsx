"use client";

import { type ReactNode } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui";

export function SchoolTutoringServices(): ReactNode {


  return (
    <section aria-labelledby="school-programs-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 id="school-programs-title" className="font-display text-5xl font-bold tracking-tight text-ink">
          Tutoring Services
        </h1>

        <Button className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]">
          <FiPlus className="size-4" aria-hidden="true" />
          Create Service
        </Button>
      </div>

      <ul className="mt-8 space-y-5">
        {[1, 2, 3].map((data) => (
          <DataRow key={data} />
        ))}
      </ul>
    </section>
  );
}

function DataRow(): ReactNode {
  return (
    <li className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
      <div className="min-w-0">
        <div className="flex gap-4">
          <h2 className="truncate text-base font-semibold text-ink">SAT & IELTS Group Prep</h2>
          <div>
            <span className="bg-green-100 rounded-xl text-green px-2 py-1 border border-green-200">
              Active
            </span>
          </div>
        </div>
        <p className="mt-1.5 text-sm text-muted">
          23 students enrolled
        </p>
      </div>
      <Button variant="secondary" size="sm">
        Manage
      </Button>
    </li>
  );
}
