import type { ReactNode } from "react";
import { CheckSquareIcon } from "@/components/icons";
import { Container } from "@/components/layout";
import { cn } from "@/lib/utils";
import { SearchPanel } from "./search-panel";
import { SessionPreviewCard } from "./session-preview-card";
import { TutorHighlightCard } from "./tutor-highlight-card";

/** Status chip sitting under the session preview. */
function StatusPill({ tone, label }: { tone: "success" | "danger"; label: string }): ReactNode {
  return (
    <span className="flex items-center gap-2 rounded-full border border-brand-200 bg-surface px-3.5 py-2 text-sm text-ink shadow-card">
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full", tone === "success" ? "bg-success" : "bg-danger")}
      />
      {label}
    </span>
  );
}

/**
 * Landing hero.
 *
 * The peach wash and the amber glow behind the photo are painted with blurred
 * gradient blobs, the way the artwork layers them. Everything here is static
 * markup - the only interaction is the native GET search form.
 */
export function HeroSection(): ReactNode {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 size-[52rem] rounded-full bg-brand-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -right-32 size-[42rem] rounded-full bg-amber-400/35 blur-3xl"
      />

      <Container size="landing" className="relative py-14 lg:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-amber-500 to-brand-500 px-4 py-2 text-[0.8125rem] font-bold text-white">
              <CheckSquareIcon className="size-4" />
              Trusted by 12,000+ students worldwide
            </p>

            <h1 className="font-display text-4xl leading-[1.15] font-bold text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.3]">
              Find the <span className="text-brand-500">right tutor.</span>
              <br />
              Master any subject.
              <br />
              Ace any <span className="text-brand-500">exam.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-body lg:text-lg">
              Connect with expert tutors, top schools, and certified test centers &mdash; all in one
              place. Learn your way, on your schedule.
            </p>

            <SearchPanel />
          </div>

          <div className="flex flex-col gap-4 lg:mr-[3.25rem] lg:ml-auto lg:max-w-[29rem]">
            <div className="w-fit">
              <TutorHighlightCard />
            </div>
            {/* In the comp the photo box is inset inside the card column. */}
            <div className="lg:mx-[2.8rem]">
              <SessionPreviewCard />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <StatusPill tone="success" label="Verified Tutor" />
              <StatusPill tone="danger" label="Class in progress" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}