import {
  CalculatorIcon,
  ClipboardCheckIcon,
  CodeIcon,
  FlaskIcon,
  GlobeIcon,
} from "@/components/icons";
import type { PopularCategory } from "../types";

/**
 * Subject tiles from the mockup.
 *
 * The artwork only ships placeholder squares for these tiles, so each one
 * borrows a subject icon from the shared set. Tutor counts are mockup figures,
 * not live data.
 */
export const POPULAR_CATEGORIES: readonly PopularCategory[] = [
  { title: "Mathematics", tutorCount: "1,240 tutors", icon: CalculatorIcon },
  { title: "Science", tutorCount: "980 tutors", icon: FlaskIcon },
  { title: "Languages", tutorCount: "1,560 tutors", icon: GlobeIcon },
  { title: "Test Prep (SAT, ACT, IELTS)", tutorCount: "2,100 tutors", icon: ClipboardCheckIcon },
  { title: "Computer Science", tutorCount: "740 tutors", icon: CodeIcon },
];