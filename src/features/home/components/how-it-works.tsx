"use client"

import { useState, type ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { SectionHeading } from "./section-heading";
import {
  HOW_IT_WORKS_AUDIENCES,
  HOW_IT_WORKS_STEPS,
  type HowItWorksAudience,
} from "../data/steps";

const SUBTITLES: Record<HowItWorksAudience, string> = {
  Student: "Three simple steps to start learning",
  Tutor: "Three simple steps to start teaching",
  "School/Test Center": "Three simple steps to reach more students",
};

/**
 * "How It Works": three steps plus the audience switcher.
 *
 * Arrows cycle Student / Tutor / School/Test Center and swap the step cards.
 */
export function HowItWorks(): ReactNode {
  const [selected, setSelected] = useState<HowItWorksAudience>("Student");
  const steps = HOW_IT_WORKS_STEPS[selected];

  function cycle(direction: -1 | 1) {
    const index = HOW_IT_WORKS_AUDIENCES.indexOf(selected);
    const next =
      (index + direction + HOW_IT_WORKS_AUDIENCES.length) %
      HOW_IT_WORKS_AUDIENCES.length;
    setSelected(HOW_IT_WORKS_AUDIENCES[next]);
  }

  return (
    <section
      id="how-it-works"
      className="scroll-mt-[5rem] bg-linear-to-b from-page to-sand-100 py-16 lg:py-20"
    >
      <Container size="landing" className="flex flex-col gap-12">
        <SectionHeading title="How It Works" subtitle={SUBTITLES[selected]} />

        <ul className="grid gap-5 lg:grid-cols-3 lg:gap-8">
          {steps.map((step) => (
            <li
              key={`${selected}-${step.step}`}
              className="rounded-feature bg-linear-to-br from-amber-500 to-brand-500 p-[1px] shadow-card"
            >
              <div className="flex h-full flex-col gap-4 rounded-[calc(1.25rem-1px)] bg-surface p-7">
                <span className="flex size-11 items-center justify-center rounded-tile bg-linear-to-br from-amber-100 to-brand-200 font-display text-base font-bold text-brand-600">
                  {step.step}
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            aria-label="Previous audience"
            onClick={() => cycle(-1)}
            className="flex size-10 items-center justify-center rounded-full bg-surface text-brand-500 shadow-card transition-colors hover:text-brand-600"
          >
            <ArrowLeftIcon className="size-5" />
          </button>
          <span className="font-display text-base font-semibold text-ink">{selected}</span>
          <button
            type="button"
            aria-label="Next audience"
            onClick={() => cycle(1)}
            className="flex size-10 items-center justify-center rounded-full bg-surface text-brand-500 shadow-card transition-colors hover:text-brand-600"
          >
            <ArrowRightIcon className="size-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
