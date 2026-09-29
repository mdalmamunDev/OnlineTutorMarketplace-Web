import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, DirectorySearchHeader, MarketplaceCategoryFilter } from "@/components/layout";
import { ROUTES } from "@/config";

const PAGE = {
  title: "Find a School",
  description: "Browse schools by name, location, and programme fit.",
} as const;

/**
 * Placeholder photo for every result row. The comp reuses one campus shot across
 * the directory, so it is declared once here and swapped for per-school
 * artwork in `schools` below when the real photography lands.
 */
const SCHOOL_IMAGE = "/images/schools/school-1.png";

const categories = [
  { label: "All", count: 312 },
  { label: "Tutors", count: 124 },
  { label: "Schools", count: 58, active: true },
  { label: "Test Centers", count: 22 },
  { label: "Courses", count: 108 },
] as const;

const schools = [
  {
    slug: "abc-international-school",
    name: "ABC International School",
    city: "Lagos, Nigeria",
    rating: 4.8,
    reviews: 156,
    badge: "School + Test Center",
    initials: "ABC",
    tone: "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]",
  },
  {
    slug: "greenwood-academy",
    name: "Greenwood Academy",
    city: "Accra, Ghana",
    rating: 4.7,
    reviews: 134,
    badge: "Boarding School",
    initials: "GA",
    tone: "from-[#dfeee6] via-[#edf7f3] to-[#f5e7d9]",
  },
  {
    slug: "bright-path-college",
    name: "Bright Path College",
    city: "Nairobi, Kenya",
    rating: 4.9,
    reviews: 188,
    badge: "STEM + Arts",
    initials: "BP",
    tone: "from-[#dfe5f8] via-[#edf1ff] to-[#f5e8d9]",
  },
  {
    slug: "cedar-valley-school",
    name: "Cedar Valley School",
    city: "Kampala, Uganda",
    rating: 4.6,
    reviews: 96,
    badge: "Primary & Secondary",
    initials: "CV",
    tone: "from-[#ecf1d9] via-[#f4f5e7] to-[#f4e5d5]",
  },
] as const;

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
};

export default function Page() {
  return (
    <Container size="landing" className="pb-20 pt-6 text-ink">
      <DirectorySearchHeader
        title={PAGE.title}
        backHref={ROUTES.home}
        action={ROUTES.schools}
        searchLabel="Search schools"
        placeholder="Search schools by name, city, or program..."
      />

      <p className="mt-6 text-[1.5rem] font-bold tracking-[-0.03em] text-ink sm:mt-8 sm:text-[2.125rem] sm:tracking-[-0.04em]">
        58 schools found
      </p>

      <MarketplaceCategoryFilter categories={categories} />

      <ul className="mt-6 grid gap-4 sm:mt-8 lg:mt-10">
        {schools.map((school) => (
          <li key={school.slug}>
            <Link
              href={ROUTES.schoolDetails(school.slug)}
              className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-4 rounded-[1.25rem] border border-border bg-white p-4 shadow-card transition-colors hover:border-brand-200 sm:flex sm:items-center sm:gap-5"
            >
              <div
                className={`flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] bg-gradient-to-br sm:size-20 ${school.tone}`}
                aria-hidden="true"
              >
                <Image
                  src={SCHOOL_IMAGE}
                  alt=""
                  width={80}
                  height={80}
                  sizes="(min-width: 640px) 80px, 64px"
                  className="size-full object-cover"
                />
              </div>

              {/* `min-w-0` lets this column shrink below its content width; without
                  it a long school name refuses to wrap and pushes the row wide. */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="text-[1.1rem] font-semibold text-ink transition-colors group-hover:text-brand-600 sm:text-[1.25rem]">
                    {school.name}
                  </h2>
                  <span className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-muted">
                    <span aria-hidden="true">★</span>
                    {school.rating.toFixed(1)} ({school.reviews})
                  </span>
                </div>

                <p className="mt-2 text-[0.9375rem] text-muted sm:text-base">{school.city}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-sm font-semibold text-brand-600">
                    {school.badge}
                  </span>
                </div>
              </div>

              <span className="col-span-2 flex h-11 w-full items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-bold text-[#FAFAFA] sm:h-[37px] sm:w-auto sm:shrink-0">
                View School
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
