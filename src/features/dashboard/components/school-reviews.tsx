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
export function SchoolReviews(): ReactNode {
  return (
    <section aria-labelledby="student-reviews-title">
      <div className="flex gap-8 items-center">
        <h1 id="student-reviews-title" className="font-display text-5xl font-bold tracking-tight text-ink">
          Reviews
        </h1>
        <div className="bg-red-100 flex items-center gap-1 p-2 rounded-3xl">
          <FiStar className="text-amber-500" fill="currentColor" />
          <span className="text-red-600">
            4.8 average · 156 reviews
          </span>
        </div>
      </div>


      <section className="mt-8 lg:mt-6" aria-labelledby="given-reviews-title">
        <div className="mt-5 grid gap-5 lg:mt-7">
          {[1, 2, 3, 4].map((review) => (
            <DataRow key={review} />
          ))}
        </div>
      </section>
    </section>
  );
}





function DataRow() {
  return (
    <article className="min-h-[4.6875rem] rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <h3 className="text-sm font-semibold text-ink">Funmi A.</h3>
        <StarRating rating={5} />
      </div>
      <p className="mt-1.5 text-sm text-muted">
       My daughter has thrived here. The IB program is rigorous but well-supported.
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
