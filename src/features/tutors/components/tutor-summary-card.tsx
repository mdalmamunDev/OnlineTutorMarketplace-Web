import Image from "next/image";
import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import type { Tutor } from "../types";
import { FaSquareCheck } from "react-icons/fa6";

interface TutorSummaryCardProps {
  tutor: Tutor;
}

/** Profile chips: verification, delivery modes and experience. */
function ProfileChips({ tutor }: TutorSummaryCardProps): ReactNode {
  const chips = [
    ...(tutor.verified ? [{ label: "Verified Tutor", verified: true }] : []),
    { label: tutor.modes, verified: false },
    { label: tutor.experience, verified: false },
  ].filter((chip) => Boolean(chip.label.trim()));

  return (
    <ul className="mt-3 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <li
          key={chip.label}
          className="flex h-7 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-[0.8125rem] text-ink"
        >
          {chip.verified ? <FaSquareCheck aria-hidden="true" className="size-3.5 shrink-0 text-green-500" /> : null}
          {chip.label}
        </li>
      ))}
    </ul>
  );
}

/**
 * Header card of a tutor profile: portrait, name, rating line and chips.
 *
 * The name is the page `<h1>` - the "Tutor Details" label above the card is a
 * section label, not the heading.
 */
export function TutorSummaryCard({ tutor }: TutorSummaryCardProps): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface p-7 shadow-card">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        <Image
          src={tutor.profileImage}
          alt=""
          width={96}
          height={96}
          className="size-24 shrink-0 rounded-full object-cover"
          unoptimized
        />

        <div className="min-w-0">
          {/* 36px display name, matching the mockup and the hero's heading scale. */}
          <h1 className="font-display text-4xl leading-[1.15] font-bold text-ink">{tutor.name}</h1>

          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9375rem] leading-5 text-muted">
            <FaStar aria-hidden="true" className="size-3.5 shrink-0 text-amber-500" />
            <span>
              {tutor.rating} &bull; {tutor.reviewCount} reviews
              {tutor.subjects ? <> &bull; {tutor.subjects}</> : null}
              {tutor.exams ? <> &bull; {tutor.exams}</> : null}
            </span>
          </p>

          <ProfileChips tutor={tutor} />
        </div>
      </div>
    </section>
  );
}
