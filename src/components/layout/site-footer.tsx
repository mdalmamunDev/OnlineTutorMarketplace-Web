import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { appConfig, FOOTER_COLUMNS, ROUTES } from "@/config";
import { Container } from "./container";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiFacebook } from "react-icons/fi";
import { Logo } from "../ui/logo";
import { RiYoutubeLine } from "react-icons/ri";

/**
 * The social marks the mockup shows.
 *
 * Icons rather than links: the brand has no public profiles yet, so there is
 * nothing to point at. Swap them for anchors once the accounts exist.
 */
const SOCIAL_ICONS = [
  { name: "Facebook", Icon: FiFacebook },
  { name: "Instagram", Icon: FaInstagram },
  { name: "X", Icon: FaXTwitter },
  { name: "YouTube", Icon: RiYoutubeLine },
];

/** The mockup pins the year; bump it when the year rolls over. */
const COPYRIGHT_YEAR = 2026;

/** Marketing site footer. Static: no data, no state, no client JavaScript. */
export function SiteFooter(): ReactNode {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-linear-to-b from-page to-sand-50">
      <Image
        src="/images/home/footer-illustration.png"
        alt=""
        width={1000}
        height={1000}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 w-[46rem] max-w-full opacity-10 select-none"
      />

      <Container size="landing" className="relative py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_repeat(4,minmax(0,1fr))] lg:gap-6">
          <div className="flex flex-col gap-5">
            <Link href={ROUTES.home} aria-label={appConfig.name} className="self-start">
              <Logo className="w-[5rem]" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              The all-in-one marketplace for tutors, schools, and test centers.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <h2 className="font-display text-base font-bold text-ink">{column.title}</h2>
              <ul className="flex flex-col gap-3 text-sm text-muted">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition-colors hover:text-brand-600">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted">
            {"© " + COPYRIGHT_YEAR + " " + appConfig.name + ". All rights reserved."}
          </p>

          {/* TODO: wrap each mark in a link once the brand profiles exist. */}
          <ul aria-hidden="true" className="flex items-center gap-2.5">
            {SOCIAL_ICONS.map(({ name, Icon }) => (
              <li
                key={name}
                className="flex size-9 items-center justify-center rounded-control bg-linear-to-br from-amber-500 to-brand-500 text-white"
              >
                <Icon className="size-[1.125rem]" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}