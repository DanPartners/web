import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturePage } from "@/components/feature-page";
import { featureBySlug, features } from "@/lib/features";
import { shareImage } from "@/lib/share-image";
import { typeset } from "@/lib/typeset";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const feature = featureBySlug(slug);
  if (!feature) return {};
  // Search results show about 155 characters.
  const description = typeset(feature.plan === "pro" ? `${feature.lineEn} Part of Dan Pro.` : feature.lineEn);
  const title = `${feature.nameEn} | Dan`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: "Dan",
      locale: "en_GB",
      type: "website",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = featureBySlug(slug);
  if (!feature) notFound();
  return <FeaturePage feature={feature} />;
}
