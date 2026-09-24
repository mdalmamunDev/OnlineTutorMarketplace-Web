import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTestCenter, getTestCenterSlugs, TestCenterDetails } from "@/features/test-centers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getTestCenterSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const center = getTestCenter(slug);

  return {
    title: center ? `${center.name} Details` : "Test Center Details",
    description: center?.description,
  };
}

/** Route: /test-centers/[slug] - the full details screen from the supplied comp. */
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const center = getTestCenter(slug);

  if (!center) {
    notFound();
  }

  return <TestCenterDetails center={center} />;
}
