import type { ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { HOW_IT_WORKS_AUDIENCE, HOW_IT_WORKS_STEPS } from "../data/steps";
import { SectionHeading } from "./section-heading";

/**
 * "How It Works": three steps plus the audience switcher.
 *
 * The switcher is presentation only. The mockup only supplies the student copy,
 * so the arrows are decorative and the current audience is printed as text.
 * TODO: make it a real Student / Tutor / School switcher once those three copy
 * sets are signed off - it is deliberately not a disabled button, so as not to
 * leave a dead affordance in the page.
 */
export function HowItWorks(): ReactNode {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-[5rem] bg-linear-to-b from-page to-sand-100 py-16 lg:py-20"
    >
      <Container size="landing" className="flex flex-col gap-12">
        <SectionHeading title="How It Works" subtitle="Three simple steps to start learning" />

        <ul className="grid gap-5 lg:grid-cols-3 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.step}
              className="rounded-feature bg-linear-to-br from-brand-200 to-amber-300 p-px shadow-card"
            >
              <div className="flex h-full flex-col gap-4 rounded-[calc(1.25rem-1px)] bg-surface p-7">
                <span className="flex size-11 items-center justify-center rounded-tile bg-linear-to-br from-brand-100 to-sand-50 font-display text-base font-bold text-brand-600">
                  {step.step}
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-4">
          <p className="text-sm text-muted">Steps shown for:</p>
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-surface text-brand-500 shadow-card"
          >
            <ArrowLeftIcon className="size-5" />
          </span>
          <span className="font-display text-base font-bold text-ink">{HOW_IT_WORKS_AUDIENCE}</span>
          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full bg-surface text-brand-500 shadow-card"
          >
            <ArrowRightIcon className="size-5" />
          </span>
        </div>
      </Container>
    </section>
  );
}