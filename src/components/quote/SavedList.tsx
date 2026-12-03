"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import RingCard from "../engagement/RingCard";
import type { Ring } from "@/lib/ring-collections";
import { onSavedChange, readSaved, writeSaved } from "@/lib/saved";

export type SavedItem = { id: string; ring: Ring; alt: string; fit: "cover" | "contain"; kind: string };

/** The visitor's saved designs (from this browser), newest first, with Remove and Request a Quote. */
export default function SavedList({ items }: { items: SavedItem[] }) {
  const [ids, setIds] = useState<string[] | null>(null);
  useEffect(() => {
    const sync = () => setIds(readSaved());
    sync();
    return onSavedChange(sync);
  }, []);

  if (ids === null) return <div className="min-h-[240px]" aria-busy />;

  const byId = new Map(items.map((i) => [i.id, i]));
  const saved = [...ids].reverse().map((id) => byId.get(id)).filter((i): i is SavedItem => !!i);

  if (!saved.length)
    return (
      <div className="flex flex-col items-center gap-4 rounded-[16px] bg-surface px-6 py-16 text-center">
        <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden>
          <path d="M6.5 4h11v16.5L12 16l-5.5 4.5V4z" />
        </svg>
        <p className="font-serif text-[28px] leading-[1.2] font-bold">No saved designs yet</p>
        <p className="max-w-[460px] text-[16px] leading-[1.5]">
          Tap the bookmark on any ring, band, necklace, bracelet or earring to keep it here while you decide.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/engagement-rings" className="rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] font-bold text-white hover:bg-neutral-800">
            Browse Engagement Rings
          </Link>
          <Link href="/rings" className="rounded-[12px] px-6 py-4 text-[16px] leading-[normal] font-bold underline hover:opacity-70">
            Browse Rings
          </Link>
        </div>
      </div>
    );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[16px] leading-[1.45] font-medium md:text-[18px]" aria-live="polite">
          {saved.length} saved {saved.length === 1 ? "design" : "designs"}
        </p>
        <button type="button" onClick={() => writeSaved([])} className="cursor-pointer text-[14px] font-bold underline hover:opacity-70">
          Clear all
        </button>
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {saved.map((s) => (
          <li key={s.id} className="relative">
            <p className="mb-2 text-[11px] leading-[1.5] font-bold tracking-[1px] text-black/60 uppercase">{s.kind}</p>
            <RingCard ring={s.ring} href={s.id} alt={s.alt} fit={s.fit} />
            <button
              type="button"
              onClick={() => writeSaved(readSaved().filter((x) => x !== s.id))}
              aria-label={`Remove ${s.ring.name} from saved designs`}
              title="Remove"
              className="absolute top-9 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-white sm:top-10 sm:right-4"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
                <path d="M6.5 4h11v16.5L12 16l-5.5 4.5V4z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-start gap-4 rounded-[6px] bg-[#f4f4f4] px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-7">
        <div className="flex flex-col gap-[6px]">
          <p className="font-serif text-[26px] leading-[1.2] font-bold md:text-[30px]">Ready to talk it through?</p>
          <p className="text-[14px] leading-[1.5]">Open any design to request a quote, or bring your saved list to a consultation.</p>
        </div>
        <Link href="/contact" className="flex h-[54px] items-center rounded-[12px] bg-black px-6 text-[16px] font-bold text-white hover:bg-neutral-800">
          Book a consultation
        </Link>
      </div>
    </div>
  );
}
