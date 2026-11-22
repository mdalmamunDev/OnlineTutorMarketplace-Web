"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  fetchTutorById,
  TutorAboutCard,
  TutorBookingCard,
  TutorExamsCard,
  TutorReviewList,
  TutorServiceList,
  TutorSummaryCard,
  type Tutor,
} from "@/features/tutors";

/**
 * Route: /tutors/[id] — public tutor profile by tutor user id.
 * Backed by `GET /api/v1/tutors/:id` (+ reviews).
 */
function parseTutorUserId(raw: string | string[] | undefined): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export default function Page() {
  const params = useParams<{ id: string }>();
  const tutorUserId = parseTutorUserId(params.id);

  const [tutor, setTutor] = useState<Tutor | null>(null);
  /** Tutor id the current `tutor` state belongs to. */
  const [loadedId, setLoadedId] = useState<number | null>(null);
  /** Tutor id that failed to load (404 / error). */
  const [failedId, setFailedId] = useState<number | null>(null);

  const isLoading =
    tutorUserId !== null && loadedId !== tutorUserId && failedId !== tutorUserId;
  const isMissing = tutorUserId === null || failedId === tutorUserId;

  useEffect(() => {
    if (tutorUserId === null) {
      return;
    }

    let cancelled = false;

    void (async () => {
      const result = await fetchTutorById(tutorUserId);
      if (cancelled) return;

      if (!result.ok) {
        setTutor(null);
        setLoadedId(null);
        setFailedId(tutorUserId);
        return;
      }

      setTutor(result.data);
      setLoadedId(tutorUserId);
      setFailedId(null);
      document.title = `${result.data.name}${
        result.data.subjects ? ` - ${result.data.subjects}` : ""
      }`;
    })();

    return () => {
      cancelled = true;
    };
  }, [tutorUserId]);

  if (isMissing) {
    notFound();
  }

  return (
    <Container size="landing" className="flex flex-1 flex-col pb-16 lg:pb-24">
      <div className="mt-6 flex items-center gap-2">
        <Link
          href={ROUTES.tutors}
          aria-label="Back to the tutor search"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:text-brand-600"
        >
          <ArrowLeftIcon className="size-6" />
        </Link>
        <p className="text-xl text-ink">Tutor Details</p>
      </div>

      {isLoading || !tutor ? (
        <p className="mt-6 text-[0.9375rem] text-muted">Loading tutor profile…</p>
      ) : (
        <div className="mt-6 flex flex-col gap-y-7 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-10">
          <TutorSummaryCard tutor={tutor} />
          <TutorBookingCard tutor={tutor} className="lg:col-start-2 lg:row-span-5" />
          <TutorAboutCard tutor={tutor} />
          <TutorServiceList services={tutor.services} />
          <TutorExamsCard tutor={tutor} />
          <TutorReviewList reviews={tutor.reviews} reviewCount={tutor.reviewCount} />
        </div>
      )}
    </Container>
  );
}
