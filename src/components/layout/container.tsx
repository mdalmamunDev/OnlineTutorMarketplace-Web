import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /**
   * `default` for forms and auth screens, `wide` for data-dense screens and
   * `landing` for marketing pages - the mockups use a 1280px rail with 80px
   * gutters at a 1440px viewport.
   */
  size?: "default" | "wide" | "landing";
}

const SIZES = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
  landing: "max-w-[90rem] lg:px-10 xl:px-20",
} as const;

/** Horizontal page gutter. Every page-level section should sit inside one. */
export function Container({ children, className, size = "default" }: ContainerProps): ReactNode {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZES[size], className)}>{children}</div>
  );
}