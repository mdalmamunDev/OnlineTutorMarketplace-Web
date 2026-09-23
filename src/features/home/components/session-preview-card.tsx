import Image from "next/image";
import type { ReactNode } from "react";
import { PlayIcon } from "@/components/icons";

/**
 * The live-session card in the hero.
 *
 * The gradient hairline is a padded wrapper: the outer element paints the
 * gradient and the inner one sits on top of it.
 */
export function SessionPreviewCard(): ReactNode {
  return (
    <div className="rounded-[1.75rem] bg-linear-to-br from-amber-400 to-brand-500 p-1 shadow-float">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-surface">
        <Image
          src="/images/home/hero-session.jpg"
          alt="A student in headphones following an online lesson"
          width={1200}
          height={675}
          priority
          sizes="(min-width: 1024px) 24rem, 100vw"
          className="aspect-[379/273] w-full object-cover"
        />

        <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 text-xs font-bold text-danger">
          <span aria-hidden="true" className="size-2 rounded-full bg-danger" />
          LIVE
        </span>

        <span
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br from-amber-500 to-brand-500 text-white shadow-float"
        >
          <PlayIcon className="size-6" />
        </span>

        <p className="absolute bottom-3 left-3 rounded-full bg-surface/85 px-3 py-1.5 text-sm text-ink backdrop-blur">
          SAT Math Prep &mdash; Session 12
        </p>
      </div>
    </div>
  );
}