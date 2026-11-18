"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MenuIcon } from "@/components/icons";
import { appConfig, PRIMARY_NAV, ROUTES } from "@/config";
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

interface SiteHeaderProps {
  /**
   * Right-side account controls for desktop / tablet (sign-in buttons or the
   * logged-in avatar cluster). Provided by the marketing layout so this file
   * never imports from `features/`.
   */
  desktopActions?: ReactNode;
  /**
   * Extra mobile-menu rows for account actions (sign-in links or dashboard).
   * Rendered after the primary nav items inside the disclosure panel.
   */
  mobileAccountItem?: ReactNode;
}

/**
 * Responsive marketing site header.
 *
 * Desktop:
 * - Logo
 * - Center navigation
 * - Account actions (slot)
 *
 * Mobile / Tablet:
 * - Logo
 * - Account actions when space allows
 * - Menu button
 */
export function SiteHeader({ desktopActions, mobileAccountItem }: SiteHeaderProps = {}): ReactNode {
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
        <Link href={ROUTES.home} aria-label={appConfig.name} className="min-w-0 shrink-0">
          <LogoLg priority className="w-[6.5rem] sm:w-[7.5rem] lg:w-[10rem]" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-5 text-sm text-body xl:gap-7 xl:text-[0.9375rem]">
            {PRIMARY_NAV.map((item) => {
              const href = typeof item.href === "string" ? item.href : item.href.pathname;

              const isActive = isActiveRoute(href, pathname);

              return (
                <li key={item.label} className="shrink-0">
                  <Link
                    href={item.href}
                    className={cn(
                      "whitespace-nowrap transition-colors hover:text-brand-600",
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

        {/* Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-0 lg:gap-4">
          {desktopActions}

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
              <nav aria-label="Mobile" className="flex flex-col">
                <ul className="flex flex-col">
                  {/* The logo returns home on every screen, but this menu has no
                      logo in it, so Home is listed explicitly. Build one keyed
                      array so Home is never an unkeyed sibling of `.map()`. */}
                  {[
                    <li key="mobile-nav-home">
                      <Link
                        href={ROUTES.home}
                        className={cn(
                          "block rounded-control",
                          "px-3 py-2.5 sm:py-3",
                          "text-sm sm:text-base",
                          "transition-colors",
                          "hover:bg-surface-muted hover:text-brand-600",
                          pathname === ROUTES.home ? "font-semibold text-brand-600" : "text-body",
                        )}
                      >
                        Home
                      </Link>
                    </li>,
                    ...PRIMARY_NAV.map((item) => {
                      const href = typeof item.href === "string" ? item.href : item.href.pathname;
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
                              isActive ? "font-semibold text-brand-600" : "text-body",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    }),
                  ]}
                </ul>

                {mobileAccountItem ? (
                  <ul className="flex flex-col">{mobileAccountItem}</ul>
                ) : null}
              </nav>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
