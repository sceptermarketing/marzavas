"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ZoomImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Magnification while hovering. */
  scale?: number;
  /** Opens the lightbox. */
  onOpen: () => void;
};

/**
 * Product photo with hover zoom: on a mouse, the photo magnifies under the cursor and follows it.
 * Clicking (or Enter/Space) opens the lightbox. Touch devices just tap to open.
 */
export default function ZoomImage({ src, alt, sizes, priority, scale = 2.2, onOpen }: ZoomImageProps) {
  const box = useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = useState<string | null>(null);

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin(`${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`);
  };

  return (
    <button
      ref={box}
      type="button"
      onClick={() => {
        setOrigin(null);
        onOpen();
      }}
      onPointerMove={track}
      onPointerLeave={() => setOrigin(null)}
      aria-label={`Open gallery: ${alt}`}
      className="group/zoom relative block size-full cursor-zoom-in overflow-hidden"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={origin ? { transform: `scale(${scale})`, transformOrigin: origin } : undefined}
      />
      {/* Expand hint */}
      <span
        aria-hidden
        className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-black shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-opacity group-hover/zoom:opacity-100 md:opacity-0"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </span>
    </button>
  );
}
