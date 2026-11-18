import type { ReactNode } from "react";
import { FaStar } from "react-icons/fa";
import type { TutorReview } from "../types";

interface TutorReviewListProps {
  reviews: readonly TutorReview[];
  /** Total on the profile, which is larger than the list of shown reviews. */
  reviewCount: number;
}

/**
 * Five filled stars.
 *
 * Decorative: the wrapper carries the rating as its accessible name, so the
 * stars are not announced one by one.
 */
function StarRating({ rating }: { rating: number }): ReactNode {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex items-center">
      {Array.from({ length: rating }, (_, index) => (
        <FaStar key={index} aria-hidden="true" className="size-3.5 text-amber-500" />
      ))}
    </span>
  );
}

/** "Reviews (127)" card: the written reviews the mockup shows on the profile. */
export function TutorReviewList({ reviews, reviewCount }: TutorReviewListProps): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface p-6 shadow-card">
      <h2 className="text-base leading-5 font-bold text-ink">Reviews ({reviewCount})</h2>

      <ul className="mt-4 flex flex-col gap-4">
        {reviews.map((review, index) => (
          <li key={`${review.author}-${index}`}>
            <div className="flex items-center gap-2">
              <p className="text-base leading-5 font-bold text-ink">{review.author}</p>
              <StarRating rating={review.rating} />
            </div>
            {review.body ? (
              <p className="mt-2 text-[0.9375rem] leading-5 text-muted">{review.body}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
