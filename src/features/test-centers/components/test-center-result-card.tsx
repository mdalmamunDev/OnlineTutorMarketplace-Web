import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FiCheck } from "react-icons/fi";
import { ROUTES } from "@/config";
import type { TestCenter } from "../types";

interface TestCenterResultCardProps {
  center: TestCenter;
}

/** One wide directory row: crest, name, location, exams and view action. */
export function TestCenterResultCard({ center }: TestCenterResultCardProps): ReactNode {
  return (
    <li>
      <Link
        href={ROUTES.testCenterDetails(center.slug)}
        className="group flex flex-col items-stretch gap-5 rounded-feature border border-border bg-surface p-6 shadow-card transition-colors hover:border-brand-200 sm:flex-row sm:items-center sm:gap-6"
      >
        <Image
          src={center.crestImage}
          alt=""
          width={112}
          height={112}
          className="size-25 shrink-0 rounded-card object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg font-bold text-ink transition-colors group-hover:text-brand-600">
              {center.name}
            </h2>
            <span className="inline-flex h-7 items-center gap-1 rounded-full bg-brand-50 px-2.5 text-[0.8125rem] font-semibold text-brand-600">
              {center.verified ? <FiCheck aria-hidden="true" className="size-3.5" /> : null}
              Verified{center.affiliation ? ` · ${center.affiliation}` : ""}
            </span>
          </div>

          <p className="mt-2 text-[0.9375rem] text-muted">
            {center.city}, {center.country}
          </p>
          <p className="mt-2 text-sm leading-5 text-muted">
            <span className="font-semibold text-ink">Supported exams:</span> {center.supportedExams.join(", ")}
          </p>
        </div>

        <span className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-brand-500 px-6 text-[0.9375rem] font-bold text-white">
          View Details
        </span>
      </Link>
    </li>
  );
}
