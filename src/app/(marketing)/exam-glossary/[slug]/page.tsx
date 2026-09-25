import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ExamGlossaryDetails,
  getGlossaryEntry,
  getGlossaryEntrySlugs,
} from "@/features/exam-glossary";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getGlossaryEntrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getGlossaryEntry(slug);

  return {
    title: entry ? `${entry.acronym} Exam Details` : "Exam Details",
    description: entry?.description,
  };
}

/** Route: /exam-glossary/[slug] - the full exam profile from the supplied comp. */
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const entry = getGlossaryEntry(slug);

  if (!entry) {
    notFound();
  }

  return <ExamGlossaryDetails entry={entry} />;
}