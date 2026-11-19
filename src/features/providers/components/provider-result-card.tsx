import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { ROUTES } from "@/config";
import { buttonStyles } from "@/components/ui";
import type { ProviderProfile } from "../types";

function detailsRoute(provider: ProviderProfile): string {
  return provider.kind === "school"
    ? ROUTES.schoolDetails(provider.userId)
    : ROUTES.testCenterDetails(provider.userId);
}

function offeringsLine(provider: ProviderProfile): string {
  return provider.offerings.items
    .map((item) => item.trim())
    .filter(Boolean)
    .join(", ");
}

function locationLabel(provider: ProviderProfile): string {
  return [provider.city, provider.country].filter(Boolean).join(", ");
}

interface ProviderResultCardProps {
  provider: ProviderProfile;
}

/**
 * One row of school / test-center search results.
 * Layout mirrors `TutorResultCard` so directory lists feel consistent.
 */
export function ProviderResultCard({ provider }: ProviderResultCardProps): ReactNode {
  const offerings = offeringsLine(provider);
  const location = locationLabel(provider);
  const rating = Number.isFinite(provider.rating) ? provider.rating : 0;

  return (
    <li>
      <Link
        href={detailsRoute(provider)}
        className="group flex min-h-[152px] flex-col items-stretch gap-5 rounded-[16px] border border-border bg-white p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] transition-colors hover:border-brand-200 sm:flex-row sm:items-center"
      >
        <Image
          src={provider.crestImage}
          alt=""
          width={72}
          height={72}
          className="size-[72px] shrink-0 rounded-full object-cover"
          unoptimized
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-lg font-semibold leading-tight transition-colors group-hover:text-brand-600">
              {provider.name}
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-gray-600">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              {rating.toFixed(1)} ({provider.reviewCount})
            </p>
          </div>

          {offerings ? (
            <p className="mt-1 text-sm leading-snug text-brand-600">{offerings}</p>
          ) : null}

          {provider.description?.trim() ? (
            <p className="mt-2 line-clamp-2 text-[13px] leading-[1.35] text-gray-600">
              {provider.description.trim()}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
          <p className="max-w-[12rem] truncate whitespace-nowrap text-sm text-gray-600 sm:text-right">
            {location || "—"}
          </p>

          {provider.badge ? (
            <div className="rounded-lg border border-border px-2 text-sm text-gray-600">
              {provider.badge}
            </div>
          ) : null}

          <span className={buttonStyles({ size: "md" })}>View profile</span>
        </div>
      </Link>
    </li>
  );
}
