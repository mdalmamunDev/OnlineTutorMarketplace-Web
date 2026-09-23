import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  /** Renders the error styling and sets `aria-invalid`. */
  invalid?: boolean;
  /** Ids of the elements describing this input (`FormField` provides the ids). */
  describedById?: string;
  className?: string;
}

/**
 * Single-line text control used by every form in the app.
 *
 * Focus styling is inherited from the global `:focus-visible` rule in
 * `globals.css`, so the keyboard ring stays consistent everywhere.
 */
export function TextInput({ id, invalid, describedById, className, ...props }: TextInputProps): ReactNode {
  return (
    <input
      id={id}
      aria-invalid={invalid || undefined}
      aria-describedby={describedById}
      className={cn(
        "h-13 w-full rounded-control border bg-surface px-4 text-base text-ink transition-colors",
        "placeholder:text-muted/70 focus:border-brand-500 disabled:cursor-not-allowed disabled:bg-surface-muted",
        invalid ? "border-danger" : "border-border-strong",
        className,
      )}
      {...props}
    />
  );
}
