import Image from "next/image";
import Link from "next/link";
import Icon, { icons } from "../Icon";
import { ringAlt, ringHref, type RingCollection } from "@/lib/ring-collections";

/** Figma "Classic solitaire — Product detail" › More designs (2026:18832). */
export default function MoreDesigns({ collection, current }: { collection: RingCollection; current?: string }) {
  // Small collections show all four designs, as in Figma; larger ones show four others.
  const rings = collection.rings.length > 4 ? collection.rings.filter((r) => r.slug !== current).slice(0, 4) : collection.rings;
  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-7 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="heading-xl text-[#161616]">A few more starting points.</h2>
          <Link href={collection.base} className="flex items-center gap-[10px] text-[16px] leading-[normal] font-bold whitespace-nowrap hover:opacity-70">
            {collection.allLabel}
            <Icon {...icons.arrowRightBold} />
          </Link>
        </div>
        <ul data-reveal-stagger className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {rings.map((d) => (
            <li key={d.slug}>
              <Link href={ringHref(collection, d.slug)} className="group flex flex-col gap-3 sm:gap-4">
                <span className="flex h-[140px] items-center justify-center overflow-hidden rounded-[8px] bg-white px-2 sm:h-[205px]">
                  <span className="relative h-[110px] w-full sm:h-[160px]">
                    <Image
                      src={d.card}
                      alt={ringAlt(d, collection)}
                      fill
                      sizes="(min-width: 1024px) 286px, 45vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                </span>
                <span className="flex flex-col gap-2">
                  <span className="font-serif text-[20px] leading-[1.2] font-bold sm:text-[26px]">{d.name}</span>
                  <span className="text-[13px] leading-[1.5] text-black/60 sm:text-[14px]">{d.text}</span>
                  <span className="flex items-center gap-1.5 text-[13px] leading-[normal] font-bold whitespace-nowrap sm:gap-[10px] sm:text-[16px]">
                    Explore this design
                    <Icon {...icons.arrowRightBold} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
