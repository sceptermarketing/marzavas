"use client";

import { useState } from "react";
import Icon, { icons } from "../Icon";

const faqs = [
  {
    q: "How do I start a custom jewelry design?",
    a: "Begin with a conversation. Share your inspiration, budget, and timeline, and our team will guide you through sketches, stone selection, and every detail until your piece is complete.",
  },
  {
    q: "Do you offer jewelry repair and watch service?",
    a: "Yes. We handle ring sizing, stone tightening, chain repair and restoration, plus careful service and repair for watches and clocks.",
  },
  {
    q: "Can I schedule a private consultation?",
    a: "Absolutely. Book an in-store or virtual appointment and we’ll set aside time to talk through your ideas one-on-one.",
  },
  {
    q: "How should I care for my jewelry at home?",
    a: "Store pieces separately, remove them before swimming or cleaning, and wipe them with a soft cloth. Bring them in for a free inspection and cleaning any time.",
  },
  {
    q: "Do you work with existing stones or family heirlooms?",
    a: "Yes. We can reset heirloom stones or redesign family pieces into something new while keeping what makes them meaningful.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-4 pt-10 pb-20 md:px-20">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Frequently Asked Questions</h2>
          <p className="text-[16px] leading-[1.5]">
            Answers to the questions our clients ask most often, from custom design to care and repair.
          </p>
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
    </section>
  );
}
