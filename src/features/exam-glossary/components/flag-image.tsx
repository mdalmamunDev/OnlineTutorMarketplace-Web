import Image from "next/image";
import type { ReactNode } from "react";
import { FaGlobe } from "react-icons/fa";

interface FlagImageProps {
  src: string | null;
  alt: string;
  compact?: boolean;
  /** Renders a larger flag for the country heading. */
  large?: boolean;
}

/** Displays a bundled flag, or a globe for the non-country International category. */
export function FlagImage({
  src,
  alt,
  compact = false,
  large = false,
}: FlagImageProps): ReactNode {
  const dimensions = large ? "h-10 w-10" : compact ? "h-4 w-6" : "h-6 w-9";
  const iconSize = large ? "size-5" : compact ? "size-3" : "size-4";

  return (
    <span
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.25rem] border border-border bg-white shadow-sm ${dimensions}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={large ? 40 : compact ? 24 : 36}
          height={large ? 40 : compact ? 16 : 24}
          unoptimized
          className="size-full object-contain"
        />
      ) : (
        <FaGlobe aria-hidden="true" className={`${iconSize} text-brand-500`} />
      )}
    </span>
  );
}