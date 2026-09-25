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
export const GLOSSARY_COUNTRY_ENTRIES: Readonly<
  Record<string, readonly GlossaryEntry[]>
> = {
  Nigeria: [
    {
      id: "waec-nigeria",
      acronym: "WAEC",
      name: "West African Examinations Council",
      country: "Nigeria",
      countryValue: "Nigeria",
      flagSrc: `${FLAG_PATH}/nigeria.svg`,
      level: "Secondary School Examination",
      summary:
        "Understand WAEC subjects, examination rules, grading, and practical preparation strategies.",
      countries: ["Nigeria", "Ghana", "Sierra Leone", "The Gambia", "Liberia"],
      description:
        "WAEC is an examination system used across several West African countries to certify students completing secondary education. It is administered by the West African Examinations Council and is a requirement for university admission in participating countries.",
      subjects: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics"],
    },
    {
      id: "jamb",
      acronym: "JAMB",
      name: "Joint Admissions and Matriculation Board",
      country: "Nigeria",
      countryValue: "Nigeria",
      flagSrc: `${FLAG_PATH}/nigeria.svg`,
      level: "University Admission Exam",
      summary:
        "Learn about JAMB subjects, eligibility, preparation, and what to expect on exam day.",
      countries: ["Nigeria"],
      description:
        "JAMB is Nigeria's university admission examination. It assesses candidates' readiness for higher education and is used by participating universities as part of the admissions process.",
      subjects: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology"],
    },
    {
      id: "neco",
      acronym: "NECO",
      name: "National Examinations Council",
      country: "Nigeria",
      countryValue: "Nigeria",
      flagSrc: `${FLAG_PATH}/nigeria.svg`,
      level: "Secondary School Examination",
      summary:
        "Explore the NECO format, subject combination, grading, and effective revision planning.",
      countries: ["Nigeria"],
      description:
        "NECO is an examination taken by students in Nigeria at the end of secondary school. It provides certification and supports university and polytechnic admission applications.",
      subjects: ["English Language", "Mathematics", "Biology", "Chemistry", "Physics", "Government"],
    },
  ],
} as const;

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
    countries: ["United States"],
    description:
      "The SAT is a college admission exam used by universities in the United States and internationally. It measures academic readiness in reading, writing, and mathematics.",
    subjects: ["Reading", "Writing", "Mathematics"],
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
    countries: ["Nepal"],
    description:
      "The Secondary Education Examination is taken at the end of grade 12 in Nepal. It evaluates students' subject knowledge and supports applications to higher education.",
    subjects: ["English", "Mathematics", "Science", "Social Studies"],
  },
  {
    id: "waec",
    acronym: "WAEC",
    name: "West African Examinations Council",
    country: "West Africa",
    countryValue: "West Africa",
    flagSrc: `${FLAG_PATH}/west-africa.png`,
    level: "Secondary School Examination",
    summary:
      "Explore WAEC subjects, examination rules, grading, and the best ways to prepare across the school year.",
    countries: ["Nigeria", "Ghana", "Sierra Leone", "The Gambia", "Liberia"],
    description:
      "WAEC is an examination system used across several West African countries to certify students completing secondary education. It is administered by the West African Examinations Council and is a requirement for university admission in participating countries.",
    subjects: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics"],
  },
  {
    id: "wassce",
    acronym: "WASSCE",
    name: "West African Senior School Certificate Examination",
    country: "West Africa",
    countryValue: "West Africa",
    flagSrc: `${FLAG_PATH}/west-africa.png`,
    level: "Secondary School Examination",
    summary:
      "See how WASSCE is structured and which study strategies can help students work toward their best result.",
    countries: ["Ghana", "Liberia", "Sierra Leone", "The Gambia"],
    description:
      "WASSCE is the public examination taken by secondary school students in Ghana and other West African countries. It awards grades that support university and further education applications.",
    subjects: ["Mathematics", "English Language", "Biology", "Chemistry", "Physics"],
  },
] as const;

/** Every exam entry that has a public detail page. */
export const GLOSSARY_DETAIL_ENTRIES: readonly GlossaryEntry[] = [
  ...GLOSSARY_ENTRIES,
  ...GLOSSARY_COUNTRY_ENTRIES.Nigeria,
] as const;

/** Looks up an exam by its URL slug. */
export function getGlossaryEntry(slug: string): GlossaryEntry | undefined {
  return GLOSSARY_DETAIL_ENTRIES.find((entry) => entry.id === slug);
}

/** Every exam slug `generateStaticParams` should prerender. */
export function getGlossaryEntrySlugs(): string[] {
  return GLOSSARY_DETAIL_ENTRIES.map((entry) => entry.id);
}
