import type { ReactNode } from "react";
import {
  SCHOOL_ANALYTICS_MONTHLY_VIEWS,
  SCHOOL_ANALYTICS_STATS,
  type SchoolAnalyticsMonth,
  type SchoolAnalyticsStat,
} from "../data/school-analytics";

/**
 * Analytics screen, implemented from `docs/design/school-dashboard/analytics.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; this adds the three headline metric cards and the six-month profile
 * views bar chart.
 */
export function SchoolAnalytics(): ReactNode {
  return (
    <section aria-labelledby="school-analytics-title">
      <h1 id="school-analytics-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        Analytics
      </h1>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {SCHOOL_ANALYTICS_STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </ul>

      <section
        aria-labelledby="school-analytics-views-title"
        className="mt-6 rounded-feature border border-border bg-surface px-5 py-5 shadow-card sm:px-7 sm:py-6"
      >
        <h2 id="school-analytics-views-title" className="text-[0.9375rem] font-semibold text-ink">
          Profile Views — Last 6 Months
        </h2>

        <MonthlyViewsChart />
      </section>
    </section>
  );
}

function StatCard({ stat }: { stat: SchoolAnalyticsStat }): ReactNode {
  return (
    <li className="flex min-h-[6.5625rem] flex-col justify-center gap-2.5 rounded-card border border-border bg-surface px-5 py-5 shadow-card">
      <p className="flex items-center gap-2.5">
        <span className="font-display text-[1.625rem] leading-none font-bold tracking-tight text-ink">
          {stat.value}
        </span>
        <span className="text-xs font-semibold text-brand-500">
          <span className="sr-only">{stat.trend === "up" ? "Up" : "Down"}: </span>
          {stat.change}
        </span>
      </p>
      <p className="text-[0.8125rem] text-muted">{stat.label}</p>
    </li>
  );
}

function MonthlyViewsChart(): ReactNode {
  const peak = Math.max(...SCHOOL_ANALYTICS_MONTHLY_VIEWS.map((month) => month.views));

  return (
    <ul className="mt-4 flex gap-4">
      {SCHOOL_ANALYTICS_MONTHLY_VIEWS.map((month) => (
        <MonthBar key={month.id} month={month} peak={peak} />
      ))}
    </ul>
  );
}

function MonthBar({ month, peak }: { month: SchoolAnalyticsMonth; peak: number }): ReactNode {
  return (
    <li className="flex flex-1 flex-col gap-2">
      {/* Fixed-height track so every bar is scaled against the same baseline. */}
      <div className="flex h-[8.4375rem] items-end">
        <div
          aria-hidden="true"
          style={{ height: `${((month.views / peak) * 100).toFixed(1)}%` }}
          className="w-full rounded-[0.375rem] bg-linear-to-r from-brand-500 to-brand-150 opacity-80"
        />
      </div>

      <p className="text-center text-[0.8125rem] text-muted">
        <span aria-hidden="true">{month.label}</span>
        <span className="sr-only">
          {month.label}: {month.views.toLocaleString("en-US")} profile views
        </span>
      </p>
    </li>
  );
}