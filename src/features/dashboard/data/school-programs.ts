/**
 * Programs behind the test-center dashboard's "Programs" screen, taken from
 * `docs/design/school-dashboard/programs.svg`.
 */

export interface SchoolProgram {
  id: string;
  title: string;
  /** One-line description shown under the title. */
  description: string;
  /** Enrolled headcount, rendered as "N students". */
  students: number;
}

export const SCHOOL_PROGRAMS: readonly SchoolProgram[] = [
  {
    id: "k-12-general-curriculum",
    title: "K-12 General Curriculum",
    description: "Full primary through secondary education, IB-aligned.",
    students: 240,
  },
  {
    id: "ib-diploma-programme",
    title: "IB Diploma Programme",
    description: "Two-year pre-university program for grades 11-12.",
    students: 68,
  },
  {
    id: "sat-ielts-prep-track",
    title: "SAT / IELTS Prep Track",
    description: "Integrated exam-prep track alongside regular coursework.",
    students: 35,
  },
];
