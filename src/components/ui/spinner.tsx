import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpinnerProps {
  className?: string;
  /** Announced to screen readers while the operation is in flight. */
  label?: string;
}

/** Small inline activity indicator used inside buttons and loading views. */
export function Spinner({ className, label = "Loading" }: SpinnerProps): ReactNode {
  return (
    <span role="status" className="inline-flex items-center gap-2">
      <svg
        className={cn("size-4 animate-spin", className)}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.25" strokeWidth="4" />
        <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
