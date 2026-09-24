import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, SearchIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";

const PAGE = {
  title: "Find a School",
  description: "Browse schools by name, location, and programme fit.",
} as const;

const filters = [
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
    <Container size="landing" className="pb-20 pt-8 text-ink">
      <div className="mb-9 flex items-center gap-4">
        <Link
          href={ROUTES.home}
          aria-label="Back to home"
          className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-ink shadow-card transition-colors hover:border-border-strong hover:text-brand-600"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>
        <h1 className="font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-[2.5rem]">
          {PAGE.title}
        </h1>
      </div>

      <form className="w-full">
        <label className="relative block">
          <span className="sr-only">Search schools</span>
          <SearchIcon className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            placeholder="Search schools by name, city, or program..."
            className="w-full rounded-[1.25rem] border border-border bg-white py-5 pl-14 pr-5 text-lg text-ink placeholder:text-muted focus:border-brand-400 focus:outline-none"
          />
        </label>
      </form>

      <p className="mt-8 text-[2.125rem] font-bold tracking-[-0.04em] text-ink">58 schools found</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {filters.map((filter) => {
          const isActive = "active" in filter && Boolean(filter.active);

          return (
            <button
              key={filter.label}
              type="button"
              className={[
                "rounded-[0.85rem] border px-4 py-2.5 text-[1.05rem] font-medium transition-colors",
                isActive
                  ? "border-brand-200 bg-brand-50 text-brand-600 shadow-sm"
                  : "border-border bg-white text-ink hover:border-border-strong",
              ].join(" ")}
            >
              {filter.label} <span className={isActive ? "text-brand-600" : "text-muted"}>({filter.count})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-4">
        {schools.map((school) => (
          <Link
            key={school.name}
            href={ROUTES.schoolDetails(school.slug)}
            className="group flex items-center gap-5 rounded-[1.25rem] border border-border bg-white p-4 shadow-card transition-colors hover:border-brand-200"
          >
            <div
              className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-[1rem] bg-gradient-to-br ${school.tone}`}
              aria-hidden="true"
            >
              <span className="text-[0.6rem] font-black tracking-[0.28em] text-ink/75">{school.initials}</span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-[1.1rem] font-semibold text-ink transition-colors group-hover:text-brand-600 sm:text-[1.25rem]">
                  {school.name}
                </h2>
                <span className="flex items-center gap-1 text-sm font-medium text-muted">
                  <span aria-hidden="true">★</span>
                  {school.rating.toFixed(1)} ({school.reviews})
                </span>
              </div>

              <p className="mt-2 text-base text-muted">{school.city}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-sm font-semibold text-brand-600">
                  {school.badge}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
