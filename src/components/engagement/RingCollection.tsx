import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

type RingDesign = { name: string; slug: string; text: string; image: string };

const designs: RingDesign[] = [
  { name: "Two-tone solitaire", slug: "two-tone-solitaire", text: "A delicate contrast, a distinctive detail.", image: "/images/engagement/two-tone-solitaire.jpg" },
  { name: "Vintage-inspired pavé", slug: "vintage-inspired-pave", text: "Intricate detail with a timeless feel.", image: "/images/engagement/vintage-pave.jpg" },
  { name: "Two-tone pavé", slug: "two-tone-pave", text: "Two tones meet a little extra brilliance.", image: "/images/engagement/two-tone-pave.jpg" },
  { name: "Classic solitaire", slug: "classic-solitaire", text: "A simple setting. An unmistakable spark.", image: "/images/engagement/classic-solitaire.jpg" },
];

/* The Figma grid repeats the four designs across four rows. */
const rows = 4;

/** Figma "Engagement Rings" › Engagement ring collection (2026:18370). */
export default function RingCollection() {
  return (
    <section id="ring-styles" className="scroll-mt-[110px] bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-[72px] laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Find your starting style.</h2>
          <p className="text-[16px] leading-[1.5]">
            A selection of design inspiration. Customize the stone, setting, and metal in a personal consultation.
          </p>
        </div>

        {Array.from({ length: rows }, (_, row) => (
          <ul key={row} data-reveal-stagger className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
            {designs.map((d) => (
              <li key={d.slug}>
                <Link href={`/wedding/engagement-rings/${d.slug}`} className="group flex flex-col gap-3 sm:gap-4">
                  <span className="flex h-[140px] items-center sm:h-[205px] justify-center overflow-hidden rounded-[8px] bg-white px-2">
                    <span className="relative h-[110px] w-full sm:h-[160px]">
                      <Image
                        src={d.image}
                        alt={`${d.name} engagement ring`}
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
        ))}

        <p data-reveal className="text-center text-[13px] leading-[1.45]">
          A selection of design inspiration. Availability and customization: ask in store.
        </p>

        <div
          data-reveal
          className="flex flex-col items-start gap-5 rounded-[6px] bg-white px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-7"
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
