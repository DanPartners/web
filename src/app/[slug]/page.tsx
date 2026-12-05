import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BusinessPage } from "@/components/business-page";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { shareImage } from "@/lib/share-image";
import { businessBySlug, businesses } from "@/lib/your-business";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = businessBySlug(slug);
  if (!business) return {};
  const copy = pricingCopy(await getPricing());
  // Search results show about 155 characters.
  const description = `${business.headlineEn} ${copy.metaFreeEn}`;
  const title = `${business.nameEn} | Dan`;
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
  const business = businessBySlug(slug);
  if (!business) notFound();
  return <BusinessPage business={business} />;
}
