/* eslint-disable @next/next/no-img-element */
import ContactForm from "./ContactForm";
import { fullAddress, site } from "@/lib/site";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const fmt = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${h < 12 ? "AM" : "PM"}`;
};
/** Office hours per day, from the store hours in site.ts. */
const hours = days.map((day) => {
  const slot = site.hours.find((h) => (h.schema as readonly string[]).includes(day));
  return { day, value: slot ? `${fmt(slot.opens)} - ${fmt(slot.closes)}` : null };
});

/** Figma "Contact Us" › inquiry form + location and office hours (2040:7979). */
export default function ContactSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-8 px-5 py-12 md:py-16 lg:flex-row lg:items-stretch lg:gap-12 lg:py-20 laptop:px-10 desktop:px-20">
        {/* Inquiry form */}
        <div data-reveal className="flex flex-col gap-6 rounded-[16px] bg-surface p-6 md:p-10 lg:w-[59.375%] lg:shrink-0">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[36px]">How can we help?</h2>
            <p className="text-[16px] leading-[1.5]">Tell us a little about what you have in mind.</p>
          </div>
          <ContactForm />
        </div>

        {/* Location and office hours */}
        <div
          id="visit-us"
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="flex min-w-0 flex-1 scroll-mt-[110px] flex-col justify-between gap-[22px] rounded-[16px] bg-surface p-6 md:p-8"
        >
          <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[36px]">Contact Us</h2>
          <a href={site.phoneHref} className="flex items-center gap-3 text-[18px] leading-[1.2] text-[#292929] hover:underline">
            <img src="/images/icons/phone.svg" alt="" className="size-6 shrink-0" />
            {site.phone}
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[18px] leading-[1.6] text-[#292929] hover:underline"
          >
            <img src="/images/icons/marker-pin.svg" alt="" className="size-6 shrink-0" />
            {site.address.street} {site.address.city}, {site.address.region} {site.address.postalCode}
          </a>
          <div className="relative h-[260px] w-full shrink-0 overflow-hidden rounded-[16px] border-[6px] border-white bg-neutral-100">
            <iframe
              title={`Map of ${site.name}, ${fullAddress}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${fullAddress}`)}&z=16&output=embed`}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <h2 className="font-serif text-[32px] leading-[1.2] font-bold md:text-[36px]">Office Hours</h2>
          <dl className="flex flex-col gap-3 text-[16px] leading-[1.6]">
            {hours.map((h) => (
              <div key={h.day} className="flex items-center justify-between gap-4">
                <dt>{h.day}</dt>
                <dd className={`text-right ${h.value ? "" : "text-[#f22]"}`}>{h.value ?? "CLOSED"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
