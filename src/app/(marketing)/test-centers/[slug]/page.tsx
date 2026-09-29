import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProvider, getProviderSlugs, ProviderDetails } from "@/features/providers";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return getProviderSlugs("test-center").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const center = getProvider(slug);

  return {
    title: center ? `${center.name} Details` : "Test Center Details",
    description: center?.description,
  };
}

/**
 * Route: /test-centers/[slug].
 *
 * The same `ProviderDetails` page serves `/schools/[slug]`; this route only
 * picks the test center out of the shared provider data.
 */
export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const center = getProvider(slug);

  if (!center || center.kind !== "test-center") {
    notFound();
  }

  return <ProviderDetails provider={center} />;
}
