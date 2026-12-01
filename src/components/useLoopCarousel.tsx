"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Infinite, swipeable carousel.
 *
 * Items are rendered COPIES times in a row and the track is translated by
 * whole item steps. After each slide finishes, the position is silently moved
 * back into the middle copy, so prev/next never run out.
 */
const COPIES = 5;
const MIDDLE = Math.floor(COPIES / 2);
const DRAG_THRESHOLD = 50;
const SLIDE_MS = 500;

export function useLoopCarousel(count: number, initialIndex = 0) {
  const [pos, setPos] = useState(count * MIDDLE + initialIndex);
  const [animate, setAnimate] = useState(true);
  const [dragX, setDragX] = useState(0);
  const [step, setStep] = useState(0);
  const busy = useRef(false);
  const itemRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ startX: number; startY: number; dx: number; active: boolean; moved: boolean } | null>(null);

  // Measure one step (item width + gap) and keep it current on resize.
  useLayoutEffect(() => {
    const item = itemRef.current;
    const track = trackRef.current;
    if (!item || !track) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setStep(item.getBoundingClientRect().width + gap);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(item);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);


  const posRef = useRef(pos);
  posRef.current = pos;

  const settle = useCallback(() => {
    busy.current = false;
    const p = posRef.current;
    const lo = count * MIDDLE;
    if (p >= lo && p < lo + count) return;
    setAnimate(false);
    setPos(lo + ((((p - lo) % count) + count) % count));
  }, [count]);

  const move = useCallback(
    (delta: number) => {
      if (busy.current) return;
      busy.current = true;
      setAnimate(true);
      setPos((p) => p + delta);
      window.setTimeout(settle, SLIDE_MS + 30);
    },
    [settle],
  );

  const next = useCallback(() => move(1), [move]);
  const prev = useCallback(() => move(-1), [move]);

  // Re-enable the transition on the frame after a silent jump.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const pointerHandlers = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (busy.current) return;
      drag.current = { startX: e.clientX, startY: e.clientY, dx: 0, active: false, moved: false };
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.active) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
        d.active = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }
      d.dx = dx;
      d.moved = true;
      setAnimate(false);
      setDragX(dx);
    },
    onPointerUp: () => {
      const d = drag.current;
      drag.current = null;
      if (!d || !d.active) return;
      setAnimate(true);
      setDragX(0);
      if (d.dx <= -DRAG_THRESHOLD) move(1);
      else if (d.dx >= DRAG_THRESHOLD) move(-1);
      // Keep the link under the pointer from firing after a drag.
      const stopClick = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      window.addEventListener("click", stopClick, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", stopClick, { capture: true }), 0);
    },
    onPointerCancel: () => {
      drag.current = null;
      setAnimate(true);
      setDragX(0);
    },
  };

  const index = (((pos - count * MIDDLE) % count) + count) % count;

  const trackStyle: React.CSSProperties = {
    transform: `translate3d(${-pos * step + dragX}px, 0, 0)`,
    transition: animate ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)` : "none",
    touchAction: "pan-y",
  };

  return { index, next, prev, trackRef, itemRef, trackStyle, pointerHandlers, copies: COPIES };
}

type LoopTrackProps<T> = {
  carousel: ReturnType<typeof useLoopCarousel>;
  items: T[];
  render: (item: T, i: number) => React.ReactNode;
  /** Width classes for each slide, e.g. "w-[217px]". */
  itemClassName: string;
  /** Gap classes for the row, e.g. "gap-6". */
  gapClassName: string;
  /** Classes for the clipping viewport (padding sets where the first slide starts). */
  className?: string;
  label: string;
};

export function LoopTrack<T>({ carousel, items, render, itemClassName, gapClassName, className = "", label }: LoopTrackProps<T>) {
  const all = Array.from({ length: carousel.copies }, (_, c) => items.map((item, i) => ({ item, i, c }))).flat();
  return (
    <div
      className={`overflow-hidden select-none ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") carousel.next();
        if (e.key === "ArrowLeft") carousel.prev();
      }}
    >
      <div
        ref={carousel.trackRef}
        className={`flex cursor-grab active:cursor-grabbing ${gapClassName}`}
        style={carousel.trackStyle}
        {...carousel.pointerHandlers}
      >
        {all.map(({ item, i, c }) => (
          <div
            key={`${c}-${i}`}
            ref={c === 0 && i === 0 ? carousel.itemRef : undefined}
            className={`shrink-0 ${itemClassName}`}
            onDragStart={(e) => e.preventDefault()}
          >
            {render(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
