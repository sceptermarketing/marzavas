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
};

export default function Faq({
  items = faqsFor("home"),
  title = "Frequently Asked Questions",
  intro = "Answers to the questions our clients ask most often, from custom design to care and repair.",
  schema = true,
}: FaqProps) {
  const [open, setOpen] = useState(0);
  const faqs = items;

  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 pt-0 pb-12 md:pb-16 lg:pt-10 lg:pb-20 laptop:px-10 desktop:px-20">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">{title}</h2>
          {intro && <p className="text-[16px] leading-[1.5]">{intro}</p>}
        </div>
        <div className="flex w-full max-w-[890px] flex-col gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-[12px] bg-faq">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full cursor-pointer items-center justify-center gap-[10px] p-6 text-left"
                >
                  <span className="flex flex-1 flex-col gap-[10px] leading-[1.5]">
                    <span className="text-[18px] md:text-[20px]">{f.q}</span>
                    {isOpen && (
                      <span id={`faq-${i}`} className="text-[16px]">
                        {f.a}
                      </span>
                    )}
                  </span>
                  {isOpen ? (
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[60px] bg-charcoal shadow-[inset_4px_0_4px_rgba(87,87,87,0.4),inset_-4px_0_4px_rgba(87,87,87,0.4),inset_0_4px_4px_rgba(87,87,87,0.4),inset_0_-4px_4px_rgba(87,87,87,0.4)]">
                      <Icon {...icons.chevronUpWhite} size={32} className="rotate-180" />
                    </span>
                  ) : (
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[60px] bg-white">
                      <Icon {...icons.chevronDownLg} size={32} />
                    </span>
                  )}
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
