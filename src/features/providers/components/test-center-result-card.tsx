import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaCheck, FaStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { ROUTES } from "@/config";
import type { ProviderProfile } from "../types";

function locationLabel(center: ProviderProfile): string {
  return [center.city, center.country].filter(Boolean).join(", ");
}

interface TestCenterResultCardProps {
  center: ProviderProfile;
}

/** One `/test-centers` row matching `center-list-card.svg`. */
export function TestCenterResultCard({ center }: TestCenterResultCardProps): ReactNode {
  const location = locationLabel(center);

  return (
    <li>
      <Link
        href={ROUTES.testCenterDetails(center.userId)}
        className="group flex items-start gap-5 rounded-[16px] border border-border bg-surface p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] transition-colors hover:border-brand-200"
      >
        <Image
          src={center.crestImage}
          alt=""
          width={100}
          height={100}
          className="size-[100px] shrink-0 rounded-[16px] object-cover"
          unoptimized
        />

        {/* `min-w-0` lets this column shrink below its content width; without it
            a long center name refuses to wrap and pushes the row wide. */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2 className="text-lg font-bold leading-tight text-ink transition-colors group-hover:text-brand-600">
              {center.name}
            </h2>
            {center.verified ? (
              <span className="inline-flex h-[25px] items-center gap-1 rounded-[10px] bg-brand-500/12 px-2.5 text-sm font-semibold text-brand-500">
                <FaCheck aria-hidden="true" className="size-3" />
                Verified
              </span>
            ) : null}
          </div>

          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              <span>
                {center.rating.toFixed(1)}
                {center.reviewCount > 0 ? ` (${center.reviewCount})` : ""}
              </span>
            </span>
            {location ? (
              <>
                <span aria-hidden="true">&bull;</span>
                <span className="inline-flex items-center gap-1.5">
                  <FaLocationDot aria-hidden="true" className="size-3.5 shrink-0" />
                  <span>{location}</span>
                </span>
              </>
            ) : null}
          </p>

          {center.offerings.items.length > 0 ? (
            <p className="mt-3 line-clamp-1 text-sm text-muted">
              <span className="font-medium">Supported exams:</span>{" "}
              {center.offerings.items.join(", ")}
            </p>
          ) : center.description.trim() ? (
            <p className="mt-3 line-clamp-1 text-sm text-muted">{center.description.trim()}</p>
          ) : null}

          <span className="mt-4 inline-flex h-[37px] items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white sm:hidden">
            View Details
          </span>
        </div>

        <span className="hidden h-[37px] shrink-0 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-semibold text-white sm:inline-flex">
          View Details
        </span>
      </Link>
    </li>
  );
}
