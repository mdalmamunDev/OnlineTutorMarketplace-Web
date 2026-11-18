import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  fetchTutorById,
  TutorAboutCard,
  TutorBookingCard,
  TutorReviewList,
  TutorServiceList,
  TutorSummaryCard,
} from "@/features/tutors";

/**
 * Route: /tutors/[id] — public tutor profile by tutor user id.
 * Backed by `GET /api/v1/tutors/:id` (+ reviews).
 */
interface PageProps {
  params: Promise<{ id: string }>;
}

function parseTutorUserId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id: rawId } = await params;
  const tutorUserId = parseTutorUserId(rawId);
  if (!tutorUserId) {
    return { title: "Tutor details" };
  }

  const result = await fetchTutorById(tutorUserId);
  if (!result.ok) {
    return { title: "Tutor details" };
  }

  return {
    title: `${result.data.name}${result.data.subjects ? ` - ${result.data.subjects}` : ""}`,
  };
}

export default async function Page({ params }: PageProps) {
  const { id: rawId } = await params;
  const tutorUserId = parseTutorUserId(rawId);

  if (!tutorUserId) {
    notFound();
  }

  const result = await fetchTutorById(tutorUserId);
  if (!result.ok) {
    notFound();
  }

  const tutor = result.data;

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

      <div className="mt-6 flex flex-col gap-y-7 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-x-10">
        <TutorSummaryCard tutor={tutor} />
        <TutorBookingCard tutor={tutor} className="lg:col-start-2 lg:row-span-4" />
        <TutorAboutCard tutor={tutor} />
        <TutorServiceList services={tutor.services} />
        <TutorReviewList reviews={tutor.reviews} reviewCount={tutor.reviewCount} />
      </div>
    </Container>
  );
}
