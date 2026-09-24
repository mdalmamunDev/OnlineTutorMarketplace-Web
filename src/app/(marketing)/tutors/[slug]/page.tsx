import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import {
  getTutor,
  getTutorSlugs,
  TutorAboutCard,
  TutorBookingCard,
  TutorReviewList,
  TutorServiceList,
  TutorSummaryCard,
} from "@/features/tutors";

/**
 * Route: /tutors/[slug]. The tutor profile screen, built from
 * `docs/design/find-a-tutor.svg`.
 *
 * Profiles are prerendered at build time; a slug that is not in the mock data
 * 404s instead of being rendered on request.
 */
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getTutorSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tutor = getTutor(slug);

  return { title: tutor ? `${tutor.name} - ${tutor.subjects}` : "Tutor details" };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const tutor = getTutor(slug);

  if (!tutor) {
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

      {/* One column on small screens (profile, booking, then the detail cards);
          two columns from `lg`, where the rail spans the full stack so it can
          stick while the cards scroll past it. */}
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
