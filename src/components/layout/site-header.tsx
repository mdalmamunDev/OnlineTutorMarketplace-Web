"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ChevronDownIcon, MenuIcon } from "@/components/icons";
import { Logo } from "@/components/ui";
import { appConfig, PRIMARY_NAV, ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { cn } from "@/lib/utils";
import { Container } from "./container";

/**
 * Nav highlight rule: a section stays active on the routes nested under it, so
 * `/tutors/sarah-williams` still highlights "Find a Tutor".
 *
 * Both sides can be absent - `usePathname` reports no path yet on some hosts,
 * and a `UrlObject` href has an optional `pathname` - in which case nothing is
 * active.
 */
function isActiveRoute(
  href: string | null | undefined,
  pathname: string | null | undefined,
): boolean {
  if (!href || !pathname) {
    return false;
  }

  return href === pathname || pathname.startsWith(`${href}/`);
}

/**
 * Marketing site header.
 *
 * A Server Component on purpose: the mobile menu is a native `<details>`
 * disclosure, so navigating the site ships no JavaScript. The avatar beside the
 * chevron is decoration until accounts exist - see the TODO below.
 */
export function SiteHeader(): ReactNode {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
      <Container size="landing" className="flex h-[4.5rem] items-center gap-6 lg:h-[5.875rem]">
        <Link href={ROUTES.home} aria-label={appConfig.name} className="shrink-0">
          <Logo priority className="w-[5.5rem] lg:w-[6.25rem]" />
        </Link>

        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-7 text-[0.9375rem] text-body">
            {PRIMARY_NAV.map((item) => {
              const href = typeof item.href === "string" ? item.href : item.href.pathname;
              const isActive = isActiveRoute(href, pathname);

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={cn(
                      "transition-colors hover:text-brand-600",
                      isActive ? "font-semibold text-brand-600" : "text-body",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4 lg:ml-0">
          <Link
            href={SWITCH_ROLE_LINK.href}
            className="hidden items-center gap-2 text-[0.9375rem] transition-colors hover:text-brand-700 sm:flex"
          >
            <img src="/icons/user-switch.svg" alt="Icon" />
            {SWITCH_ROLE_LINK.label}
          </Link>

          {/* TODO: turn this into the account menu once authentication exists. */}
          <span
            aria-hidden="true"
            className="hidden items-center gap-1 rounded-full border border-border bg-surface p-1 pr-1.5 lg:flex"
          >
            <Image
              src="/images/home/avatar-student.jpg"
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
            <ChevronDownIcon className="size-5 text-muted" />
          </span>

          <details className="group relative lg:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-control border border-border text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <MenuIcon className="size-6" />
              <span className="sr-only">Menu</span>
            </summary>

            <div className="absolute top-[calc(100%+0.75rem)] right-0 w-72 rounded-card border border-border bg-surface p-2 shadow-card">
              <ul className="flex flex-col">
                {PRIMARY_NAV.map((item) => {
                  const href = typeof item.href === "string" ? item.href : item.href.pathname;
                  const isActive = isActiveRoute(href, pathname);

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block rounded-control px-3 py-2.5 text-base hover:bg-surface-muted hover:text-brand-600",
                          isActive ? "font-semibold text-brand-600" : "text-body",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
