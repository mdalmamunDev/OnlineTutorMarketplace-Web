import type { GlossaryCountry, GlossaryEntry } from "../types";

/** Static editorial content transcribed from the approved glossary mockup. */
export const GLOSSARY_COUNTRIES: readonly GlossaryCountry[] = [
  { name: "Nigeria", count: 12, filter: "Nigeria" },
  { name: "United States", count: 8, filter: "United States" },
  { name: "United Kingdom", count: 6, filter: "United Kingdom" },
  { name: "Ghana", count: 5, filter: "Ghana" },
  { name: "India", count: 7, filter: "India" },
  { name: "Kenya", count: 4, filter: "Kenya" },
  { name: "Canada", count: 5, filter: "Canada" },
  { name: "International", count: 9, filter: "International" },
] as const;

export const GLOSSARY_ENTRIES: readonly GlossaryEntry[] = [
  {
    id: "sat",
    acronym: "SAT",
    name: "Scholastic Assessment Test",
    country: "United States",
    countryValue: "United States",
    level: "College Admission",
    summary:
      "Learn about the SAT sections, scoring system, and a practical preparation plan.",
  },
  {
    id: "see",
    acronym: "SEE",
    name: "Secondary Education Examination",
    country: "Nepal",
    countryValue: "Nepal",
    level: "Secondary School",
    summary:
      "Understand the SEE format, subject combination, and what students should revise before the exam.",
  },
  {
    id: "waec",
    acronym: "WAEC",
    name: "West African Examinations Council",
    country: "West Africa",
    countryValue: "West Africa",
    level: "Secondary School",
    summary:
      "Explore WAEC subjects, examination rules, grading, and the best ways to prepare across the school year.",
  },
  {
    id: "wassce",
    acronym: "WASSCE",
    name: "West African Senior School Certificate Examination",
    country: "West Africa",
    countryValue: "West Africa",
    level: "Secondary School",
    summary:
      "See how WASSCE is structured and which study strategies can help students work toward their best result.",
  },
] as const;
