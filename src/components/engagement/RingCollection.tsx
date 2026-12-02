import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";
import { ringHref, type RingCollection as Collection } from "@/lib/ring-collections";

/* The Figma grid repeats the four designs across three rows. */
const rows = 3;

/** Figma "Engagement Rings" › Engagement ring collection (2026:18370), reused for other ring collections. */
export default function RingCollection({ collection }: { collection: Collection }) {
  const designs = collection.rings;
  return (
    <section id="ring-styles" className="scroll-mt-[110px] bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-[72px] laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Find your starting style.</h2>
          <p className="text-[16px] leading-[1.5]">{collection.intro}</p>
        </div>

        {Array.from({ length: rows }, (_, row) => (
          <ul key={row} data-reveal-stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {designs.map((d) => (
              <li key={d.slug}>
                <Link
                  href={ringHref(collection, d.slug)}
                  className="group flex h-full flex-col gap-3 rounded-[16px] bg-surface p-2.5 sm:p-3 lg:h-[313px]"
                >
                  <span className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-[12px] bg-white sm:h-[194px] lg:h-auto lg:flex-1">
                    <Image
                      src={d.card}
                      alt={`${d.name} ${collection.noun}`}
                      fill
                      sizes="(min-width: 1024px) 278px, 45vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-col gap-[5px] text-[13px] leading-[1.5] sm:text-[14px]">
                    <span>{d.name}</span>
                    <span className="text-black/60">{d.text}</span>
                  </span>
                  <span className="mt-auto flex items-center justify-between text-[13px] leading-[normal] font-bold sm:text-[14px]">
                    View Details
                    <Icon {...icons.arrowRightBold} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}

        <div
          data-reveal
          className="flex flex-col items-start gap-5 rounded-[6px] bg-[#f4f4f4] px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-7"
        >
          <div className="flex max-w-[850px] flex-col gap-[6px]">
            <p className="font-serif text-[26px] leading-[1.2] font-bold md:text-[30px]">Not sure where to begin?</p>
            <p className="text-[14px] leading-[1.5]">
              Explore settings, stones, and metals with our team. We’ll help you find your starting point.
            </p>
          </div>
          <Button href="/contact" className="h-[54px]">
            Book a consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
