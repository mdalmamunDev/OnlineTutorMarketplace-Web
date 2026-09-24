import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";

const schools = {
  "abc-international-school": {
    name: "ABC International School",
    city: "Lagos, Nigeria",
    rating: "4.8",
    reviews: 156,
    badge: "School + Test Center",
    initials: "ABC",
    tone: "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]",
    description:
      "A welcoming international learning community helping students build the confidence, curiosity, and skills to thrive in a changing world.",
    programmes: ["Cambridge International", "West African Examinations", "SAT preparation"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "11 to 18 years"],
      ["Languages", "English, French"],
    ],
  },
  "greenwood-academy": {
    name: "Greenwood Academy",
    city: "Accra, Ghana",
    rating: "4.7",
    reviews: 134,
    badge: "Boarding School",
    initials: "GA",
    tone: "from-[#dfeee6] via-[#edf7f3] to-[#f5e7d9]",
    description:
      "A focused, community-led academy where strong academics and meaningful student life come together every day.",
    programmes: ["International Baccalaureate", "Leadership programme", "University guidance"],
    facts: [
      ["School type", "Day and boarding"],
      ["Age range", "10 to 18 years"],
      ["Languages", "English"],
    ],
  },
  "bright-path-college": {
    name: "Bright Path College",
    city: "Nairobi, Kenya",
    rating: "4.9",
    reviews: 188,
    badge: "STEM + Arts",
    initials: "BP",
    tone: "from-[#dfe5f8] via-[#edf1ff] to-[#f5e8d9]",
    description:
      "An ambitious college blending practical STEM learning, creative expression, and personal mentorship.",
    programmes: ["STEM pathway", "Creative arts", "Exam preparation"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "12 to 18 years"],
      ["Languages", "English, Swahili"],
    ],
  },
  "cedar-valley-school": {
    name: "Cedar Valley School",
    city: "Kampala, Uganda",
    rating: "4.6",
    reviews: 96,
    badge: "Primary & Secondary",
    initials: "CV",
    tone: "from-[#ecf1d9] via-[#f4f5e7] to-[#f4e5d5]",
    description:
      "A nurturing school with a clear academic foundation and room for every learner to discover what they do best.",
    programmes: ["Primary curriculum", "Secondary curriculum", "After-school enrichment"],
    facts: [
      ["School type", "Day school"],
      ["Age range", "5 to 18 years"],
      ["Languages", "English"],
    ],
  },
} as const;

type SchoolSlug = keyof typeof schools;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getSchool(slug: string) {
  return schools[slug as SchoolSlug];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchool(slug);

  return { title: school ? school.name : "School details" };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const school = getSchool(slug);

  if (!school) {
    notFound();
  }

  return (
    <div className="pb-20 text-ink">
      <section className="border-b border-border bg-sand-50">
        <Container size="landing" className="py-8 sm:py-12">
          <Link href={ROUTES.schools} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
            <ArrowLeftIcon className="size-4" />
            Back to schools
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-end">
            <div>
              <div className={`flex size-24 items-center justify-center rounded-[1.5rem] bg-gradient-to-br ${school.tone}`} aria-hidden="true">
                <span className="text-sm font-black tracking-[0.28em] text-ink/75">{school.initials}</span>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand-600 shadow-card">{school.badge}</span>
                <span className="text-sm font-medium text-muted">{school.city}</span>
              </div>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">{school.name}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-body">{school.description}</p>
            </div>

            <div className="rounded-[1.25rem] border border-border bg-white p-5 shadow-card">
              <div className="flex items-center gap-2 text-lg font-semibold">
                <span className="text-brand-500" aria-hidden="true">★</span>
                {school.rating}
                <span className="text-sm font-medium text-muted">({school.reviews} reviews)</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">Verified school profile on OnTimeTutor.</p>
              <Link href={ROUTES.contact} className={buttonStyles({ className: "mt-5 w-full" })}>
                Contact school
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Container size="landing" className="grid gap-10 pt-10 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">Programmes and pathways</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {school.programmes.map((programme) => (
                <div key={programme} className="rounded-card border border-border bg-white p-5 shadow-card">
                  <CheckCircleIcon className="size-5 text-success" />
                  <p className="mt-4 font-semibold leading-6">{programme}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">Why families choose {school.name}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
              Explore a school that matches your learner&apos;s goals, then connect directly with its admissions team to ask about availability, fees, and next steps.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-[1.25rem] border border-border bg-white p-6 shadow-card">
          <h2 className="font-display text-xl font-bold">At a glance</h2>
          <dl className="mt-5 divide-y divide-border">
            {school.facts.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-right text-sm font-semibold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </div>
  );
}