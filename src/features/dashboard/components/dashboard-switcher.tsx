"use client";

import Link from "next/link";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { cn } from "@/lib/utils";
import { DASHBOARD_ROLE_CONFIG } from "../data/dashboard-navigation";

/** Header dropdown for switching between the three dashboard roles. */
export function DashboardSwitcher({ role }: { role: DashboardRole }) {
  const [open, setOpen] = useState(false);
  const current = DASHBOARD_ROLE_CONFIG[role];

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        className="hidden min-h-11 items-center gap-2 rounded-control border border-border bg-surface px-4 text-sm text-body transition-colors hover:border-brand-300 sm:flex"
      >
        <span className="text-muted">Switch dashboard</span>
        <span className="font-bold text-ink">{current.details.label}</span>
        <FiChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+0.5rem)] right-0 z-50 w-64 rounded-card border border-border bg-surface p-2 shadow-float"
        >
          {Object.entries(DASHBOARD_ROLE_CONFIG).map(([candidateRole, candidate]) => (
            <Link
              key={candidateRole}
              role="menuitem"
              href={ROUTES.dashboard(candidateRole as DashboardRole)}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between gap-3 rounded-control px-3 py-2.5 text-sm transition-colors hover:bg-brand-50",
                candidateRole === role ? "bg-brand-50 font-bold text-brand-600" : "text-body",
              )}
            >
              <span>{candidate.details.label}</span>
              {candidateRole === role ? <span className="text-xs">Current</span> : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
