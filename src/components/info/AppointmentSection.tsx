/* eslint-disable @next/next/no-img-element */
import AppointmentForm from "./AppointmentForm";
import { site } from "@/lib/site";

const prep = [
  "Pieces you’d like us to look at, size, or repair",
  "Photos or sketches of designs you love",
  "A rough budget, so we can show you the right pieces",
  "A ring that fits well, if you’re unsure of your size",
];

/** Appointment request form beside visit details (layout of the Contact Us form section, Figma 2040:7979). */
export default function AppointmentSection() {
  return (
    <section id="book" className="scroll-mt-[110px] bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-8 px-5 py-12 md:py-16 lg:flex-row lg:items-start lg:gap-12 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal className="flex flex-col gap-6 rounded-[16px] bg-surface p-6 md:p-10 lg:w-[59.375%] lg:shrink-0">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[36px]">Request an appointment</h2>
            <p className="text-[16px] leading-[1.5]">Pick a day and a time of day that suits you. We’ll reach out to confirm.</p>
          </div>
          <AppointmentForm />
        </div>

        <div
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="flex min-w-0 flex-1 flex-col gap-6 lg:sticky lg:top-[130px]"
        >
          <div className="flex flex-col gap-6 rounded-[16px] bg-charcoal p-6 text-white md:p-8">
            <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[36px]">Visit the store</h2>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-[18px] leading-[1.5] hover:underline">
              <img src="/images/icons/marker-pin.svg" alt="" className="mt-[2px] size-6 shrink-0 invert" />
              {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
            </a>
            <a href={site.phoneHref} className="flex items-center gap-3 text-[18px] leading-[1.5] hover:underline">
              <img src="/images/icons/phone.svg" alt="" className="size-6 shrink-0 invert" />
              {site.phone}
            </a>
            <div className="flex items-start gap-3">
              <img src="/images/icons/clock.svg" alt="" className="mt-[2px] size-6 shrink-0" />
              <dl className="flex flex-1 flex-col gap-2 text-[16px] leading-[1.5]">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt>{h.days}</dt>
                    <dd className="text-white/80">{h.label}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt>Sun</dt>
                  <dd className="text-white/80">Closed</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-[16px] bg-surface p-6 md:p-8">
            <h3 className="font-serif text-[28px] leading-[1.2] font-bold">What to bring</h3>
            <ul className="flex flex-col gap-3">
              {prep.map((p) => (
                <li key={p} className="flex items-start gap-[14px] text-[16px] leading-[1.6]">
                  <span aria-hidden className="mt-[10px] size-[5px] shrink-0 rotate-45 bg-black" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
