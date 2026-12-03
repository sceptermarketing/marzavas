import type { Metadata } from "next";
import SavedList, { type SavedItem } from "@/components/quote/SavedList";
import { collections, ringAlt, ringHref } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Saved Designs",
  description: "The rings, bands and jewelry you have saved while browsing Marzavas & Son Jewelers.",
  robots: { index: false, follow: true },
};

const kinds: Record<string, string> = {
  engagement: "Engagement ring",
  anniversary: "Anniversary ring",
  rings: "Ring",
  necklaces: "Necklace",
  bracelets: "Bracelet",
  earrings: "Earrings",
  mensBands: "Men’s wedding band",
  womensBands: "Women’s wedding band",
};

/** Saved designs (header bookmark). The list itself lives in the visitor's browser. */
export default function SavedPage() {
  const items: SavedItem[] = Object.entries(collections).flatMap(([key, c]) =>
    c.rings.map((r) => ({
      id: ringHref(c, r.slug),
      ring: r,
      alt: ringAlt(r, c),
      fit: "code" in r && key !== "mensBands" ? ("cover" as const) : ("contain" as const),
      kind: kinds[key] ?? "Design",
    })),
  );
  return (
    <main>
      <section className="bg-white">
        <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="heading-xl">Saved Designs</h1>
            <p className="max-w-[640px] text-[16px] leading-[1.5]">
              The pieces you have bookmarked while browsing. They are kept in this browser, so you can come back to them any time.
            </p>
          </div>
          <SavedList items={items} />
        </div>
      </section>
    </main>
  );
}
