"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Icon, { icons } from "../Icon";

type Product = { sku: string; name: string; src: string; imgClass?: string };

/* bridal-1 and bridal-3 are 3-up product sheets; Figma crops one frame from each. */
const products: Product[] = [
  {
    sku: "ER9445",
    name: "Elegant Split Shank Prong Set Semi-Engagement With An Oval Center.",
    src: "/images/bridal-1.png",
    imgClass: "!w-[344.68%] !max-w-none",
  },
  {
    sku: "ER9445",
    name: "Elegant Split Shank Prong Set Semi-Engagement With An Oval Center.",
    src: "/images/bridal-2.png",
  },
  {
    sku: "ER9445",
    name: "Elegant Split Shank Prong Set Semi-Engagement With An Oval Center.",
    src: "/images/bridal-3.png",
    imgClass: "!w-[344.68%] !left-[-122.11%] !max-w-none",
  },
  {
    sku: "ER9445",
    name: "Elegant Split Shank Prong Set Semi-Engagement With An Oval Center.",
    src: "/images/bridal-4.png",
  },
];

export default function Bridal() {
  const track = useRef<HTMLDivElement>(null);

  // The design shows the carousel scrolled to its last card, with the first one cut off on the left.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const id = requestAnimationFrame(() => {
      el.scrollLeft = el.scrollWidth;
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 241, behavior: "smooth" });

  return (
    <section>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-stretch pt-10 pb-20 lg:flex-row lg:pr-20">
        <div className="flex min-w-0 flex-col justify-center gap-12 px-4 py-12 md:px-20 lg:w-[841px] lg:shrink-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-3">
              <h2 className="heading-xl">Bridal, Your Way</h2>
              <p className="text-[16px] leading-[1.5]">Discover designs made for the beginning of forever</p>
            </div>
            <div className="flex items-start gap-[10px]">
              <Link href="/wedding" className="text-[14px] leading-[1.5] font-bold whitespace-nowrap hover:underline">
                View All
              </Link>
              <button type="button" aria-label="Previous" onClick={() => scroll(-1)} className="rotate-180 cursor-pointer">
                <Icon {...icons.arrowRight} />
              </button>
              <button type="button" aria-label="Next" onClick={() => scroll(1)} className="cursor-pointer">
                <Icon {...icons.arrowRight} />
              </button>
            </div>
          </div>

          <div ref={track} className="no-scrollbar -ml-4 flex gap-6 overflow-x-auto md:ml-[calc(-80px-var(--bleed))]">
            {products.map((p, i) => (
              <Link key={i} href="/wedding/engagement-rings" className="group flex w-[217px] shrink-0 flex-col gap-2">
                <span className="relative block h-[249.317px] w-full overflow-hidden rounded-[8px]">
                  <Image
                    src={p.src}
                    alt={p.name}
                    fill
                    sizes="217px"
                    className={`object-cover ${p.imgClass ?? ""}`}
                  />
                </span>
                <span className="text-[16px] leading-[normal] font-bold">{p.sku}</span>
                <span className="text-[12px] leading-[1.5]">{p.name}</span>
              </Link>
            ))}
          </div>

          <div aria-hidden className="relative h-[3.561px] w-full overflow-hidden rounded-[24px] bg-neutral-100">
            <span className="absolute top-0 left-0 h-full w-[66.798px] rounded-[24px] bg-black" />
          </div>
        </div>

        <div className="relative mx-4 h-[420px] overflow-hidden rounded-[12px] md:mx-20 lg:mx-0 lg:h-auto lg:w-[519px] lg:shrink-0">
          <Image
            src="/images/bridal-photo.jpg"
            alt="Bride and groom under a veil"
            fill
            sizes="(min-width: 1024px) 519px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
