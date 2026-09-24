import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { ROUTES } from "@/config";
import { POPULAR_CATEGORIES } from "../data/categories";
import { SectionHeading } from "./section-heading";

/**
 * "Explore Popular Categories".
 *
 * Every tile points at the tutor search for now - the mockup has no per-subject
 * destination, and the search screen will read the subject from the URL later.
 */
export function PopularCategories(): ReactNode {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <Container size="landing" className="flex flex-col gap-12">
        <SectionHeading
          title="Explore Popular Categories"
          subtitle="From core subjects to global exam prep"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {POPULAR_CATEGORIES.map((category) => {
            const Icon = category.icon;

            return (
              <li key={category.title}>
                <Link
                  href={ROUTES.tutors}
                  className="flex h-full flex-col gap-3 rounded-card border border-brand-200/80 bg-surface p-5 transition-shadow hover:border-brand-400 hover:shadow-card"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-tile bg-linear-to-br from-amber-100 to-brand-200 text-ink"
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="font-display text-base font-bold text-ink">{category.title}</h3>
                  <p className="text-sm text-muted">{category.tutorCount}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}