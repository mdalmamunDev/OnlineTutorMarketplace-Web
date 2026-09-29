import { Suspense } from "react";
import type { Metadata } from "next";
import { Container, DirectorySearchHeader, MarketplaceCategoryFilter } from "@/components/layout";
import { ROUTES } from "@/config";
import { PaginationComp } from "@/components/PaginationComp";
import { getProviders, ProviderResultCard } from "@/features/providers";

const PAGE = {
  title: "Find a School",
  description: "Browse schools by name, location, and programme fit.",
} as const;

const categories = [
  { label: "All", count: 312 },
  { label: "Tutors", count: 124 },
  { label: "Schools", count: 58, active: true },
  { label: "Test Centers", count: 22 },
  { label: "Courses", count: 108 },
] as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

/** Route: /schools - the directory screen from `find-a-school.svg`. */
export default function Page() {
  const schools = getProviders("school");

  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.schools}
        searchLabel="Search schools"
        placeholder="Search schools by name, city, or program..."
      />

      {/* The comp depicts 58 schools but illustrates four rows. Keep that headline
          until the directory is backed by the full listing API. */}
      <p className="mt-6 text-[1.5rem] font-bold tracking-[-0.03em] text-ink sm:mt-8 sm:text-[2.125rem] sm:tracking-[-0.04em]">
        58 schools found
      </p>

      <MarketplaceCategoryFilter categories={categories} />

      <ul className="mt-6 grid gap-4 sm:mt-8 lg:mt-10 lg:gap-5">
        {schools.map((school) => (
          <ProviderResultCard key={school.slug} provider={school} />
        ))}

        {/* This page is fully static, so the client-side `useSearchParams` inside
            `PaginationComp` needs a boundary to prerender against. */}
        <Suspense fallback={null}>
          <PaginationComp total={100} />
        </Suspense>
      </ul>
    </Container>
  );
}

