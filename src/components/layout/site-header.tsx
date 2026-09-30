"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ChevronDownIcon, MenuIcon } from "@/components/icons";
import { appConfig, PRIMARY_NAV, ROUTES, SWITCH_ROLE_LINK } from "@/config";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { LogoLg } from "../ui/logo";

/**
 * Checks whether a navigation item should be highlighted.
 * Nested routes are also considered active.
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
 * Responsive marketing site header.
 *
 * Desktop:
 * - Logo
 * - Center navigation
 * - Role switcher
 * - Student avatar
 *
 * Mobile / Tablet:
 * - Logo
 * - Role switcher when space allows
 * - Menu button
 */
export function SiteHeader(): ReactNode {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
      <Container
        size="landing"
        className={cn(
          "flex items-center",
          "h-16 sm:h-[4.5rem] lg:h-[5.875rem]",
          "gap-3 sm:gap-4 lg:gap-6",
        )}
      >
        {/* Logo */}
        <Link
          href={ROUTES.home}
          aria-label={appConfig.name}
          className="min-w-0 shrink-0"
        >
          <LogoLg
            priority
            className="w-[6.5rem] sm:w-[7.5rem] lg:w-[10rem]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main"
          className="hidden min-w-0 flex-1 justify-center lg:flex"
        >
          <ul className="flex items-center gap-5 xl:gap-7 text-sm xl:text-[0.9375rem] text-body">
            {PRIMARY_NAV.map((item) => {
              const href =
                typeof item.href === "string"
                  ? item.href
                  : item.href.pathname;

              const isActive = isActiveRoute(href, pathname);

              return (
                <li key={item.label} className="shrink-0">
                  <Link
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap transition-colors hover:text-brand-600",
                      isActive
                        ? "font-semibold text-brand-600"
                        : "text-body",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-0 lg:gap-4">
          {/* Switch Role */}
          <Link
            href={SWITCH_ROLE_LINK.href}
            className={cn(
              "items-center gap-2 whitespace-nowrap",
              "text-sm xl:text-[0.9375rem]",
              "transition-colors hover:text-brand-700",
              "hidden sm:flex",
              "lg:flex",
            )}
          >
            <Image
              src="/icons/user-switch.svg"
              alt=""
              width={26}
              height={26}
              className="size-6 xl:size-[26px]"
            />

            <span className="hidden md:inline">
              {SWITCH_ROLE_LINK.label}
            </span>
          </Link>

          {/* Student Dashboard */}
          <Link
            href={ROUTES.dashboard("student")}
            aria-label="Open student dashboard"
            className={cn(
              "hidden lg:flex",
              "items-center gap-1",
              "rounded-full border border-border bg-surface",
              "p-1 pr-1.5",
              "transition-colors hover:border-brand-300",
            )}
          >
            <Image
              src="/images/home/avatar-student.jpg"
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />

            <ChevronDownIcon className="size-5 text-muted" />
          </Link>

          {/* Mobile / Tablet Menu */}
          <details className="group relative lg:hidden">
            <summary
              className={cn(
                "flex size-10 sm:size-11 cursor-pointer",
                "list-none items-center justify-center",
                "rounded-control border border-border",
                "text-ink transition-colors",
                "hover:border-brand-300 hover:text-brand-600",
                "marker:content-none",
                "[&::-webkit-details-marker]:hidden",
              )}
            >
              <MenuIcon className="size-5 sm:size-6" />
              <span className="sr-only">Open menu</span>
            </summary>

            {/* Mobile Navigation */}
            <div
              className={cn(
                "absolute right-0 top-[calc(100%+0.75rem)]",
                "w-[calc(100vw-2rem)] max-w-80",
                "rounded-card border border-border",
                "bg-surface p-2 shadow-card",
              )}
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col">
                  {/* The logo returns home on every screen, but this menu has no
                      logo in it, so Home is listed explicitly. */}
                  <li>
                    <Link
                      href={ROUTES.home}
                      className={cn(
                        "block rounded-control",
                        "px-3 py-2.5 sm:py-3",
                        "text-sm sm:text-base",
                        "transition-colors",
                        "hover:bg-surface-muted hover:text-brand-600",
                        pathname === ROUTES.home
                          ? "font-semibold text-brand-600"
                          : "text-body",
                      )}
                    >
                      Home
                    </Link>
                  </li>

                  {PRIMARY_NAV.map((item) => {
                    const href =
                      typeof item.href === "string"
                        ? item.href
                        : item.href.pathname;

                    const isActive = isActiveRoute(href, pathname);

                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-control",
                            "px-3 py-2.5 sm:py-3",
                            "text-sm sm:text-base",
                            "transition-colors",
                            "hover:bg-surface-muted hover:text-brand-600",
                            isActive
                              ? "font-semibold text-brand-600"
                              : "text-body",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}

                  {/* Mobile Role Switch */}
                  <li className="mt-1 border-t border-border pt-1 sm:hidden">
                    <Link
                      href={SWITCH_ROLE_LINK.href}
                      className="flex items-center gap-2 rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600"
                    >
                      <Image
                        src="/icons/user-switch.svg"
                        alt=""
                        width={24}
                        height={24}
                        className="size-6"
                      />

                      {SWITCH_ROLE_LINK.label}
                    </Link>
                  </li>

                  {/* Mobile Dashboard */}
                  <li className="border-t border-border pt-1 lg:hidden">
                    <Link
                      href={ROUTES.dashboard("student")}
                      className="flex items-center gap-3 rounded-control px-3 py-2.5 text-sm text-body transition-colors hover:bg-surface-muted hover:text-brand-600"
                    >
                      <Image
                        src="/images/home/avatar-student.jpg"
                        alt=""
                        width={32}
                        height={32}
                        className="size-8 rounded-full object-cover"
                      />

                      <span>Student Dashboard</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
