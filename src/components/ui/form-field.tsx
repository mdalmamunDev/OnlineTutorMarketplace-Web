import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  /** Must match the `id` of the control rendered inside. */
  id: string;
  label: string;
  /** Shown when there is no error. Hidden from assistive tech if an error exists. */
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Layout wrapper that binds a label, a control, and its hint/error message
 * together. Every form control in the app should live inside one of these.
 */
export function FormField({ id, label, hint, error, children, className }: FormFieldProps): ReactNode {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-body">
        {label}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Ids used to wire `aria-describedby` for a field. */
export function describedBy(id: string, hasError: boolean, hasHint: boolean): string | undefined {
  const ids = [hasError ? `${id}-error` : null, !hasError && hasHint ? `${id}-hint` : null].filter(
    (value): value is string => value !== null,
  );

  return ids.length > 0 ? ids.join(" ") : undefined;
}
