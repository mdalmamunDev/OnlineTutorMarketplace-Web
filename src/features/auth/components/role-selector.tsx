import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { IconBadge } from "@/components/ui";
import { ROUTES } from "@/config";
import { ROLE_OPTIONS } from "../data/role-options";
import { serializeUserRoles } from "../lib/role";

/**
 * Signup paths from the product role model.
 *
 * A Server Component on purpose: each option is a link, so there is no client
 * state and no JavaScript shipped for this screen. The choice travels to the
 * sign-up form in the `role` query parameter.
 */
export function RoleSelector(): ReactNode {
  return (
    <ul className="flex flex-col gap-3">
      {ROLE_OPTIONS.map((option) => (
        <li key={option.id}>
          <Link
            href={{
              pathname: ROUTES.register,
              query: { role: serializeUserRoles(option.roles) },
            }}
            className="group flex items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-brand-200 hover:bg-brand-50/50 sm:gap-5 sm:p-5"
          >
            <IconBadge>{option.glyph}</IconBadge>

            <span className="flex min-w-0 flex-col gap-1">
              <span className="font-display text-lg font-medium text-ink">
                {option.title}
              </span>
              <span className="text-sm leading-relaxed text-muted">
                {option.description}
              </span>
            </span>

            <ArrowRightIcon className="ml-auto size-5 shrink-0 text-brand-500 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
