"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Icon, { icons } from "../Icon";
import { LoopTrack, useLoopCarousel } from "../useLoopCarousel";
import type { ReviewsData } from "@/lib/google-reviews";

/** Five-star strip clipped to the review's rating. */
function Stars({ rating }: { rating: number }) {
  const pct = Math.max(0, Math.min(5, rating)) * 20;
  return (
    <span className="relative block h-4 w-20" role="img" aria-label={`${rating} out of 5 stars`}>
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <img src="/images/icons/stars.svg" alt="" draggable={false} className="h-4 w-20 max-w-none" />
      </span>
    </span>
  );
}

export default function ReviewsCarousel({ data, variant = "home" }: { data: ReviewsData; variant?: "home" | "page" }) {
  // "page" (Testimonials page, Figma 2040:7750): white section, grey cards, no eyebrow.
  const page = variant === "page";
  const { reviews } = data;
  const carousel = useLoopCarousel(reviews.length);

  return (
    <section id="testimonials" className={`scroll-mt-[110px] ${page ? "bg-white" : "bg-neutral-100"}`}>
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-start gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal className="flex w-full flex-col gap-3 md:flex-row md:items-end">
          <div className="flex flex-1 flex-col gap-3">
            {!page && <p className="text-[16px] leading-[1.5]">Testimonials</p>}
            <h2 className="heading-xl">What Our Customers Says</h2>
            <p className="text-[16px] leading-[1.5]">
              Hear from our customers about the quality, craftsmanship, and personal service that make every piece
              special.
            </p>
            {data.rating && data.total ? (
              <p className="flex items-center gap-2 text-[14px] leading-[1.5] font-bold">
                <span>{data.rating.toFixed(1)}</span>
                <Stars rating={data.rating} />
                <span className="font-normal">based on {data.total} Google reviews</span>
              </p>
            ) : null}
          </div>
          <div className="flex items-center justify-end gap-[10px]">
            <a
              href={data.url}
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

        <div data-reveal className="w-full">
        <LoopTrack
          carousel={carousel}
          items={reviews}
          label="Customer reviews"
          className="w-full"
          gapClassName="gap-6"
          itemClassName="w-[280px] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]"
          render={(r) => (
            <article className={`flex h-full min-h-[280px] flex-col gap-8 rounded-[12px] p-6 ${page ? "bg-surface" : "bg-white"}`}>
              <div className="flex w-full items-start gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      draggable={false}
                      className="truncate text-[16px] leading-[1.5] font-bold text-review-name hover:underline"
                    >
                      {r.name}
                    </a>
                  ) : (
                    <p className="truncate text-[16px] leading-[1.5] font-bold text-review-name">{r.name}</p>
                  )}
                  <Stars rating={r.rating} />
                  {r.when && <p className="text-[12px] leading-[1.5] text-black/50">{r.when}</p>}
                </div>
                <Image src="/images/google.png" alt="Google review" width={40} height={40} draggable={false} className="size-10" />
              </div>
              <p className="line-clamp-8 text-[16px] leading-[1.6] whitespace-pre-line">{r.text}</p>
            </article>
          )}
        />
        </div>
      </div>
    </section>
  );
}
