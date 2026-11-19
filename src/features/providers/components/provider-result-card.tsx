import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { FiCheck } from "react-icons/fi";
import { ROUTES } from "@/config";
import type { ProviderKind, ProviderProfile } from "../types";

/** `/schools` and `/test-centers` share one directory row; only the CTA differs. */
const ACTION_LABEL: Record<ProviderKind, string> = {
  school: "View School",
  "test-center": "View Details",
};

function detailsRoute(provider: ProviderProfile): string {
  return provider.kind === "school"
    ? ROUTES.schoolDetails(provider.userId)
    : ROUTES.testCenterDetails(provider.userId);
}

interface ProviderResultCardProps {
  provider: ProviderProfile;
}

/** One wide directory row: crest, name, rating, location, offerings and action. */
export function ProviderResultCard({ provider }: ProviderResultCardProps): ReactNode {
  return (
    <li>
      <Link
        href={detailsRoute(provider)}
        className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 rounded-feature border border-border bg-surface p-6 shadow-card transition-colors hover:border-brand-200 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-6"
      >
        <Image
          src={provider.crestImage}
          alt=""
          width={112}
          height={112}
          className="size-20 shrink-0 rounded-card object-cover sm:size-25"
          unoptimized
        />

        {/* `min-w-0` lets this column shrink below its content width; without it
            a long provider name refuses to wrap and pushes the row wide. */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg font-bold text-ink transition-colors group-hover:text-brand-600">
              {provider.name}
            </h2>
            {provider.verified ? (
              <span className="inline-flex h-7 items-center gap-1 rounded-full bg-brand-50 px-2.5 text-[0.8125rem] font-semibold text-brand-600">
                <FiCheck aria-hidden="true" className="size-3.5" />
                Verified
              </span>
            ) : null}
          </div>

          <p className="mt-2 flex flex-wrap items-center gap-1 text-[0.9375rem] text-muted">
            <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
            <span>
              {provider.rating.toFixed(1)} ({provider.reviewCount})
            </span>
            <span className="mx-1" aria-hidden="true">
              &bull;
            </span>
            <span>{provider.badge}</span>
          </p>

          {(provider.city || provider.country) && (
            <p className="mt-2 text-[0.9375rem] text-muted">
              {[provider.city, provider.country].filter(Boolean).join(", ")}
            </p>
          )}

          {provider.offerings.items.length > 0 ? (
            <p className="mt-2 text-sm leading-5 text-muted">
              <span className="font-semibold text-ink">{provider.offerings.title}:</span>{" "}
              {provider.offerings.items.join(", ")}
            </p>
          ) : provider.description ? (
            <p className="mt-2 line-clamp-2 text-sm leading-5 text-muted">{provider.description}</p>
          ) : null}
        </div>

        <span className="col-span-2 inline-flex h-11 w-fit items-center justify-center rounded-full bg-brand-500 px-6 text-[0.9375rem] font-bold text-white sm:col-span-1">
          {ACTION_LABEL[provider.kind]}
        </span>
      </Link>
    </li>
  );
}
