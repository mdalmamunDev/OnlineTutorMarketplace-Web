import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { ROUTES } from "@/config";
import { formatHourlyRate } from "../lib/price";
import type { Tutor } from "../types";

interface TutorResultCardProps {
  tutor: Tutor;
}

/** Verification, delivery mode and experience, as pills under the subject line. */
function ResultChips({ tutor }: TutorResultCardProps): ReactNode {
  const chips = [
    ...(tutor.verified ? ["Verified Tutor"] : []),
    tutor.modes,
    tutor.experience,
  ];

  return (
    <ul className="mt-3 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <li
          key={chip}
          className="flex h-7 items-center rounded-full border border-border bg-surface-muted px-3 text-[0.8125rem] text-body"
        >
          {chip}
        </li>
      ))}
    </ul>
  );
}

/**
 * One row of tutor search results: portrait, name, rating, subjects, the
 * profile's headline chips, its entry price, and the call to action.
 *
 * The whole row is the link and the "View profile" pill is part of it rather
 * than a second control, following the result rows in `find-a-school.svg`.
 */
export function TutorResultCard({ tutor }: TutorResultCardProps): ReactNode {
  return (
    <li>
      <Link
        href={ROUTES.tutorDetails(tutor.slug)}
        className="group flex flex-col items-stretch gap-5 rounded-card border border-border bg-surface p-6 shadow-card transition-colors hover:border-brand-200 sm:flex-row sm:items-center"
      >
        <Image
          src={tutor.avatar}
          alt=""
          width={100}
          height={100}
          className="size-25 shrink-0 rounded-card object-cover"
        />

        {/* `min-w-0` lets this column shrink below its content width; without it
            the flex row refuses to wrap and the sibling price block crushes
            every word onto its own line. */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-[1.125rem] font-semibold text-ink transition-colors group-hover:text-brand-600">
              {tutor.name}
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              {tutor.rating.toFixed(1)} ({tutor.reviewCount})
            </p>
          </div>

          <p className="mt-1.5 text-[0.9375rem] text-muted">{tutor.subjects}</p>

          <ResultChips tutor={tutor} />

          <p className="mt-3 text-sm text-muted">Replies in {tutor.responseTime}</p>
        </div>

        <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
          <p className="whitespace-nowrap text-[0.9375rem] text-muted">
            From{" "}
            <span className="text-[1.125rem] font-bold text-ink">
              {formatHourlyRate(tutor.fromPricePerHour, "long")}
            </span>
          </p>

          <span className="flex h-10 shrink-0 items-center rounded-full bg-linear-to-r from-amber-500 to-brand-500 px-5 text-[0.9375rem] font-bold text-white">
            View profile
          </span>
        </div>
      </Link>
    </li>
  );
}
