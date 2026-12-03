"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from "react";
import RingCard from "./RingCard";
import GuidanceBar from "./GuidanceBar";
import { copyOf, ringHref, type RingCollection } from "@/lib/ring-collections";
import { metalTones, stoneColors, type CatalogRing, type MetalTone, type StoneColor } from "@/lib/catalog";

const PAGE = 12;
const sortIds = ["featured", "asc", "desc"] as const;
type SortId = (typeof sortIds)[number];

/* Figma toolbar buttons: #f6f6f6, 12px radius, 16/12 padding, 16px medium text. */
const toolButton =
  "flex cursor-pointer items-center justify-center gap-[10px] rounded-[12px] bg-surface px-4 py-3 text-[16px] leading-[1.45] font-medium text-[#202824] transition-colors hover:bg-neutral-200 aria-expanded:bg-neutral-200";

function Chip<T extends string>({ value, on, toggle }: { value: T; on: boolean; toggle: (v: T) => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => toggle(value)}
      className={`cursor-pointer rounded-full border px-4 py-2 text-[14px] leading-[1.5] transition-colors ${
        on ? "border-black bg-black text-white" : "border-black/15 bg-white hover:border-black"
      }`}
    >
      {value}
    </button>
  );
}

/**
 * Figma "Engagement Rings" (2062:26157) collection with search/filter/sort toolbar and Load More,
 * for collections too large to show at once (the Rings page).
 */
export default function RingCatalog({
  collection,
  layout = "count",
}: {
  collection: RingCollection;
  /** "count": "N Styles Found" toolbar (Figma Engagement Rings); "bands": Filter left, Sort right, centered Load More with progress (Figma Men's Wedding Bands). */
  layout?: "count" | "bands";
}) {
  const all = collection.rings as CatalogRing[];
  const bands = layout === "bands";
  const copy = copyOf(collection);
  const [one, many] = copy.unit;
  const sorts = sortIds.map((id) => ({
    id,
    label: id === "featured" ? "Featured" : `${copy.numberLabel}: ${id === "asc" ? "low to high" : "high to low"}`,
  }));
  const numberWord = copy.numberLabel.split(" ")[0].toLowerCase();
  const altOf = (r: CatalogRing) => (numberWord ? `${r.name}, ${numberWord} ${r.code}` : r.name);
  // Only offer filter options this collection actually has.
  const metalChoices = metalTones.filter((m) => all.some((r) => r.metal === m));
  const stoneChoices = stoneColors.filter((s) => all.some((r) => r.stone === s));
  const [metals, setMetals] = useState<MetalTone[]>([]);
  const [stones, setStones] = useState<StoneColor[]>([]);
  const [sort, setSort] = useState<SortId>("featured");
  const [shown, setShown] = useState(PAGE);
  const [panel, setPanel] = useState<"filter" | "sort" | null>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const filtered = all.filter((r) => (!metals.length || metals.includes(r.metal)) && (!stones.length || stones.includes(r.stone)));
    if (sort === "asc") return [...filtered].sort((a, b) => a.number - b.number);
    if (sort === "desc") return [...filtered].sort((a, b) => b.number - a.number);
    return filtered;
  }, [all, metals, stones, sort]);

  const toggle = <T,>(set: React.Dispatch<React.SetStateAction<T[]>>) => (v: T) => {
    set((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
    setShown(PAGE);
  };
  const clear = () => {
    setMetals([]);
    setStones([]);
    setShown(PAGE);
  };
  const active = metals.length + stones.length;

  // Close the sort menu on outside click or Escape.
  useEffect(() => {
    if (panel !== "sort") return;
    const onDown = (e: MouseEvent) => {
      if (!sortRef.current?.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  const visible = list.slice(0, shown);

  return (
    <section id="ring-styles" className="scroll-mt-[110px] bg-white">
      <div className={`mx-auto flex w-full max-w-[1920px] flex-col px-5 py-12 md:py-16 lg:py-[72px] laptop:px-10 desktop:px-20 ${bands ? "gap-6" : "gap-12"}`}>
        <div data-reveal-stagger className="flex flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">{copy.heading}</h2>
          <p className="text-[16px] leading-[1.5]">{collection.intro}</p>
        </div>

        {/* Toolbar */}
        <div data-reveal className="flex flex-col gap-4">
          <div className="flex min-h-[50px] flex-wrap items-center justify-between gap-3">
            {!bands && (
              <p aria-live="polite" className="text-[16px] leading-[1.45] font-medium text-[#171b18] md:text-[18px]">
                {list.length} {list.length === 1 ? one : many} Found
              </p>
            )}
            {copy.filterable && (
              <div className={`flex items-center gap-3 ${bands ? "w-full justify-between" : "ml-auto"}`}>
                <button
                  type="button"
                  aria-expanded={panel === "filter"}
                  aria-controls="ring-filters"
                  onClick={() => setPanel(panel === "filter" ? null : "filter")}
                  className={toolButton}
                >
                  Filter{active ? ` (${active})` : ""}
                  <img src="/images/icons/filter-lines.svg" alt="" className="size-6" />
                </button>
                <div ref={sortRef} className="relative">
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={panel === "sort"}
                    onClick={() => setPanel(panel === "sort" ? null : "sort")}
                    className={toolButton}
                  >
                    Sort By
                    <img
                      src="/images/icons/chevron-down-mini.svg"
                      alt=""
                      className={`size-5 transition-transform duration-300 ${panel === "sort" ? "rotate-180" : ""}`}
                    />
                  </button>
                  {panel === "sort" && (
                    <ul
                      role="listbox"
                      aria-label={`Sort ${many.toLowerCase()}`}
                      className="absolute top-[calc(100%+8px)] right-0 z-20 w-[min(260px,calc(100vw-40px))] overflow-hidden rounded-[12px] border border-black/10 bg-white py-2 shadow-[0_12px_24px_rgba(0,0,0,0.12)] motion-safe:animate-[fade-in_150ms_ease-out]"
                    >
                      {sorts.map((s) => (
                        <li key={s.id} role="option" aria-selected={sort === s.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSort(s.id);
                              setShown(PAGE);
                              setPanel(null);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-[14px] leading-[1.5] hover:bg-surface ${
                              sort === s.id ? "font-bold" : ""
                            }`}
                          >
                            {s.label}
                            {sort === s.id && <span aria-hidden>✓</span>}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>

          {panel === "filter" && (
            <div id="ring-filters" className="flex flex-col gap-5 rounded-[12px] bg-surface p-5 motion-safe:animate-[fade-in_150ms_ease-out] md:p-6">
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-[14px] leading-[1.5] font-bold">{copy.filterLabels[0]}</legend>
                <div className="flex flex-wrap gap-2">
                  {metalChoices.map((m) => (
                    <Chip key={m} value={m} on={metals.includes(m)} toggle={toggle(setMetals)} />
                  ))}
                </div>
              </fieldset>
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-[14px] leading-[1.5] font-bold">{copy.filterLabels[1]}</legend>
                <div className="flex flex-wrap gap-2">
                  {stoneChoices.map((s) => (
                    <Chip key={s} value={s} on={stones.includes(s)} toggle={toggle(setStones)} />
                  ))}
                </div>
              </fieldset>
              {active > 0 && (
                <button type="button" onClick={clear} className="cursor-pointer self-start text-[14px] leading-[1.5] font-bold underline hover:opacity-70">
                  Clear all filters
                </button>
              )}
            </div>
          )}
          <span aria-hidden className="h-px w-full bg-[#ddddda]" />
        </div>

        {visible.length ? (
          <ul data-reveal-stagger className={`grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 ${bands ? "" : "lg:gap-y-12"}`}>
            {visible.map((r, i) => (
              <li key={r.slug} className={i >= PAGE ? "motion-safe:animate-[fade-in_400ms_ease-out]" : ""}>
                <RingCard ring={r} href={ringHref(collection, r.slug)} alt={altOf(r)} fit="cover" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-[16px] leading-[1.5]">No {many.toLowerCase()} match those filters.</p>
            <button type="button" onClick={clear} className="cursor-pointer text-[14px] font-bold underline hover:opacity-70">
              Clear all filters
            </button>
          </div>
        )}

        {list.length > 0 &&
          (bands ? (
            <div className="flex flex-col items-center gap-[10px]">
              <p aria-live="polite" className="text-[13px] leading-[18px] text-black/60">
                Showing {visible.length} of {list.length} {(list.length === 1 ? one : many).toLowerCase()}
              </p>
              <span aria-hidden className="relative h-[2px] w-40 bg-black/20">
                <span className="absolute inset-y-0 left-0 bg-black transition-[width] duration-500" style={{ width: `${(visible.length / list.length) * 100}%` }} />
              </span>
              {visible.length < list.length && (
                <button
                  type="button"
                  onClick={() => setShown((n) => n + PAGE)}
                  className="h-[54px] cursor-pointer rounded-[12px] bg-black px-6 text-[16px] leading-[normal] font-bold text-white transition-colors hover:bg-neutral-800"
                >
                  Load More {many}
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-[18px]">
              <p className="text-[12px] leading-[1.5] text-[#626262]">
                Showing {visible.length} of {list.length} {(list.length === 1 ? one : many).toLowerCase()}
              </p>
              {visible.length < list.length && (
                <button
                  type="button"
                  onClick={() => setShown((n) => n + PAGE)}
                  className="w-full cursor-pointer rounded-[3px] bg-surface px-5 py-[15px] text-[13px] leading-[1.5] font-medium text-[#202824] transition-colors hover:bg-neutral-200"
                >
                  Load More {many}
                </button>
              )}
            </div>
          ))}

        {bands ? (
          <div className="mt-6">
            <GuidanceBar />
          </div>
        ) : (
          <GuidanceBar />
        )}
      </div>
    </section>
  );
}
