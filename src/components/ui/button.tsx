import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Visual emphasis of a button. */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

/**
 * Control height. `sm` is the compact pill the service rows use, `md` the form
 * default and `lg` matches the mockups (48px).
 */
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700",
  secondary: "border border-border-strong bg-surface text-ink hover:bg-surface-muted",
  /** Brand-outlined pill - the "Message Tutor" action on a tutor profile. */
  outline: "border border-brand-500 bg-surface text-brand-600 hover:bg-brand-50",
  ghost: "text-brand-600 hover:bg-brand-50 hover:text-brand-700",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

/**
 * Shared class recipe for button-like elements.
 *
 * Use this when you need button styling on a different element - most commonly
 * `next/link`, which cannot render a `<button>`:
 *
 * @example
 * <Link href={ROUTES.register} className={buttonStyles({ className: "w-full" })}>
 *   Create account
 * </Link>
 */
export function buttonStyles({ variant = "primary", size = "lg", className }: ButtonStyleOptions = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Primary action control.
 *
 * `type` defaults to `button` so a button inside a form never submits by
 * accident; opt in with `type="submit"` where intended.
 */
export function Button({ variant, size, className, type = "button", ...props }: ButtonProps): ReactNode {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />;
}
