import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { ROUTES } from "@/config";
import type { ProviderProfile } from "../types";

function locationLabel(school: ProviderProfile): string {
  return [school.city, school.country].filter(Boolean).join(", ");
}

function metaLine(school: ProviderProfile): string {
  if (school.offerings.items.length > 0) {
    return school.offerings.items.join(" · ");
  }
  if (school.facilities.length > 0) {
    return school.facilities.join(" · ");
  }
  return school.description.trim();
}

interface SchoolResultCardProps {
  school: ProviderProfile;
}

/** One `/schools` row matching `school-list-card.svg`. */
export function SchoolResultCard({ school }: SchoolResultCardProps): ReactNode {
  const location = locationLabel(school);
  const meta = metaLine(school);

  return (
    <li>
      <Link
        href={ROUTES.schoolDetails(school.userId)}
        className="group flex items-start gap-5 rounded-[16px] border border-border bg-surface p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] transition-colors hover:border-brand-200"
      >
        <Image
          src={school.crestImage}
          alt=""
          width={100}
          height={100}
          className="size-[100px] shrink-0 rounded-[16px] object-cover"
          unoptimized
        />

        {/* `min-w-0` lets this column shrink below its content width; without it
            a long school name refuses to wrap and pushes the row wide. */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="text-lg font-bold leading-tight text-ink transition-colors group-hover:text-brand-600">
              {school.name}
            </h2>
            <p className="flex items-center gap-1 text-sm text-muted">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              <span>
                {school.rating.toFixed(1)}
                {school.reviewCount > 0 ? ` (${school.reviewCount})` : ""}
              </span>
            </p>
          </div>

          {location ? (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
              <FaLocationDot aria-hidden="true" className="size-3.5 shrink-0" />
              <span>{location}</span>
            </p>
          ) : null}

          {school.badge ? (
            <span className="mt-3 inline-flex h-[27px] items-center rounded-[10px] bg-brand-500/12 px-3 text-sm font-semibold text-brand-500">
              {school.badge}
            </span>
          ) : null}

          {meta ? (
            <p className="mt-3 line-clamp-1 text-sm text-muted">{meta}</p>
          ) : null}

          <span className="mt-4 inline-flex h-[37px] items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white sm:hidden">
            View School
          </span>
        </div>

        <span className="hidden h-[37px] shrink-0 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white sm:inline-flex">
          View School
        </span>
      </Link>
    </li>
  );
}
