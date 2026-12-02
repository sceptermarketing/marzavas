import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductOverview from "@/components/engagement/ProductOverview";
import DesignDetails from "@/components/engagement/DesignDetails";
import MoreDesigns from "@/components/engagement/MoreDesigns";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { engagementFaqs } from "@/lib/faqs";
import { engagementRings, findRing, ringHref } from "@/lib/engagement-rings";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return engagementRings.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ring = findRing((await params).slug);
  if (!ring) return {};
  return {
    title: `${ring.title[0]} Engagement Ring`,
    description: `${ring.text} Personalize this ${ring.name} engagement ring's stone, setting, and metal with Marzavas & Son Jewelers in Lorain, Ohio.`,
    alternates: { canonical: ringHref(ring.slug) },
    openGraph: { images: [{ url: ring.photo }] },
  };
}

/** Figma "Classic solitaire — Product detail" (2026:18719), used for every engagement ring design. */
export default async function EngagementRingPage({ params }: Props) {
  const ring = findRing((await params).slug);
  if (!ring) notFound();
  return (
    <main>
      <ProductOverview ring={ring} />
      <DesignDetails ring={ring} />
      <MoreDesigns />
      <Faq items={engagementFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
