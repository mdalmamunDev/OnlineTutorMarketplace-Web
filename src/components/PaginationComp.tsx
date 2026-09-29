"use client";

import { Pagination } from "antd";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

interface UrlPaginationProps {
  /** Total number of items across all pages */
  total: number;
  /** Items per page (default: 10) */
  pageSize?: number;
  /** Query param name for the page (default: "page") */
  pageParam?: string;
  /** Query param name for page size (default: "pageSize") */
  pageSizeParam?: string;
  /** Show the page-size changer (default: true) */
  showSizeChanger?: boolean;
  /** Extra class names */
  className?: string;
  /** Scroll to top on page change (default: true) */
  scrollToTop?: boolean;
}

export function PaginationComp({
  total,
  pageSize = 10,
  pageParam = "page",
  pageSizeParam = "pageSize",
  showSizeChanger = true,
  className,
  scrollToTop = true,
}: UrlPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const current = Number(searchParams.get(pageParam) ?? 1);
  const size = Number(searchParams.get(pageSizeParam) ?? pageSize);

  const handleChange = useCallback(
    (page: number, newPageSize: number) => {
      const params = new URLSearchParams(searchParams.toString());

      // Update or remove page param
      if (page <= 1) params.delete(pageParam);
      else params.set(pageParam, String(page));

      // Update or remove pageSize param
      if (newPageSize === pageSize) params.delete(pageSizeParam);
      else params.set(pageSizeParam, String(newPageSize));

      const qs = params.toString();
      startTransition(() => {
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: scrollToTop });
      });
    },
    [router, pathname, searchParams, pageParam, pageSizeParam, pageSize, scrollToTop]
  );

  if (total <= 0) return null;

  return (
    <div className={className ?? "mt-8 flex justify-center"}>
      <Pagination
        current={current}
        total={total}
        pageSize={size}
        onChange={handleChange}
        showSizeChanger={showSizeChanger}
        disabled={isPending}
      />
    </div>
  );
}