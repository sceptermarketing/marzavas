"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import ArrowControls from "../ArrowControls";

type Collection = {
  label: string;
  href: string;
  src: string;
  /** Extra classes on the image (Figma crops some photos). */
  imgClass?: string;
  overlay?: string;
};

const collections: Collection[] = [
  {
    label: "Necklaces",
    href: "/jewelry/necklaces",
    src: "/images/col-necklaces.jpg",
    overlay: "linear-gradient(180.67deg, rgba(0,0,0,0) 73.915%, rgba(0,0,0,0.3) 86.881%)",
  },
  {
    label: "Engagement Rings",
    href: "/wedding/engagement-rings",
    src: "/images/col-engagement.jpg",
    imgClass: "!h-[152.47%] !w-[116.23%] !left-[-4.14%] !top-[-40.98%] !max-w-none",
    overlay: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.36) 84.294%)",
  },
  {
    label: "Anniversary",
    href: "/jewelry/anniversary",
    src: "/images/col-anniversary.jpg",
    overlay: "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))",
  },
  { label: "Men’s Bands", href: "/wedding/mens-bands", src: "/images/col-mens.jpg" },
  {
    label: "Bracelets",
    href: "/jewelry/bracelets",
    src: "/images/col-bracelets.png",
    imgClass: "!h-full !w-[137.2%] !left-[-18.6%] !max-w-none",
  },
];

export default function Collections() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 332, behavior: "smooth" });

  return (
    <section className="overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 pt-16 pb-20 md:px-20">
        <div className="flex items-center justify-between gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="heading-xl text-balance">Explore Jewelry by Collection</h2>
            <p className="text-[16px] leading-[1.5]">
              Discover timeless jewelry collections crafted to celebrate every style by collection.
            </p>
          </div>
          <div className="hidden md:block">
            <ArrowControls onPrev={() => scroll(-1)} onNext={() => scroll(1)} />
          </div>
        </div>
        <div
          ref={track}
          className="no-scrollbar -mr-4 flex snap-x gap-4 overflow-x-auto md:mr-[calc(-80px-var(--bleed))] md:pr-[calc(80px+var(--bleed))]"
        >
          {collections.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="group relative h-[361.575px] w-[280px] shrink-0 snap-start overflow-hidden rounded-[5px] bg-[#c8c8c8] md:w-[316.247px]"
            >
              <Image
                src={c.src}
                alt={c.label}
                fill
                sizes="317px"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${c.imgClass ?? ""}`}
              />
              {c.overlay && <span aria-hidden className="absolute inset-0" style={{ backgroundImage: c.overlay }} />}
              <span className="absolute top-[314.89px] left-6 text-[18px] leading-[normal] font-bold whitespace-nowrap text-white">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
