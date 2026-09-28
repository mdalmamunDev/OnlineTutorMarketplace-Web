"use client";

import { type ReactNode } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui";
import Image from "next/image";

export function SchoolTeachers(): ReactNode {


  return (
    <section aria-labelledby="school-programs-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 id="school-programs-title" className="font-display text-5xl font-bold tracking-tight text-ink">
          Teachers
        </h1>

        <Button className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]">
          <FiPlus className="size-4" aria-hidden="true" />
          Invite Teacher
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
      <div className="flex gap-4">
        <Image
          src="/images/home/avatar-student.jpg"
          alt="Teacher"
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-ink">Dr. Michael Johnson — Mathematics, SAT</h2>

          <p className="mt-1.5 text-sm text-muted">
            Linked Tutor Account
          </p>
        </div>
      </div>
    </li>
  );
}
