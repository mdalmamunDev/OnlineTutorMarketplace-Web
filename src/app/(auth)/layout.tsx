import Link from "next/link";
import type { ReactNode } from "react";
import { RequireGuest } from "@/features/auth";

/**
 * Shell for every authentication screen.
 *
 * The card itself is rendered by each page (`AuthCard`) because screens differ
 * in width; this layout only owns the positioning and page spacing.
 * Signed-in visitors are redirected away before the form can render.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <RequireGuest>
      <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/"
          className="absolute left-4 top-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:left-6 sm:top-6"
        >
          ← Back to home
        </Link>

        {children}
      </main>
    </RequireGuest>
  );
}