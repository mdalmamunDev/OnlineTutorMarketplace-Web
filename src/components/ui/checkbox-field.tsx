import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CheckboxFieldProps {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** The clickable consent text. */
  children: ReactNode;
  error?: string;
  className?: string;
}

/**
 * Checkbox with an inline, multi-line label - the layout used for consent
 * copy. The native input is kept (rather than a custom div) so keyboard and
 * screen-reader behaviour comes for free.
 */
export function CheckboxField({
  id,
  checked,
  onCheckedChange,
  children,
  error,
  className,
}: CheckboxFieldProps): ReactNode {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onCheckedChange(event.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "mt-0.5 size-5 shrink-0 rounded-[4px] border accent-brand-500",
            error ? "border-danger" : "border-border-strong",
          )}
        />

        <label htmlFor={id} className="text-sm leading-relaxed text-body">
          {children}
        </label>
      </div>

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
