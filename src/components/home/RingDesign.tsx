"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import { useState } from "react";
import DesignPanel from "../design/DesignPanel";
import { ringImage, ringStyles } from "@/lib/ring-styles";

const steps = [
  { icon: "/images/icons/step-01.svg", label: "Pick a starting style" },
  { icon: "/images/icons/step-02.svg", label: "Choose your stone & metal" },
  { icon: "/images/icons/step-03.svg", label: "Finalize with our designer" },
];

type RingDesignProps = { title?: string; intro?: string };

export default function RingDesign({
  title = "Personalized Ring Design",
  intro = "Start with a style you love, then make it yours. Every ring below can be customized with the stone, metal, and details you choose.",
}: RingDesignProps) {
  // null = closed; "" = open at step 1 with no style; otherwise the chosen style.
  const [panelStyle, setPanelStyle] = useState<string | null>(null);

  return (
    <section id="design-your-ring" className="scroll-mt-[110px] bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">{title}</h2>
          <p className="text-[16px] leading-[1.5]">{intro}</p>
        </div>

        <ol data-reveal-stagger className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-4 desktop:gap-6">
          {steps.map((s, i) => (
            <li key={s.label} className="flex items-center gap-4 desktop:gap-6">
              <span className="flex items-center gap-3">
                <img src={s.icon} alt={`Step ${i + 1}`} className="size-9" />
                <span className="text-[16px] leading-[1.5] font-bold whitespace-nowrap">{s.label}</span>
              </span>
              {i < steps.length - 1 && <span aria-hidden className="hidden h-px w-10 bg-black/25 lg:block desktop:w-14" />}
            </li>
          ))}
        </ol>

        <div data-reveal-stagger="zoom" className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
          {ringStyles.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => setPanelStyle(r.name)}
              aria-label={`Start with the ${r.name} style`}
              className="group relative flex h-[168px] cursor-pointer flex-col items-center justify-center gap-[14px] rounded-[8px] bg-white px-3 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_0_1.5px_#000,0_12px_24px_rgba(0,0,0,0.12)] focus-visible:shadow-[0_0_0_1.5px_#000] focus-visible:outline-none"
            >
              <span className="flex h-[100px] w-full items-center justify-center transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  src={ringImage(r.slug)}
                  alt={`${r.name} ring`}
                  width={r.w ?? 230}
                  height={r.h ?? 100}
                  className="max-h-full w-auto max-w-full object-contain"
                  style={{ height: r.h ?? 100 }}
                />
              </span>
              <span className="text-[14px] leading-[1.5] font-bold whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-2">
                {r.name}
              </span>
            </button>
          ))}
        </div>

        <button
          data-reveal
          type="button"
          onClick={() => setPanelStyle("")}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] font-bold whitespace-nowrap text-white transition-colors hover:bg-neutral-800"
        >
          Book a Design Appointment
        </button>
      </div>

      {panelStyle !== null && <DesignPanel initialStyle={panelStyle || undefined} onClose={() => setPanelStyle(null)} />}
    </section>
  );
}
