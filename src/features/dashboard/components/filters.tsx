import { cn } from "@/lib/utils";
import { useState } from "react";

interface FiltersProps {
  options?: string[];
}

export function Filters({ options }: FiltersProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="mt-8 flex w-fit max-w-full overflow-x-auto rounded-tile border border-border bg-surface" role="tablist" aria-label="Booking status">
      {(options || ['All', 'Upcoming', 'Past(12)', 'Cancelled(1)']).map((filter, index) => {
        const isActive = filter === activeFilter;

        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="student-bookings-list"
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "h-10 shrink-0 px-5 text-sm transition-colors first:rounded-l-[0.6875rem] last:rounded-r-[0.6875rem]",
              isActive ? "bg-brand-50 font-medium text-brand-600" : "text-muted hover:bg-surface-muted hover:text-ink",
            )}
          >
            {filter}
          </button>
        );
      })}
    </div>
  )
}