import Link from "next/link";
import Icon, { icons } from "../Icon";
import RingCard from "./RingCard";
import { copyOf, ringAlt, ringHref, type RingCollection } from "@/lib/ring-collections";

/** Figma "Classic Solitaire · Product Detail — Quote Flow" › More designs (2098:2825). */
export default function MoreDesigns({ collection, current }: { collection: RingCollection; current?: string }) {
  // Small collections show all four designs, as in Figma; larger ones show four others.
  const rings = collection.rings.length > 4 ? collection.rings.filter((r) => r.slug !== current).slice(0, 4) : collection.rings;
  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-7 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="heading-xl text-[#161616]">{copyOf(collection).moreHeading}</h2>
          <Link href={collection.base} className="flex items-center gap-[10px] text-[16px] leading-[normal] font-bold whitespace-nowrap hover:opacity-70">
            {collection.allLabel}
            <Icon {...icons.arrowRightBold} />
          </Link>
        </div>
        <ul data-reveal-stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {rings.map((d) => (
            <li key={d.slug}>
              {/* Catalog renders fill the photo; Figma cut-outs sit on white. */}
              <RingCard ring={d} href={ringHref(collection, d.slug)} alt={ringAlt(d, collection)} fit={"code" in d ? "cover" : "contain"} flush />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
