import type { Metadata } from "next";
import RingDetail, { ringDetailMetadata } from "@/components/engagement/RingDetail";
import { anniversaryFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

type Props = { params: Promise<{ slug: string }> };
const collection = collections.anniversary;

export const dynamicParams = false;
export function generateStaticParams() {
  return collection.rings.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return ringDetailMetadata(collection, (await params).slug);
}

export default async function AnniversaryRingPage({ params }: Props) {
  return <RingDetail collection={collection} slug={(await params).slug} faqs={anniversaryFaqs} />;
}
