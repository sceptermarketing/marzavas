import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

export default function Elevate() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-width background */}
      <Image
        src="/images/elevate.png"
        alt="Gold necklaces with emerald pendants on silk"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative mx-auto flex w-full max-w-[1920px] items-center justify-end py-12 pl-5 md:py-16 lg:min-h-[640px] lg:py-12 lg:pl-0">
        {/* Panel keeps Figma's 751/1440 share and stays flush with the viewport's right edge */}
        <div data-reveal="right" className="relative flex w-full max-w-[751px] flex-col items-start justify-center gap-4 rounded-l-[8px] bg-white px-6 py-12 md:px-12 md:py-20 lg:mr-[calc(-1*var(--bleed))] lg:w-[calc(52.15%+var(--bleed))] lg:max-w-none lg:pr-[calc(48px+var(--bleed))]">
          <h2 className="heading-xl max-w-[655px] text-balance">Elevate Your Everyday Look with Stunning Jewelry</h2>
          <p className="text-[16px] leading-[1.5]">
            Whether casual or glamorous, our jewelry is designed to add the
            <br className="hidden md:block" /> perfect finishing touch.
          </p>
          <div className="flex flex-wrap items-start gap-4">
            <Button href="/jewelry" className="h-[54px]">
              SHOP NOW
            </Button>
            <Link
              href="/jewelry"
              className="flex h-[52px] items-center justify-center gap-[10px] rounded-[12px] px-2 py-4 text-[16px] leading-[normal] font-bold hover:opacity-70"
            >
              View More Collection
              <Icon {...icons.arrowRightBold} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
