"use client";

import { useState } from "react";

/** US ring sizes 3–13 in half sizes. Inside diameter follows the standard US scale (11.63 mm + 0.8128 mm per size). */
const sizes = Array.from({ length: 21 }, (_, i) => {
  const us = 3 + i / 2;
  const diameter = 11.63 + 0.8128 * us;
  const circumference = Math.PI * diameter;
  return { us, diameter, circumference, eu: Math.round(circumference) };
});

const fmtUs = (n: number) => (Number.isInteger(n) ? String(n) : `${Math.floor(n)}½`);

/** Ring size chart with a converter: type a measurement, the closest size lights up. */
export default function SizeChart() {
  const [unit, setUnit] = useState<"circumference" | "diameter">("circumference");
  const [value, setValue] = useState("");
  const mm = parseFloat(value.replace(",", "."));
  const valid = Number.isFinite(mm) && mm > 0;
  const match = valid
    ? sizes.reduce((best, s) => (Math.abs(s[unit] - mm) < Math.abs(best[unit] - mm) ? s : best), sizes[0])
    : null;
  const outOfRange = valid && match && Math.abs(match[unit] - mm) > (unit === "diameter" ? 0.6 : 1.8);

  return (
    <section id="size-chart" className="scroll-mt-[110px] bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:flex-row lg:items-start lg:gap-12 lg:py-20 laptop:px-10 desktop:px-20">
        {/* Converter */}
        <div data-reveal className="flex flex-col gap-6 rounded-[16px] bg-charcoal p-6 text-white md:p-10 lg:sticky lg:top-[130px] lg:w-[40%] lg:shrink-0">
          <div className="flex flex-col gap-3">
            <p className="text-[12px] leading-[1.5] font-bold tracking-[1.92px] uppercase text-white/70">Size finder</p>
            <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[40px]">Turn a measurement into a size.</h2>
            <p className="text-[16px] leading-[1.5] text-white/80">
              Measure around your finger, or across the inside of a ring that already fits, and enter it in millimeters.
            </p>
          </div>
          <div role="radiogroup" aria-label="What did you measure?" className="grid grid-cols-2 gap-1 rounded-[12px] bg-white/10 p-1">
            {(["circumference", "diameter"] as const).map((u) => (
              <button
                key={u}
                type="button"
                role="radio"
                aria-checked={unit === u}
                onClick={() => setUnit(u)}
                className={`h-11 cursor-pointer rounded-[10px] text-[15px] font-bold transition-colors ${unit === u ? "bg-white text-black" : "text-white/80 hover:text-white"}`}
              >
                {u === "circumference" ? "Around finger" : "Across a ring"}
              </button>
            ))}
          </div>
          <label className="flex flex-col gap-[10px]">
            <span className="text-[14px] leading-[1.5] font-bold">{unit === "circumference" ? "Finger circumference (mm)" : "Ring inside diameter (mm)"}</span>
            <input
              inputMode="decimal"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={unit === "circumference" ? "e.g. 54" : "e.g. 17.3"}
              className="h-[60px] rounded-[8px] border border-white/20 bg-white/5 px-[18px] text-[18px] text-white placeholder:text-white/40 focus:border-white focus:outline-none"
            />
          </label>
          <div aria-live="polite" className="flex min-h-[104px] items-center gap-5 rounded-[12px] border border-white/15 p-5">
            {match && !outOfRange ? (
              <>
                <span className="font-serif text-[56px] leading-none font-bold">{fmtUs(match.us)}</span>
                <span className="text-[15px] leading-[1.5] text-white/80">
                  Your closest US size. That’s about EU {match.eu}. If you fall between sizes, choose the larger one.
                </span>
              </>
            ) : (
              <span className="text-[15px] leading-[1.5] text-white/70">
                {outOfRange ? "That’s outside our chart. Visit us and we’ll measure you in a minute." : "Your size will appear here."}
              </span>
            )}
          </div>
        </div>

        {/* Chart */}
        <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="min-w-0 flex-1">
          <div className="mb-6 flex flex-col gap-3">
            <h2 className="heading-xl">Ring size chart</h2>
            <p className="text-[16px] leading-[1.5]">Standard US sizes with their inside diameter and circumference.</p>
          </div>
          <div className="overflow-hidden rounded-[16px] bg-white">
            <table className="w-full text-left text-[15px] leading-[1.5] md:text-[16px]">
              <thead className="bg-black text-white">
                <tr>
                  <th scope="col" className="px-3 py-4 font-bold whitespace-nowrap md:px-6">US size</th>
                  <th scope="col" className="px-3 py-4 font-bold whitespace-nowrap md:px-6">Diameter</th>
                  <th scope="col" className="px-3 py-4 font-bold whitespace-nowrap md:px-6">Circumference</th>
                  <th scope="col" className="px-3 py-4 font-bold whitespace-nowrap md:px-6">EU</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((s) => {
                  const hit = match && !outOfRange && match.us === s.us;
                  return (
                    <tr
                      key={s.us}
                      aria-current={hit ? "true" : undefined}
                      className={`border-t border-black/[0.06] transition-colors ${hit ? "bg-black/[0.08] font-bold" : "even:bg-black/[0.02]"}`}
                    >
                      <td className="px-3 py-3 font-serif text-[20px] font-bold md:px-6">{fmtUs(s.us)}</td>
                      <td className="px-3 py-3 md:px-6">{s.diameter.toFixed(1)} mm</td>
                      <td className="px-3 py-3 md:px-6">{s.circumference.toFixed(1)} mm</td>
                      <td className="px-3 py-3 md:px-6">{s.eu}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[14px] leading-[1.5] text-black/60">
            Printed and online charts are a guide. For an engagement ring or a wide band, a fitting in our Lorain store is the surest way to get it right.
          </p>
        </div>
      </div>
    </section>
  );
}
