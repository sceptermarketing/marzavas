"use client";

import Image from "next/image";
import Link from "next/link";
import Icon, { icons } from "../Icon";
import { LoopTrack, useLoopCarousel } from "../useLoopCarousel";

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
  // Looping track; the previous card peeks in on the left, as in the design.
  // Figma opens with the 2nd product as the first full card (the 1st peeks in on the left).
  const START = 1;
  const carousel = useLoopCarousel(products.length, START);
  // Progress bar starts at the left (as designed) and slides along as the cards move.
  const n = products.length;
  const progress = n > 1 ? ((carousel.index - START + n) % n) / (n - 1) : 0;

  return (
    <section>
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-stretch pt-0 pb-12 md:pb-16 lg:pt-10 lg:pb-20 lg:flex-row lg:pr-5 laptop:pr-10 desktop:pr-20">
        <div className="flex min-w-0 flex-col justify-center gap-12 px-5 pt-0 pb-8 lg:py-12 laptop:px-10 lg:flex-1 desktop:px-20">
          <div data-reveal className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-3">
              <h2 className="heading-xl">Bridal, Your Way</h2>
              <p className="text-[16px] leading-[1.5]">Discover designs made for the beginning of forever</p>
            </div>
            <div className="flex items-start gap-[10px]">
              <Link href="/wedding" className="text-[14px] leading-[1.5] font-bold whitespace-nowrap hover:underline">
                View All
              </Link>
              <button type="button" aria-label="Previous" onClick={carousel.prev} className="rotate-180 cursor-pointer">
                <Icon {...icons.arrowRight} />
              </button>
              <button type="button" aria-label="Next" onClick={carousel.next} className="cursor-pointer">
                <Icon {...icons.arrowRight} />
              </button>
            </div>
          </div>

          <div data-reveal>
          <LoopTrack
            carousel={carousel}
            items={products}
            label="Bridal rings"
            // As in Figma: the previous card peeks in 38px from the left edge, then three full cards
            // end flush with the column's right edge.
            className="-ml-5 pl-[42px] laptop:-ml-10 laptop:pl-[62px] desktop:ml-[calc(-80px-var(--bleed))] desktop:pl-[calc(62px+var(--bleed))]"
            gapClassName="gap-6"
            itemClassName="w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            render={(p) => (
              <Link href="/wedding/engagement-rings" draggable={false} className="group flex flex-col gap-2">
                <span className="relative block aspect-[217/249.317] w-full overflow-hidden rounded-[8px] lg:aspect-auto lg:h-[249.317px]">
                  <Image
                    src={p.src}
                    alt={p.name}
                    fill
                    sizes="750px"
                    draggable={false}
                    className={`object-cover ${p.imgClass ?? ""}`}
                  />
                </span>
                <span className="text-[16px] leading-[normal] font-bold">{p.sku}</span>
                <span className="text-[12px] leading-[1.5]">{p.name}</span>
              </Link>
            )}
          />
          </div>

          <div aria-hidden className="relative h-[3.561px] w-full overflow-hidden rounded-[24px] bg-neutral-100">
            <span
              className="absolute top-0 h-full w-[66.798px] rounded-[24px] bg-black transition-[left] duration-500"
              style={{ left: `calc(${progress} * (100% - 66.798px))` }}
            />
          </div>
        </div>

        <div data-reveal="right" className="relative mx-5 h-[420px] overflow-hidden rounded-[12px] lg:mx-0 lg:h-[440px] lg:w-[38.16%] lg:shrink-0 lg:self-center desktop:h-auto desktop:self-stretch">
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
