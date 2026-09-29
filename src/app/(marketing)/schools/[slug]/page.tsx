import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProvider, getProviderSlugs, ProviderDetails } from "@/features/providers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getProviderSlugs("school").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const school = getProvider(slug);

  return { title: school ? school.name : "School details", description: school?.description };
}

/**
 * Route: /schools/[slug].
 *
 * Schools and test centers share one profile page (`ProviderDetails`); this
 * route only picks the school out of the shared provider data.
 */
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const school = getProvider(slug);

  if (!school || school.kind !== "school") {
    notFound();
  }

  return <ProviderDetails provider={school} />;
}
