import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BusinessPage } from "@/components/business-page";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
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
  const description = `${business.subEn} ${copy.heroNoteEn}`;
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
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = businessBySlug(slug);
  if (!business) notFound();
  return <BusinessPage business={business} />;
}
