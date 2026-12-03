"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type LightboxProps = {
  images: string[];
  alt: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

const SWIPE = 50;
const ZOOM = 2.5;

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
  </svg>
);

/**
 * Full-screen photo gallery: previous/next, thumbnails, keyboard (← → Esc), swipe on touch,
 * and click-to-zoom with the zoomed photo following the pointer.
 */
export default function Lightbox({ images, alt, index, onIndex, onClose }: LightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const closeRef = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const many = images.length > 1;

  const go = useCallback(
    (step: number) => {
      setZoomed(false);
      onIndex((index + step + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  // Scroll lock and focus: once per opening; focus returns to whatever opened the gallery.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  // Keyboard: ← → to browse, Esc to close (latest handlers via a ref, so this listener is set once).
  const keys = useRef({ go, onClose, many });
  keys.current = { go, onClose, many };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = keys.current;
      if (e.key === "Escape") k.onClose();
      if (e.key === "ArrowRight" && k.many) k.go(1);
      if (e.key === "ArrowLeft" && k.many) k.go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const aim = (e: React.PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} photo gallery`}
      className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white motion-safe:animate-[fade-in_200ms_ease-out]"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <p className="text-[14px] leading-[1.5] text-white/80" aria-live="polite">
          {many ? `${index + 1} / ${images.length}` : ""}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {/* Photo */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div
          ref={stage}
          className={`relative h-full max-h-[78vh] w-full max-w-[1400px] overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onClick={(e) => {
            aim(e as unknown as React.PointerEvent);
            setZoomed((z) => !z);
          }}
          onPointerMove={(e) => zoomed && aim(e)}
          onPointerDown={(e) => (start.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={(e) => {
            const s = start.current;
            start.current = null;
            if (!s || zoomed || !many || e.pointerType === "mouse") return;
            const dx = e.clientX - s.x;
            if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
          }}
        >
          <Image
            key={images[index]}
            src={images[index]}
            alt={`${alt}${many ? `, view ${index + 1} of ${images.length}` : ""}`}
            fill
            sizes="100vw"
            quality={90}
            className="object-contain transition-transform duration-200 ease-out select-none motion-safe:animate-[fade-in_250ms_ease-out] motion-reduce:transition-none"
            style={{ transform: zoomed ? `scale(${ZOOM})` : undefined, transformOrigin: origin }}
            draggable={false}
          />
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 md:left-6 md:size-12"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/25 md:right-6 md:size-12"
            >
              <Chevron dir="right" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center px-4 pt-3 pb-5">
        {many ? (
          <ul className="no-scrollbar flex max-w-full gap-2 overflow-x-auto" aria-label="All photos">
            {images.map((src, i) => (
              <li key={src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setZoomed(false);
                    onIndex(i);
                  }}
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === index}
                  className={`relative block h-12 w-[86px] cursor-pointer overflow-hidden rounded-[6px] border-2 transition-opacity ${
                    i === index ? "border-white opacity-100" : "border-transparent opacity-50 hover:opacity-90"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="86px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[13px] text-white/60">Click the photo to zoom</p>
        )}
      </div>
    </div>,
    document.body,
  );
}
