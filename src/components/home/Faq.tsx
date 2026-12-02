"use client";

import { useState } from "react";
import Icon, { icons } from "../Icon";
import { faqsFor, type Faq as FaqItem } from "@/lib/faqs";

type FaqProps = {
  items?: Pick<FaqItem, "q" | "a">[];
  title?: string;
  intro?: string;
  /** Adds FAQPage structured data (use once per page). */
  schema?: boolean;
  /**
   * Top padding: "after-white" (default) when a white section is above, so the two don't double up;
   * "flush" drops it on desktop too; "full" is the standard section padding (after a grey section).
   */
  spacing?: "after-white" | "flush" | "full";
  /** Last section before the footer, which brings its own top padding. */
  last?: boolean;
};

export default function Faq({
  items = faqsFor("home"),
  title = "Frequently Asked Questions",
  intro = "Answers to the questions our clients ask most often, from custom design to care and repair.",
  schema = true,
  spacing = "after-white",
  last = false,
}: FaqProps) {
  const [open, setOpen] = useState(0);
  const faqs = items;

  return (
    <section className="bg-white">
      <div className={`mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 ${{ "after-white": "pt-0 lg:pt-10", flush: "pt-0 lg:pt-0", full: "pt-12 md:pt-16 lg:pt-20" }[spacing]} ${last ? "pb-0" : "pb-12 md:pb-16 lg:pb-20"} laptop:px-10 desktop:px-20`}>
        <div data-reveal-stagger className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">{title}</h2>
          {intro && <p className="text-[16px] leading-[1.5]">{intro}</p>}
        </div>
        <div data-reveal-stagger className="flex w-full max-w-[890px] flex-col gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-[12px] bg-faq">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full cursor-pointer items-start justify-center gap-[10px] p-6 text-left"
                >
                  <span className="flex flex-1 flex-col leading-[1.5]">
                    {/* Question row is as tall as the 48px button, so the button stays put while the answer animates */}
                    <span className="flex min-h-12 items-center text-[18px] md:text-[20px]">{f.q}</span>
                    {/* Answer stays in the page; its row animates 0fr → 1fr for a smooth open/close */}
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span id={`faq-${i}`} aria-hidden={!isOpen} className="overflow-hidden">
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
      </div>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      )}
    </section>
  );
}
