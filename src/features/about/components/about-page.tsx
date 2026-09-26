import type { ReactNode } from "react";
import { DocumentPage } from "@/components/layout";
import { ABOUT_SECTIONS } from "../data/about";

/**
 * `/about` - who the marketplace is for and why it exists.
 *
 * The same layout as the legal pages, minus the numbering and the "last updated"
 * line, so the three long-form marketing screens stay visually consistent.
 */
export function AboutPage(): ReactNode {
  return <DocumentPage title="About Us" sections={ABOUT_SECTIONS} />;
}
