import type { ComponentType, SVGProps } from "react";
import { IconType } from "react-icons";

/** A headline number in the marketplace stats strip. */
export interface MarketStat {
  value: string;
  label: string;
}

/** One card in the "How It Works" section. */
export interface HowItWorksStep {
  /** Number shown in the tinted tile, matching the mockup. */
  step: string;
  title: string;
  description: string;
}

/** One subject tile in "Explore Popular Categories". */
export interface PopularCategory {
  title: string;
  tutorCount: string;
  /** Subject artwork is not in the mockup, so each tile borrows an icon. */
  icon: IconType;
}