"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../Button";

type Slide = {
  image: string;
  alt: string;
  title: [string, string];
  text: string;
  cta: { label: string; href: string };
};

/* All five slides use the design's hero image until the client supplies more. */
const slides: Slide[] = Array.from({ length: 5 }, () => ({
  image: "/images/hero.png",
  alt: "Hand wearing a sapphire and diamond ring",
  title: ["Redefining Elegance", "for the Modern You."],
  text: "Discover jewelry crafted to capture your essence, designed for confidence.",
  cta: { label: "Explore Now", href: "/jewelry" },
}));

const AUTOPLAY_MS = 6000;
const SWIPE_THRESHOLD = 50;

export default function Hero() {
  // The design shows the 2nd indicator active.
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, go]);

  return (
    <section
      className="relative w-full touch-pan-y overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      onPointerDown={(e) => {
        touch.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.clientX - t.x;
        if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(e.clientY - t.y)) {
          go(active + (dx < 0 ? 1 : -1));
        }
      }}
    >
      {/* Full-width slide backgrounds (cross-fade) */}
      {slides.map((s, i) => (
        <div
          key={i}
          aria-hidden={i !== active}
          className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.image}
            alt={i === active ? s.alt : ""}
            fill
            priority={i === 1}
            sizes="100vw"
            draggable={false}
            className={`object-cover object-[65%_center] md:object-center ${i === active ? "motion-safe:animate-[hero-zoom_7s_ease-out_both]" : ""}`}
          />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/0" />

      {/* Content container (fluid up to 1920) */}
      <div className="relative mx-auto h-[560px] w-full max-w-[1920px] md:h-[666px]">
        {slides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== active}
            inert={i !== active ? true : undefined}
            data-reveal-stagger
            className={`absolute inset-0 flex flex-col items-start justify-center gap-4 px-5 py-20 transition-all duration-700 ease-out laptop:px-10 desktop:px-20 ${
              i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
          >
            <div className="flex w-full max-w-[563px] flex-col gap-3 text-white">
              {/* Only the visible slide carries the page's h1 */}
              {i === active ? (
                <h1 className="font-serif text-[38px] leading-[1.2] font-bold tracking-[0.56px] md:text-[56px]">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </h1>
              ) : (
                <p className="font-serif text-[38px] leading-[1.2] font-bold tracking-[0.56px] md:text-[56px]">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </p>
              )}
              <p className="text-[16px] leading-[1.5]">{s.text}</p>
            </div>
            <Button href={s.cta.href} variant="light">
              {s.cta.label}
            </Button>
          </div>
        ))}

        {/* Slide indicators */}
        <div className="absolute bottom-[61px] left-5 flex items-center gap-2 md:left-auto md:right-14 laptop:right-[76px] desktop:right-[116px]">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className="group flex h-[21px] cursor-pointer items-center"
            >
              <span
                className={`block h-[5px] rounded-[10px] transition-all duration-500 ${
                  i === active ? "w-[58.57px] bg-white" : "w-[32.37px] bg-white/50 backdrop-blur-[27px] group-hover:bg-white/80"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
