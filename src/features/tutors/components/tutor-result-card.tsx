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
    <ul className="mt-2 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <li
          key={chip}
          className="flex h-6 items-center rounded-full border border-border bg-white px-2.5 text-[11px] text-gray-600"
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
 * Matches the SVG layout 1:1: 960px card, 152px tall, 16px radius,
 * circular 72px avatar at x=24/y=24, content starting at x=116.
 */
export function TutorResultCard({ tutor }: TutorResultCardProps): ReactNode {
  return (
    <li>
      <Link
        href={ROUTES.tutorDetails(tutor.slug)}
        className="group flex min-h-[152px] flex-col items-stretch gap-5 rounded-[16px] border border-border bg-white p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] transition-colors hover:border-brand-200 sm:flex-row sm:items-center"
      >
        {/* Circular 72px avatar to match SVG r=36 */}
        <Image
          src={tutor.avatar}
          alt=""
          width={72}
          height={72}
          className="size-[72px] shrink-0 rounded-full object-cover"
        />

        {/* `min-w-0` lets this column shrink below its content width; without it
            the flex row refuses to wrap and the sibling price block crushes
            every word onto its own line. */}
        <div className="min-w-0 flex-1">
          {/* Name + rating on same line */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-lg font-semibold leading-tight transition-colors group-hover:text-brand-600">
              {tutor.name}
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-gray-600">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              {tutor.rating.toFixed(1)} ({tutor.reviewCount})
            </p>
          </div>

          <p className="mt-1 text-sm leading-snug text-brand-600">
            {tutor.subjects}
          </p>

          {/* <ResultChips tutor={tutor} /> */}

          {/* Description text in muted #668087 */}
          <p className="mt-2 text-[13px] leading-[1.35] text-gray-600">
            10+ years experience helping students raise their SAT Math scores by an average of 150 points.
          </p>
        </div>

        {/* Right column: rating badge on top, price + CTA below */}
        <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
          <p className="whitespace-nowrap text-sm text-gray-600">
            <span className="text-xl font-bold">
              {formatHourlyRate(tutor.fromPricePerHour, "long")}
            </span>
          </p>

          <div className="border border-border rounded-lg px-2">
            Online
          </div>

          {/* Solid orange #E03A00 button, 37px tall, fully rounded, #FAFAFA text */}
          <span className="flex h-[37px] shrink-0 items-center rounded-full bg-[#E03A00] px-5 text-sm font-bold text-[#FAFAFA]">
            View profile
          </span>
        </div>
      </Link>
    </li>
  );
}