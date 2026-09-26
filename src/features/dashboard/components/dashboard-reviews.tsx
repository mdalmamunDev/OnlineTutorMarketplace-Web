import Link from "next/link";
import type { ReactNode } from "react";
import { FiStar } from "react-icons/fi";
import { ROUTES } from "@/config";
import { cn } from "@/lib/utils";
import {
  GIVEN_STUDENT_REVIEWS,
  PENDING_STUDENT_REVIEWS,
  type GivenStudentReview,
  type PendingStudentReview,
} from "../data/student-reviews";

const MAX_RATING = 5;

/** My Reviews page for the student dashboard, based on the supplied design. */
export function DashboardReviews(): ReactNode {
  return (
    <section aria-labelledby="student-reviews-title">
      <h1 id="student-reviews-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        My Reviews
      </h1>

      <section className="mt-8" aria-labelledby="pending-reviews-title">
        <h2 id="pending-reviews-title" className="text-base text-body">
          Pending Reviews
        </h2>
        <div className="mt-5 grid gap-5 lg:mt-[1.875rem]">
          {PENDING_STUDENT_REVIEWS.map((review) => (
            <PendingReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <section className="mt-8 lg:mt-6" aria-labelledby="given-reviews-title">
        <h2 id="given-reviews-title" className="text-base text-body">
          Reviews You&apos;ve Given
        </h2>
        <div className="mt-5 grid gap-5 lg:mt-7">
          {GIVEN_STUDENT_REVIEWS.map((review) => (
            <GivenReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>
    </section>
  );
}

interface PendingReviewCardProps {
  review: PendingStudentReview;
}

function PendingReviewCard({ review }: PendingReviewCardProps): ReactNode {
  return (
    <article className="flex min-h-[4.3125rem] flex-col justify-between gap-4 rounded-card border border-brand-500 bg-brand-50 px-5 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
      <div className="min-w-0">
        <p className="truncate text-sm text-muted">
          <span className="font-semibold text-ink">{review.tutor}</span> — {review.course}
        </p>
        <p className="mt-1.5 text-xs text-muted">{review.sessionNote}</p>
      </div>

      {/*
        There is no review composer yet, so the action returns to the booking
        history where the completed session is listed.
      */}
      <Link
        href={ROUTES.dashboardSection("student", "bookings")}
        className="inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-brand-500 px-4 text-xs font-medium text-white transition-colors hover:bg-brand-600"
      >
        Write Review
      </Link>
    </article>
  );
}

interface GivenReviewCardProps {
  review: GivenStudentReview;
}

function GivenReviewCard({ review }: GivenReviewCardProps): ReactNode {
  return (
    <article className="min-h-[4.6875rem] rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h3 className="text-sm font-semibold text-ink">{review.tutor}</h3>
        <StarRating rating={review.rating} />
      </div>
      <p className="mt-1.5 text-sm text-muted">
        {splitHighlight(review).map((part, index) =>
          part.highlighted ? (
            <span key={`${review.id}-highlight-${index}`} className="font-semibold text-ink">
              {part.text}
            </span>
          ) : (
            <span key={`${review.id}-text-${index}`}>{part.text}</span>
          ),
        )}
      </p>
    </article>
  );
}

interface StarRatingProps {
  rating: number;
}

function StarRating({ rating }: StarRatingProps): ReactNode {
  return (
    <span className="flex shrink-0 items-center gap-0.5" role="img" aria-label={`${rating} out of ${MAX_RATING} stars`}>
      {Array.from({ length: MAX_RATING }, (_, index) => {
        const filled = index < rating;

        return (
          <FiStar
            key={`star-${index}`}
            aria-hidden="true"
            className={cn("size-3.5", filled ? "text-amber-500" : "text-border-strong")}
            fill={filled ? "currentColor" : "none"}
          />
        );
      })}
    </span>
  );
}

interface QuotePart {
  text: string;
  highlighted: boolean;
}

/** Splits a quote around the highlighted phrase so it can be emphasised. */
function splitHighlight(review: GivenStudentReview): QuotePart[] {
  if (!review.highlight) {
    return [{ text: review.quote, highlighted: false }];
  }

  const index = review.quote.indexOf(review.highlight);
  if (index === -1) {
    return [{ text: review.quote, highlighted: false }];
  }

  return [
    { text: review.quote.slice(0, index), highlighted: false },
    { text: review.highlight, highlighted: true },
    { text: review.quote.slice(index + review.highlight.length), highlighted: false },
  ].filter((part) => part.text.length > 0);
}
