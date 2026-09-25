import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES, type DashboardRole } from "@/config";
import { buttonStyles } from "@/components/ui";

interface DashboardPlaceholderProps {
  role: DashboardRole;
  title: string;
  description: string;
}

/** Shared dashboard destination for pages that will be designed in a later task. */
export function DashboardPlaceholder({
  role,
  title,
  description,
}: DashboardPlaceholderProps): ReactNode {
  return (
    <section className="flex min-h-[28rem] flex-col items-center justify-center rounded-feature border border-border bg-surface px-6 py-16 text-center shadow-card">
      <p className="text-sm font-bold tracking-[0.12em] text-brand-600 uppercase">Coming soon</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-ink">{title}</h1>
      <p className="mt-3 max-w-lg leading-relaxed text-muted">{description}</p>
      <Link href={ROUTES.dashboard(role)} className={buttonStyles({ size: "md", className: "mt-7" })}>
        Back to dashboard
      </Link>
    </section>
  );
}
