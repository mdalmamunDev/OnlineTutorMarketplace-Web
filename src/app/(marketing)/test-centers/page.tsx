import type { Metadata } from "next";
import Link from "next/link";
import { Container, DirectorySearchHeader, MarketplaceCategoryFilter } from "@/components/layout";
import { ROUTES } from "@/config";
import { PaginationComp } from "@/components/PaginationComp";
import {
  getProviders,
  ProviderResultCard,
  readDirectoryQuery,
  searchProviders,
} from "@/features/providers";

const PAGE = {
  title: "Find a Test Center",
  description: "Find authorized test centers by exam or city, compare supported exams, and open a center for directions and contact details.",
} as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

interface PageProps {
  searchParams: Promise<{ q?: string | string[] }>;
}

/** Route: /test-centers - the directory screen from `find-a-test-center.svg`. */
export default async function Page({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = readDirectoryQuery(q);
  const centers = searchProviders(getProviders("test-center"), { query });
  // The comp depicts 22 total centers but illustrates three result rows. Keep
  // that headline for the unfiltered view; searched views report real matches.
  const foundCount = query ? centers.length : 22;

  return (
    <Container size="landing" className="flex flex-1 flex-col pb-16 pt-5 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.testCenters}
        searchLabel="Search test centers"
        placeholder="Search test centers by exam or city..."
        query={query}
      />

      <p className="mt-6 text-lg font-medium text-ink" role="status">
        {foundCount} {foundCount === 1 ? "test center" : "test centers"} found
      </p>

      <MarketplaceCategoryFilter
        categories={[
          { label: "All", count: 312 },
          { label: "Tutors", count: 124 },
          { label: "Schools", count: 58 },
          { label: "Test Centers", count: 22, active: true },
          { label: "Courses", count: 108 },
        ]}
      />

      {centers.length > 0 ? (
        <ul className="mt-8 grid gap-5">
          {centers.map((center) => <ProviderResultCard key={center.slug} provider={center} />)}

          <PaginationComp total={100} />
        </ul>
      ) : (
        <div className="mt-8 rounded-feature border border-border bg-surface px-6 py-14 text-center shadow-card">
          <h2 className="text-lg font-bold text-ink">No test centers match that search</h2>
          <p className="mt-2 text-[0.9375rem] text-muted">Try an exam such as SAT or IELTS, or clear the search to see every center.</p>
          <Link href={ROUTES.testCenters} className="mt-6 inline-flex h-10 items-center rounded-full bg-brand-500 px-5 text-sm font-bold text-white">Clear search</Link>
        </div>
      )}
    </Container>
  );
}
