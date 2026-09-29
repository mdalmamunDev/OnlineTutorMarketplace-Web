import type { ReactNode } from "react";
import { SurfaceCard } from "@/components/ui";
import { cn } from "@/lib/utils";
import { LogoLg } from "@/components/ui/logo";

type AuthCardVariant = "form" | "wide";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  /** Text or links shown under the card content. */
  footer?: ReactNode;
  /** `form` for single-column forms, `wide` for the role chooser. */
  variant?: AuthCardVariant;
  children: ReactNode;
}

/**
 * The card every auth screen sits in: brand lockup, headline, content, footer.
 *
 * Widths come from the mockups - 416px for forms, 640px for the role chooser -
 * and the headline scales with the variant so the two screens stay balanced.
 */
export function AuthCard({
  title,
  subtitle,
  footer,
  variant = "form",
  children,
}: AuthCardProps): ReactNode {
  const isWide = variant === "wide";

  return (
    <SurfaceCard
      className={cn(
        "px-6 py-8 sm:px-10 sm:py-10",
        isWide ? "max-w-[40rem] sm:px-14 sm:py-12" : "max-w-[26rem]",
      )}
    >
      <header className="flex flex-col items-center gap-6 text-center">
        <LogoLg priority />

        <div className="flex flex-col gap-3">
          <h1
            className={cn(
              "font-display font-bold tracking-tight text-balance text-ink",
              isWide ? "text-[1.75rem] leading-tight sm:text-[2.25rem]" : "text-3xl leading-tight",
            )}
          >
            {title}
          </h1>

          {subtitle ? (
            <p className="text-base leading-relaxed text-balance text-muted">{subtitle}</p>
          ) : null}
        </div>
      </header>

      <div className="mt-8">{children}</div>

      {footer ? <div className="mt-8 text-center text-sm text-muted">{footer}</div> : null}
    </SurfaceCard>
  );
}
