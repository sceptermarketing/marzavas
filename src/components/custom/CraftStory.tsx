import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

/** Figma "Custom Jewelry" › Related content (2040:7279): workshop photo beside the craftsmanship story. */
export default function CraftStory() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 py-12 md:py-16 lg:flex-row lg:py-20 laptop:px-10 desktop:px-20">
        <div
          data-reveal="left"
          className="relative h-[360px] w-full shrink-0 overflow-hidden rounded-[12px] md:h-[480px] lg:h-[565px] lg:w-[45.3%]"
        >
          <Image
            src="/images/custom/craft.jpg"
            alt="Jeweler setting a diamond into a custom ring"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <h2 className="heading-xl">
            Crafted Just for You, Designed <br className="hidden lg:block" />
            to Last Forever
          </h2>
          <div className="flex flex-col gap-6 text-[16px] leading-[1.5]">
            <p>
              For centuries, fine jewelry has been one of the most cherished possessions a person can own. We can combine
              different elements of setting, style, and gemstones for a look that is uniquely yours. Moreover, custom
              designed jewelry is exciting as well as affordable.
            </p>
            <p>
              Unique, personalized jewelry is made with the highest standards of craftsmanship, heavy enough to stand
              years of enjoyment with high quality workmanship, metals, and gemstones. Our custom rings are solidly made
              and comfort fitted. We hand select the diamonds and gemstones for each creation to get the best match of
              color and brightness and to ensure proper cut and clarity.
            </p>
            <p>
              As custom designers, as well as a diamond professionals, goldsmiths and model makers, we have over half a
              century of design and jewelry experience.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/contact">Contact Us</Button>
            <Link
              href="/our-story"
              className="flex h-[52px] items-center justify-center gap-[10px] rounded-[12px] px-2 py-4 text-[16px] leading-[normal] font-bold hover:opacity-70"
            >
              Discover Our Craftsmanship
              <Icon {...icons.arrowRightBold} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
