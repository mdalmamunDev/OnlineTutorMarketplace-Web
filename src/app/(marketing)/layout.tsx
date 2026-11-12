import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/layout";
import { HeaderAuthActions } from "@/features/auth";

/**
 * Chrome shared by every marketing page: sticky header, content, footer.
 *
 * The route group keeps this layout off the auth screens. Account CTAs in the
 * header read the client session so guests see Sign in / Sign up and signed-in
 * users keep the existing dashboard controls.
 */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader
        desktopActions={<HeaderAuthActions placement="desktop" />}
        mobileAccountItem={<HeaderAuthActions placement="mobile" />}
      />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </div>
  );
}
