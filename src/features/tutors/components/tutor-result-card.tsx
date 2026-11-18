import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import { ROUTES } from "@/config";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { buttonStyles } from "@/components/ui";
import { formatHourlyRate } from "../lib/price";
import type { TutorListItem } from "../types";

interface TutorResultCardProps {
  tutor: TutorListItem;
}

const MODE_LABELS: Record<string, string> = {
  online: "Online",
  "in-person": "In-person",
  both: "Online + In-person",
};

function subjectLine(tutor: TutorListItem): string {
  return tutor.subjects
    .map((subject) => subject.name?.trim())
    .filter((name): name is string => Boolean(name))
    .join(", ");
}

function ratingValue(tutor: TutorListItem): number {
  const value = Number(tutor.ratingAvg);
  return Number.isFinite(value) ? value : 0;
}

function priceValue(tutor: TutorListItem): number {
  const value = Number(tutor.fromPricePerHour);
  return Number.isFinite(value) ? value : 0;
}

function modeLabel(mode: string): string {
  return MODE_LABELS[mode] ?? mode;
}

function tutorSlug(tutor: TutorListItem): string {
  const slug = tutor.name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "tutor";
}

/**
 * One row of tutor search results from Backend `GET /tutors`.
 */
export function TutorResultCard({ tutor }: TutorResultCardProps): ReactNode {
  const rating = ratingValue(tutor);
  const subjects = subjectLine(tutor);
  const price = priceValue(tutor);
  const mode = modeLabel(tutor.mode);

  return (
    <li>
      <Link
        href={ROUTES.tutorDetails(tutorSlug(tutor))}
        className="group flex min-h-[152px] flex-col items-stretch gap-5 rounded-[16px] border border-border bg-white p-6 shadow-[0_4px_14px_rgba(23,51,59,0.05)] transition-colors hover:border-brand-200 sm:flex-row sm:items-center"
      >
        <Image
          src={resolveUploadUrl(tutor.profileImage, "/images/home/avatar-tutor.jpg")}
          alt=""
          width={72}
          height={72}
          className="size-[72px] shrink-0 rounded-full object-cover"
          unoptimized
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-lg font-semibold leading-tight transition-colors group-hover:text-brand-600">
              {tutor.name}
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-gray-600">
              <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
              {rating.toFixed(1)} ({tutor.reviewCount})
            </p>
          </div>

          {subjects ? (
            <p className="mt-1 text-sm leading-snug text-brand-600">{subjects}</p>
          ) : null}

          {tutor.about?.trim() ? (
            <p className="mt-2 line-clamp-2 text-[13px] leading-[1.35] text-gray-600">
              {tutor.about.trim()}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
          <p className="whitespace-nowrap text-sm text-gray-600">
            <span className="text-xl font-bold">
              {price > 0 ? formatHourlyRate(price, "long") : "—"}
            </span>
          </p>

          {mode ? (
            <div className="rounded-lg border border-border px-2 text-sm text-gray-600">
              {mode}
            </div>
          ) : null}

          <span className={buttonStyles()}>View profile</span>
        </div>
      </Link>
    </li>
  );
}
