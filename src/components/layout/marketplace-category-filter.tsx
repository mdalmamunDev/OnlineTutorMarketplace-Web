import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarketplaceCategory {
  label: string;
  count: number;
  /** Destination when the chip is clicked. */
  href: string;
  active?: boolean;
}

interface MarketplaceCategoryFilterProps {
  categories: readonly MarketplaceCategory[];
}

/** Cross-directory marketplace chips (Tutors / Schools / Test Centers / …). */
export function MarketplaceCategoryFilter({
  categories,
}: MarketplaceCategoryFilterProps): ReactNode {
  return (
    <nav aria-label="Marketplace categories" className="mt-5 flex flex-wrap items-center gap-2">
      {categories.map((category) => (
        <Link
          key={category.label}
          href={category.href}
          aria-current={category.active ? "true" : undefined}
          className={cn(
            "flex h-10 shrink-0 items-center gap-1.5 rounded-control border px-4 text-sm transition-colors",
            category.active
              ? "border-brand-200 bg-brand-50 font-semibold text-brand-600"
              : "border-border bg-surface font-medium text-muted hover:border-border-strong hover:text-ink",
          )}
        >
          {category.label}{" "}
          <span className={category.active ? "text-brand-600" : "text-muted"}>
            ({category.count})
          </span>
        </Link>
      ))}
    </nav>
  );
}
