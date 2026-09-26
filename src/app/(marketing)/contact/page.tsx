import type { Metadata } from "next";
import { appConfig } from "@/config";
import { ContactPage } from "@/features/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about " + appConfig.name + "? Send our team a message or reach out via live chat and email.",
};

/**
 * Route: `/contact` - Get in Touch.
 *
 * Static marketing screen matching `docs/contuct-us.svg`.
 */
export default function Page() {
  return <ContactPage />;
}
