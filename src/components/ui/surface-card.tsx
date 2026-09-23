import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * The white, bordered container every auth screen sits inside.
 * Width is decided by the caller so each screen can size its own card.
 */
export function SurfaceCard({ children, className }: SurfaceCardProps): ReactNode {
  return (
    <div className={cn("w-full rounded-card border border-border bg-surface shadow-card", className)}>
      {children}
    </div>
  );
}

interface IconBadgeProps {
  children: ReactNode;
  className?: string;
}

/**
 * Tinted square that holds a role glyph or icon.
 * Content is decorative - the adjacent text carries the meaning.
 */
export function IconBadge({ children, className }: IconBadgeProps): ReactNode {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-tile bg-brand-50 text-2xl leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}
