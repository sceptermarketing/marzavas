"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowControls from "../ArrowControls";
import { LoopTrack, useLoopCarousel } from "../useLoopCarousel";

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
  const carousel = useLoopCarousel(collections.length);

  return (
    <section className="overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-6 px-5 py-12 md:py-16 lg:pb-20 laptop:px-10 desktop:px-20">
        <div className="flex items-center justify-between gap-6">
          <div data-reveal-stagger className="flex flex-col gap-3">
            <h2 className="heading-xl text-balance">Explore Jewelry by Collection</h2>
            <p className="text-[16px] leading-[1.5]">
              Discover timeless jewelry collections crafted to celebrate every style by collection.
            </p>
          </div>
          <div className="hidden md:block">
            <ArrowControls onPrev={carousel.prev} onNext={carousel.next} />
          </div>
        </div>
        <div data-reveal>
        <LoopTrack
          carousel={carousel}
          items={collections}
          label="Jewelry collections"
          className="-mr-5 laptop:-mr-10 desktop:mr-[calc(-80px-var(--bleed))]"
          gapClassName="gap-4"
          // Figma at 1440: four 316px cards and a 32px slice of the fifth at the screen edge.
          // Widths are fractions of the track so the same composition holds at every desktop width.
          itemClassName="w-[75%] md:w-[calc((100%-80px)/2.5)] lg:w-[calc((100%-96px)/4)]"
          render={(c) => (
            <Link
              href={c.href}
              draggable={false}
              className="group relative block aspect-[316.247/361.575] w-full overflow-hidden rounded-[5px] bg-[#c8c8c8]"
            >
              <Image
                src={c.src}
                alt={c.label}
                fill
                sizes="440px"
                draggable={false}
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${c.imgClass ?? ""}`}
              />
              {c.overlay && <span aria-hidden className="absolute inset-0" style={{ backgroundImage: c.overlay }} />}
              <span className="absolute bottom-[25px] left-6 text-[18px] leading-[normal] font-bold whitespace-nowrap text-white">
                {c.label}
              </span>
            </Link>
          )}
        />
        </div>
      </div>
    </section>
  );
}
