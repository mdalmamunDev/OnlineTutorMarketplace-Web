/**
 * Metrics behind the test-center dashboard's "Analytics" screen, taken from
 * `docs/design/school-dashboard/analytics.svg`.
 *
 * The numbers are static mock data until a reporting API exists; they match
 * the design comp so the screen matches the approved comp pixel for pixel.
 */

/** Direction a metric moved against the previous period. */
export type SchoolAnalyticsTrend = "up" | "down";

export interface SchoolAnalyticsStat {
  id: string;
  /** Headline figure, already formatted for display ("8,240", "18%", "3.2 hrs"). */
  value: string;
  /** Signed change against the previous period, e.g. "+12%" or "-0.5h". */
  change: string;
  /** Whether the metric moved up or down, so the sign is not read on its own. */
  trend: SchoolAnalyticsTrend;
  label: string;
}

export interface SchoolAnalyticsMonth {
  id: string;
  /** Short month label printed under the bar. */
  label: string;
  /** Profile views recorded in that month; bars scale against the best month. */
  views: number;
}

export const SCHOOL_ANALYTICS_STATS: readonly SchoolAnalyticsStat[] = [
  {
    id: "profile-views",
    value: "8,240",
    change: "+12%",
    trend: "up",
    label: "Profile Views (30d)",
  },
  {
    id: "inquiry-conversion",
    value: "18%",
    change: "+3%",
    trend: "up",
    label: "Inquiry Conversion",
  },
  {
    id: "response-time",
    value: "3.2 hrs",
    change: "-0.5h",
    trend: "down",
    label: "Avg. Response Time",
  },
];

/**
 * Bars behind the "Profile Views — Last 6 Months" chart. The counts are picked
 * to reproduce the bar proportions in the mockup: August is the tallest month
 * and June the shortest.
 */
export const SCHOOL_ANALYTICS_MONTHLY_VIEWS: readonly SchoolAnalyticsMonth[] = [
  { id: "mar", label: "Mar", views: 1080 },
  { id: "apr", label: "Apr", views: 1800 },
  { id: "may", label: "May", views: 1500 },
  { id: "jun", label: "Jun", views: 740 },
  { id: "jul", label: "Jul", views: 2000 },
  { id: "aug", label: "Aug", views: 2700 },
];