import type { Metadata } from "next";
import { ExamGlossaryPage } from "@/features/exam-glossary";

export const metadata: Metadata = {
  title: "Exam Glossary",
  description:
    "Explore popular exams by country and A to Z, with clear descriptions and preparation guidance.",
};

interface PageProps {
  searchParams: Promise<{ q?: string | string[]; country?: string | string[] }>;
}

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

/** Route: /exam-glossary. Static Server Component with native GET filtering. */
export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <ExamGlossaryPage
      query={firstValue(params.q)}
      countryFilter={firstValue(params.country)}
    />
  );
}
