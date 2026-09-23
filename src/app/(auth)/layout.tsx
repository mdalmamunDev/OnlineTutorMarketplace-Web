import type { ReactNode } from "react";

/**
 * Shell for every authentication screen.
 *
 * The card itself is rendered by each page (`AuthCard`) because screens differ
 * in width; this layout only owns the positioning and page spacing.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      {children}
    </main>
  );
}
