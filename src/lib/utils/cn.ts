/** A conditionally applied class name. Falsy values are ignored. */
export type ClassValue = string | number | null | undefined | false | ClassValue[];

function collect(value: ClassValue, out: string[]): void {
  if (!value) {
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collect(item, out);
    }
    return;
  }

  out.push(String(value));
}

/**
 * Joins class names, dropping falsy entries.
 *
 * Intentionally dependency-free: it only concatenates. Conflicting Tailwind
 * utilities are resolved by ordering (later classes win in the CSS cascade).
 * Introduce `tailwind-merge` only if a real conflict shows up.
 *
 * @example cn("px-4", isActive && "bg-brand-500", ["text-white"])
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  for (const input of inputs) {
    collect(input, out);
  }

  return out.join(" ");
}
