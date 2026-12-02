import Image from "next/image";
import Button from "../Button";

export default function FamilyStory() {
  return (
    <section>
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 pb-12 md:pb-16 lg:pb-20 laptop:px-10 desktop:px-20 lg:flex-row lg:gap-16 desktop:gap-[120px]">
        <div data-reveal-stagger className="flex w-full flex-1 flex-col items-start gap-4">
          <h2 className="heading-xl text-balance">A Family Tradition Since 1957</h2>
          <p className="max-w-[540px] text-[16px] leading-[1.5]">
            At Marzavas &amp; Son Jewelers, generations of experience meet a personal approach to jewelry. We are
            proud to help our customers celebrate life&apos;s milestones and preserve the pieces that matter most.
          </p>
          <Button href="/our-story" className="h-[54px]">
            Discover Our Story
          </Button>
          <div className="flex w-full items-center gap-5 pt-5">
            <p className="font-gilda text-[58px] leading-none whitespace-nowrap text-heritage">1957</p>
            <span aria-hidden className="h-12 w-px bg-black/10" />
            <p className="flex-1 text-[16px] leading-[1.5]">
              MEANINGFUL MOMENTS.
              <br />
              A FAMILY TRADITION.
            </p>
          </div>
        </div>
        <div data-reveal="right" className="relative h-[360px] w-full flex-none overflow-hidden lg:flex-1 rounded-[12px] md:h-[440px] lg:h-[420px] desktop:h-[565px]">
          <Image
            src="/images/storefront.jpg"
            alt="The original Swiss American Jewelers storefront"
            fill
            sizes="(min-width: 1024px) 930px, 100vw"
            className="!left-0 !h-full !w-[159.69%] !max-w-none object-cover"
          />
        </div>
      </div>
    </section>
  );
}
