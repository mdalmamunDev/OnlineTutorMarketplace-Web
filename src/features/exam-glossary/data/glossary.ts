import type { GlossaryCountry, GlossaryEntry } from "../types";

const FLAG_PATH = "/images/exam-glossary/flags";

/** Static editorial content transcribed from the approved glossary mockup. */
export const GLOSSARY_COUNTRIES: readonly GlossaryCountry[] = [
  { name: "Nigeria", count: 12, filter: "Nigeria", flagSrc: `${FLAG_PATH}/nigeria.svg` },
  {
    name: "United States",
    count: 8,
    filter: "United States",
    flagSrc: `${FLAG_PATH}/united-states.svg`,
  },
  {
    name: "United Kingdom",
    count: 6,
    filter: "United Kingdom",
    flagSrc: `${FLAG_PATH}/united-kingdom.svg`,
  },
  { name: "Ghana", count: 5, filter: "Ghana", flagSrc: `${FLAG_PATH}/ghana.svg` },
  { name: "India", count: 7, filter: "India", flagSrc: `${FLAG_PATH}/india.svg` },
  { name: "Kenya", count: 4, filter: "Kenya", flagSrc: `${FLAG_PATH}/kenya.svg` },
  { name: "Canada", count: 5, filter: "Canada", flagSrc: `${FLAG_PATH}/canada.svg` },
  { name: "International", count: 9, filter: "International", flagSrc: null },
] as const;

export const GLOSSARY_ENTRIES: readonly GlossaryEntry[] = [
  {
    id: "sat",
    acronym: "SAT",
    name: "Scholastic Assessment Test",
    country: "United States",
    countryValue: "United States",
    flagSrc: `${FLAG_PATH}/united-states.svg`,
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
    flagSrc: `${FLAG_PATH}/nepal.svg`,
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
    flagSrc: `${FLAG_PATH}/west-africa.png`,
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
    flagSrc: `${FLAG_PATH}/west-africa.png`,
    level: "Secondary School",
    summary:
      "See how WASSCE is structured and which study strategies can help students work toward their best result.",
  },
] as const;
