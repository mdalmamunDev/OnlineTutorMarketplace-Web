import type { ReactNode } from "react";

export interface DirectorySortOption {
  value: string;
  label: string;
}

export interface DirectoryResultsToolbarProps {
  isLoading: boolean;
  totalCount: number;
  /** Singular label, e.g. "tutor". */
  entityLabel: string;
  /** Plural label, e.g. "tutors". */
  entityLabelPlural: string;
  sortBy: string;
  sortOptions: readonly DirectorySortOption[];
  onSortChange: (nextSortBy: string) => void;
}

/**
 * Shared "N found" status + sort select for directory list pages.
 */
export function DirectoryResultsToolbar({
  isLoading,
  totalCount,
  entityLabel,
  entityLabelPlural,
  sortBy,
  sortOptions,
  onSortChange,
}: DirectoryResultsToolbarProps): ReactNode {
  const foundLabel = totalCount === 1 ? entityLabel : entityLabelPlural;

  return (
    <div className="mt-6 flex items-center justify-between gap-4">
      <p className="text-[1.375rem] font-medium text-ink" role="status">
        {isLoading ? `Searching ${entityLabelPlural}…` : `${totalCount} ${foundLabel} found`}
      </p>
      <label className="hidden items-center gap-2 rounded-control border border-border bg-surface px-4 py-2 text-sm text-body sm:flex">
        <span className="text-muted">Sort by:</span>
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className="bg-transparent font-bold text-ink focus:outline-none"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
