import Image from "next/image";
import Button from "../Button";

/** Figma "Custom Jewelry" › Hero (2040:7191): 450px banner, left-to-right shade, copy on the left. */
export default function CustomHero() {
  return (
    <section className="relative w-full overflow-hidden">
      <Image
        src="/images/custom/hero.jpg"
        alt="Loose diamond resting on a hand-drawn ring sketch"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center] motion-safe:animate-[hero-zoom_7s_ease-out_both] md:object-center"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/60 to-[rgba(102,102,102,0)]" />
      {/* Phones: the diamond sits behind the copy, so add a little more shade there */}
      <div aria-hidden className="absolute inset-0 bg-black/25 md:hidden" />
      <div className="relative mx-auto flex min-h-[420px] w-full max-w-[1920px] flex-col justify-center px-5 py-12 md:min-h-[450px] md:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex w-full max-w-[576px] flex-col items-start gap-3 text-white">
          <p className="text-[12px] leading-[1.5] font-bold tracking-[1.92px] uppercase">Designed Around You</p>
          <h1 className="font-serif text-[38px] leading-[1.2] font-bold tracking-[0.56px] md:text-[56px]">
            Your vision.
            <br />
            Beautifully crafted.
          </h1>
          <p className="max-w-[490px] text-[16px] leading-[1.5]">
            Turn an idea, a favorite gemstone, or a family piece into jewelry that feels entirely your own.
          </p>
          <Button href="#design-your-ring" variant="light" className="h-[54px]">
            Start Your Design
          </Button>
        </div>
      </div>
    </section>
  );
}
