import Image from "next/image";
import type { ReactNode } from "react";
import { FaGlobe } from "react-icons/fa";

interface FlagImageProps {
  src: string | null;
  alt: string;
  compact?: boolean;
}

/** Displays a bundled flag, or a globe for the non-country International category. */
export function FlagImage({ src, alt, compact = false }: FlagImageProps): ReactNode {
  return (
    <span
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.25rem] border border-border bg-white shadow-sm ${
        compact ? "h-4 w-6" : "h-6 w-9"
      }`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={compact ? 24 : 36}
          height={compact ? 16 : 24}
          unoptimized
          className="size-full object-contain"
        />
      ) : (
        <FaGlobe aria-hidden="true" className={compact ? "size-3 text-brand-500" : "size-4 text-brand-500"} />
      )}
    </span>
  );
}
