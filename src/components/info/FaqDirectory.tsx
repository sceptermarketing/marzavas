"use client";

import { useMemo, useState } from "react";
import Icon, { icons } from "../Icon";

export type FaqGroup = { id: string; title: string; items: { q: string; a: string }[] };

/** FAQs page: topic pills, a search box, and the accordion from the Figma FAQ block (2040:7291). */
export default function FaqDirectory({ groups }: { groups: FaqGroup[] }) {
  const [topic, setTopic] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(groups[0]?.items[0]?.q ?? null);

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return groups
      .filter((g) => topic === "all" || g.id === topic)
      .map((g) => ({
        ...g,
        items: g.items.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w))),
      }))
      .filter((g) => g.items.length);
  }, [groups, topic, query]);
  const count = shown.reduce((n, g) => n + g.items.length, 0);
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const pill = (id: string, label: string, n: number) => (
    <button
      key={id}
      type="button"
      aria-pressed={topic === id}
      onClick={() => setTopic(id)}
      className={`flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-[15px] leading-none whitespace-nowrap transition-colors ${
        topic === id ? "border-black bg-black text-white" : "border-black/15 bg-white hover:border-black"
      }`}
    >
      {label}
      <span className={`text-[13px] ${topic === id ? "text-white/70" : "text-black/50"}`}>{n}</span>
    </button>
  );

  return (
    <section id="questions" className="scroll-mt-[110px] bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-10 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">How can we help?</h2>
          <p className="max-w-[648px] text-[16px] leading-[1.5]">
            Search our most-asked questions or browse by topic. Can’t find it? Our Lorain team is one call away.
          </p>
        </div>

        <div data-reveal className="flex w-full max-w-[890px] flex-col gap-5">
          <label className="relative block">
            <span className="sr-only">Search questions</span>
            <span className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2">
              <Icon {...icons.search} size={22} />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, e.g. resizing, appointments, watches"
              className="h-[60px] w-full rounded-[12px] border border-black/15 bg-white pr-5 pl-14 text-[16px] placeholder:text-black/50 focus:border-black focus:outline-none"
            />
          </label>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0">
            {pill("all", "All topics", total)}
            {groups.map((g) => pill(g.id, g.title, g.items.length))}
          </div>
        </div>

        <div className="flex w-full max-w-[890px] flex-col gap-12">
          <p aria-live="polite" className="sr-only">
            {count} questions shown
          </p>
          {shown.map((g) => (
            <div key={g.id} className="flex flex-col gap-4">
              <h3 className="flex items-center gap-4 font-serif text-[28px] leading-[1.2] font-bold md:text-[32px]">
                {g.title}
                <span aria-hidden className="h-px flex-1 bg-black/10" />
              </h3>
              {g.items.map((f) => {
                const isOpen = open === f.q;
                const id = `faq-${g.id}-${g.items.indexOf(f)}`;
                return (
                  <div key={f.q} className="rounded-[12px] bg-faq">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? null : f.q)}
                      className="flex w-full cursor-pointer items-start justify-center gap-[10px] p-6 text-left"
                    >
                      <span className="flex flex-1 flex-col leading-[1.5]">
                        <span className="flex min-h-12 items-center text-[18px] md:text-[20px]">{f.q}</span>
                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span id={id} aria-hidden={!isOpen} className="overflow-hidden">
                            <span className="block pt-[10px] text-[16px]">{f.a}</span>
                          </span>
                        </span>
                      </span>
                      <span
                        className={`relative flex size-12 shrink-0 items-center justify-center rounded-[60px] transition-[background-color,box-shadow] duration-300 ${
                          isOpen
                            ? "bg-charcoal shadow-[inset_4px_0_4px_rgba(87,87,87,0.4),inset_-4px_0_4px_rgba(87,87,87,0.4),inset_0_4px_4px_rgba(87,87,87,0.4),inset_0_-4px_4px_rgba(87,87,87,0.4)]"
                            : "bg-white"
                        }`}
                      >
                        <span className={`absolute transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}>
                          <Icon {...icons.chevronUpWhite} size={32} className="rotate-180" />
                        </span>
                        <span className={`absolute transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}>
                          <Icon {...icons.chevronDownLg} size={32} />
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
          {!count && (
            <div className="flex flex-col items-center gap-3 rounded-[12px] bg-faq p-10 text-center">
              <p className="font-serif text-[28px] leading-[1.2] font-bold">No questions match “{query}”.</p>
              <p className="text-[16px] leading-[1.5]">Try another word, or call us and we’ll answer it ourselves.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
