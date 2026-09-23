import Image from "next/image";
import type { ReactNode } from "react";
import { BadgeCheckIcon } from "@/components/icons";

/**
 * The floating tutor card from the hero.
 *
 * Static marketing content: "Sarah Williams" is placeholder copy from the
 * mockup, not a real profile.
 */
export function TutorHighlightCard(): ReactNode {
  return (
    <div className="flex items-center gap-3 rounded-card border border-brand-200 bg-surface p-2.5 shadow-float">
      <Image
        src="/images/home/avatar-tutor.jpg"
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full object-cover"
      />
      <div className="flex flex-col gap-0.5">
        <p className="text-[0.9375rem] font-bold text-ink">Sarah Williams</p>
        <p className="flex items-center gap-1.5 text-[0.8125rem] text-muted">
          <BadgeCheckIcon className="size-4 shrink-0 text-success" />
          4.9 &bull; Mathematics, SAT
        </p>
      </div>
    </div>
  );
}