import Image from "next/image";
import type { ReactNode } from "react";
import { appConfig } from "@/config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Set on the first logo of a page so the image is not lazy-loaded. */
  priority?: boolean;
}

/**
 * Brand lockup. The asset (and its intrinsic size) is declared once in
 * `appConfig.logo`, so swapping the artwork only touches `src/config`.
 */
export function Logo({ className, priority = false }: LogoProps): ReactNode {
  return (
    <Image
      src={appConfig.logo.src}
      alt={appConfig.logo.alt}
      width={appConfig.logo.width}
      height={appConfig.logo.height}
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}

export function LogoLg({ className, priority = false }: LogoProps): ReactNode {
  return (
    <Image
      src={appConfig.logoLg.src}
      alt={appConfig.logoLg.alt}
      width={appConfig.logoLg.width}
      height={appConfig.logoLg.height}
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}
