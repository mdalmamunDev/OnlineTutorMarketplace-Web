import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { MARKET_STATS } from "../data/stats";

/** Full-bleed amber-to-orange band of marketplace numbers. */
export function StatsStrip(): ReactNode {
  return (
    <section className="bg-linear-to-r from-amber-500 via-brand-500 to-brand-600">
      <Container size="landing" className="py-10 lg:py-12">
        <ul className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {MARKET_STATS.map((stat) => (
            <li key={stat.label} className="flex flex-col gap-1">
              <p className="font-display text-3xl font-bold text-white lg:text-[2.5rem]">
                {stat.value}
              </p>
              <p className="text-sm text-white/90 lg:text-base">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}