"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Icon, { icons } from "../Icon";
import { LoopTrack, useLoopCarousel } from "../useLoopCarousel";

const reviews = [
  {
    name: "Rachel Grady",
    text: "I love the home they always customize our family jewelry. There are always working with the community and giving back and is greatly appreciated.",
  },
  {
    name: "Kyle Riggs",
    text: "Super friendly and willing to work with you every thing is hand made and one of a kind piece. Price is very good I have bought all my jewelry from here will never go any where else",
  },
  {
    name: "Kyle Riggs",
    text: "Super friendly and willing to work with you every thing is hand made and one of a kind piece. Price is very good I have bought all my jewelry from here will never go any where else",
  },
  {
    name: "Rafael Guzman",
    text: "Mr. MARZAVAS AND HIS SON ARE TRULY GENUINE PEOPLE. VERY HONEST AND trustworthy.  My wife and I love it there for any jewelry needs.",
  },
];

export default function Testimonials() {
  const carousel = useLoopCarousel(reviews.length);

  return (
    <section className="bg-neutral-100">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-start gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div className="flex w-full flex-col gap-3 md:flex-row md:items-end">
          <div className="flex flex-1 flex-col gap-3">
            <p className="text-[16px] leading-[1.5]">Testimonials</p>
            <h2 className="heading-xl">What Our Customers Says</h2>
            <p className="text-[16px] leading-[1.5]">
              Hear from our customers about the quality, craftsmanship, and personal service that make every piece
              special.
            </p>
          </div>
          <div className="flex items-center justify-end gap-[10px]">
            <a
              href="https://www.google.com/maps/search/Marzavas+%26+Son+Jewelers+Lorain+OH"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] leading-[1.5] font-bold whitespace-nowrap hover:underline"
            >
              View All On Google
            </a>
            <button type="button" aria-label="Previous" onClick={carousel.prev} className="rotate-180 cursor-pointer">
              <Icon {...icons.arrowRight} />
            </button>
            <button type="button" aria-label="Next" onClick={carousel.next} className="cursor-pointer">
              <Icon {...icons.arrowRight} />
            </button>
          </div>
        </div>

        <LoopTrack
          carousel={carousel}
          items={reviews}
          label="Customer reviews"
          className="w-full"
          gapClassName="gap-6"
          itemClassName="w-[280px] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]"
          render={(r) => (
            <article className="flex h-full min-h-[280px] flex-col gap-8 rounded-[12px] bg-white p-6">
              <div className="flex w-full items-start gap-4">
                <div className="flex flex-1 flex-col gap-1">
                  <p className="text-[16px] leading-[1.5] font-bold whitespace-nowrap text-review-name">{r.name}</p>
                  <img src="/images/icons/stars.svg" alt="5 out of 5 stars" draggable={false} className="h-4 w-20" />
                </div>
                <Image src="/images/google.png" alt="Google review" width={40} height={40} draggable={false} className="size-10" />
              </div>
              <p className="text-[16px] leading-[1.6] whitespace-pre-wrap">{r.text}</p>
            </article>
          )}
        />
      </div>
    </section>
  );
}
