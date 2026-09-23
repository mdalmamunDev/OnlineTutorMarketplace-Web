import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/layout";

/**
 * Chrome shared by every marketing page: sticky header, content, footer.
 *
 * The route group keeps this layout off the auth screens. Every page in here is
 * static - no data, no state, no client JavaScript.
 */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </div>
  );
}