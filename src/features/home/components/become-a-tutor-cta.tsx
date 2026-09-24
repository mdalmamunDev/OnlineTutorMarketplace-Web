import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { buttonStyles } from "@/components/ui";
import { appConfig, SIGNUP_CTA } from "@/config";

/**
 * Full-bleed "become a tutor" band: classroom photo, frosted panel, two CTAs.
 *
 * The buttons are leftovers of the sign-up flow, so they carry the `role`
 * query parameter the register form already understands.
 */
export function BecomeATutorCta(): ReactNode {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/home/cta-classroom.jpg"
        alt="A teacher explaining an equation at a classroom chalkboard"
        width={1920}
        height={1229}
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full object-cover object-[50%_35%]"
      />

      <Container
        size="landing"
        className="flex flex-col justify-center gap-8 py-12 lg:min-h-[18.5rem] lg:flex-row lg:items-center lg:justify-between lg:py-14"
      >
        <div className="flex max-w-[34.5rem] flex-col gap-3 rounded-panel bg-black/20 p-7 backdrop-blur-xs lg:p-8">
          <h2 className="font-display text-2xl text-white lg:text-[1.75rem]">
            Are you a tutor, school, or test center?
          </h2>
          <p className="text-[0.9375rem] leading-relaxed text-white/85 font-thin">
            {"Join " + appConfig.name + " and reach thousands of students actively searching for what you teach."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href={SIGNUP_CTA.tutor.href} className={buttonStyles({ size: "md" })}>
            {SIGNUP_CTA.tutor.label}
          </Link>
          <Link
            href={SIGNUP_CTA.school.href}
            className={buttonStyles({
              variant: "ghost",
              size: "md",
              className: "bg-surface shadow-card",
            })}
          >
            {SIGNUP_CTA.school.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}