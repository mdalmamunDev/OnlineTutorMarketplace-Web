import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** `default` for marketing content, `wide` for data-dense screens. */
  size?: "default" | "wide";
}

const SIZES = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

/** Horizontal page gutter. Every page-level section should sit inside one. */
export function Container({ children, className, size = "default" }: ContainerProps): ReactNode {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZES[size], className)}>{children}</div>
  );
}
