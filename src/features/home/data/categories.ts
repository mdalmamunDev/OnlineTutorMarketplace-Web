import {
  BiMath,
  BiAtom,
  BiWorld,
  BiClipboard,
  BiCodeAlt,
} from "react-icons/bi";

import type { PopularCategory } from "../types";

export const POPULAR_CATEGORIES: readonly PopularCategory[] = [
  {
    title: "Mathematics",
    tutorCount: "1,240 tutors",
    icon: BiMath,
  },
  {
    title: "Science",
    tutorCount: "980 tutors",
    icon: BiAtom,
  },
  {
    title: "Languages",
    tutorCount: "1,560 tutors",
    icon: BiWorld,
  },
  {
    title: "Test Prep (SAT, ACT, IELTS)",
    tutorCount: "2,100 tutors",
    icon: BiClipboard,
  },
  {
    title: "Computer Science",
    tutorCount: "740 tutors",
    icon: BiCodeAlt,
  },
];