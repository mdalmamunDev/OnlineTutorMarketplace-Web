import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";

interface ActivityCardProps {
  title: string;
  items: readonly string[];
}

export function ActivityCard({ title, items }: ActivityCardProps) {
  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-card">
      <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-body">
            <span className="size-2.5 shrink-0 rounded-full bg-brand-500" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface SummaryCardProps {
  label: string;
  value: string;
  detail: string;
  tone: "brand" | "amber" | "green";
}

export function SummaryCard({ label, value, detail, tone }: SummaryCardProps) {
  const styles = {
    brand: "bg-brand-50 text-brand-600",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-success-soft text-success",
  }[tone];

  return (
    <div className="rounded-card border border-border bg-surface p-5 shadow-card">
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-3xl font-bold text-ink">{value}</p>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles}`}>{detail}</span>
      </div>
    </div>
  );
}

export function ContinueLearningButton() {
  return (
    <Link href={ROUTES.dashboardSection("student", "my-learning")} className={buttonStyles({ size: "md" })}>
      Resume course
      <FiArrowRight className="size-4" />
    </Link>
  );
}
