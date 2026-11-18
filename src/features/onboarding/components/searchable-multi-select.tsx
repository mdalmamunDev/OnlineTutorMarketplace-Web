"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type UIEvent,
} from "react";
import { ChevronDownIcon } from "@/components/icons";
import { Spinner } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  CATALOG_PAGE_SIZE,
  fetchCatalogPage,
  type CatalogKind,
  type CatalogOption,
} from "../services/tutor-onboarding.service";

interface SearchableMultiSelectProps {
  kind: CatalogKind;
  label: string;
  selected: readonly CatalogOption[];
  onChange: (next: CatalogOption[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  error?: string;
}

const SEARCH_DEBOUNCE_MS = 300;

/**
 * Selected chips on top + server-search multiselect (`q`, `page`, `limit=20`)
 * with infinite scroll inside the dropdown.
 */
export function SearchableMultiSelect({
  kind,
  label,
  selected,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  error,
}: SearchableMultiSelectProps): ReactNode {
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const requestIdRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [options, setOptions] = useState<CatalogOption[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [query]);

  const loadPage = useCallback(
    async (nextPage: number, search: string, append: boolean) => {
      const requestId = ++requestIdRef.current;
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
        setListError(null);
      }

      const result = await fetchCatalogPage(kind, {
        q: search || undefined,
        page: nextPage,
        limit: CATALOG_PAGE_SIZE,
      });

      if (requestId !== requestIdRef.current) {
        return;
      }

      setLoading(false);
      setLoadingMore(false);

      if (!result.ok) {
        setListError(result.error.message);
        if (!append) {
          setOptions([]);
          setHasMore(false);
        }
        return;
      }

      setPage(result.data.page);
      setHasMore(result.data.hasMore);
      setOptions((current) => {
        if (!append) {
          return result.data.items;
        }
        const seen = new Set(current.map((item) => item.id));
        const merged = [...current];
        for (const item of result.data.items) {
          if (!seen.has(item.id)) {
            merged.push(item);
          }
        }
        return merged;
      });
    },
    [kind],
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    // Defer the fetch so loading setState is not synchronous in this effect.
    const timer = window.setTimeout(() => {
      void loadPage(1, debouncedQuery, false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [open, debouncedQuery, loadPage]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function toggleOption(option: CatalogOption) {
    const exists = selected.some((item) => item.id === option.id);
    onChange(
      exists
        ? selected.filter((item) => item.id !== option.id)
        : [...selected, option],
    );
  }

  function handleListScroll(event: UIEvent<HTMLUListElement>) {
    if (!hasMore || loading || loadingMore) {
      return;
    }

    const list = event.currentTarget;
    const remaining = list.scrollHeight - list.scrollTop - list.clientHeight;
    if (remaining < 48) {
      void loadPage(page + 1, debouncedQuery, true);
    }
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-base font-semibold text-ink">{label}</h2>

      {selected.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {selected.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => toggleOption(option)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-500 px-3 text-sm font-medium text-white transition-colors hover:bg-brand-600"
                aria-label={`Remove ${option.name}`}
              >
                <span>{option.name}</span>
                <span aria-hidden="true" className="text-base leading-none">
                  ×
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <div ref={rootRef} className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          onClick={() => setOpen((current) => !current)}
          className={cn(
            "flex h-12 w-full items-center justify-between gap-3 rounded-control border bg-surface px-4 text-left text-sm transition-colors",
            error ? "border-danger" : "border-border-strong",
            open ? "border-brand-500" : "hover:border-brand-300",
          )}
        >
          <span className={cn(selected.length > 0 ? "text-ink" : "text-muted")}>
            {selected.length > 0 ? `${selected.length} selected` : placeholder}
          </span>
          <ChevronDownIcon
            className={cn(
              "size-4 shrink-0 text-muted transition-transform",
              open ? "rotate-180" : null,
            )}
          />
        </button>

        {open ? (
          <div
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-control border border-border bg-surface shadow-card"
          >
            <div className="border-b border-border p-2">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                className="h-10 w-full rounded-control border border-border-strong bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-brand-500"
                autoFocus
              />
            </div>

            <ul onScroll={handleListScroll} className="max-h-56 overflow-y-auto p-1">
              {loading && options.length === 0 ? (
                <li className="flex items-center gap-2 px-3 py-3 text-sm text-muted">
                  <Spinner className="size-4" label="Loading options" />
                  Searching…
                </li>
              ) : null}

              {!loading && listError ? (
                <li className="px-3 py-3 text-sm text-danger">{listError}</li>
              ) : null}

              {!loading && !listError && options.length === 0 ? (
                <li className="px-3 py-3 text-sm text-muted">No matches.</li>
              ) : null}

              {options.map((option) => {
                const isSelected = selected.some((item) => item.id === option.id);
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => toggleOption(option)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-tile px-3 py-2.5 text-left text-sm transition-colors",
                        isSelected
                          ? "bg-brand-50 text-brand-800"
                          : "text-ink hover:bg-surface-muted",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded border text-[0.65rem] font-bold",
                          isSelected
                            ? "border-brand-500 bg-brand-500 text-white"
                            : "border-border-strong bg-surface",
                        )}
                      >
                        {isSelected ? "✓" : null}
                      </span>
                      <span className="min-w-0 flex-1">{option.name}</span>
                    </button>
                  </li>
                );
              })}

              {loadingMore ? (
                <li className="flex items-center justify-center gap-2 px-3 py-2 text-sm text-muted">
                  <Spinner className="size-4" label="Loading more" />
                  Loading more…
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </section>
  );
}
