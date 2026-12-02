import Button from "../Button";
import type { Ring, RingCollection } from "@/lib/ring-collections";

/** Figma "Classic solitaire — Product detail" › Design details (2026:18806). */
export default function DesignDetails({ ring, collection }: { ring: Ring; collection: RingCollection }) {
  const rows = [
    ["Style", ring.style],
    ["Center stone", "Selected with you"],
    ["Metal", "Explore options in store"],
    ["Customization", "Stone, setting & metal"],
  ];
  return (
    <section id="design-details" className="scroll-mt-[110px] bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-10 px-5 py-12 md:py-16 lg:flex-row lg:items-center lg:gap-12 lg:py-16 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex flex-col items-start gap-[18px] lg:w-[46.25%] lg:shrink-0">
          <h2 className="heading-xl">
            {collection.headline[0]}
            <br />
            {collection.headline[1]}
          </h2>
          <p className="max-w-[560px] text-[16px] leading-[1.5]">{ring.details[0]}</p>
          <p className="max-w-[560px] text-[16px] leading-[1.5]">{ring.details[1]}</p>
          <Button href="/contact" className="h-[54px]">
            Book a consultation
          </Button>
        </div>

        <div data-reveal="right" className="flex w-full min-w-0 flex-1 flex-col gap-4 rounded-[16px] bg-surface p-6">
          <h3 className="font-serif text-[28px] leading-[1.2] font-bold">Design at a glance</h3>
          <dl className="flex flex-col gap-4">
            {rows.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-4">
                <div className="flex gap-4 text-[14px] leading-[1.5]">
                  <dt className="w-[120px] shrink-0 font-bold sm:w-[184px]">{k}</dt>
                  <dd>{v}</dd>
                </div>
                <span aria-hidden className="h-px w-full bg-[#d8d8d8]" />
              </div>
            ))}
          </dl>
          <p className="text-[12px] leading-[1.5]">
            Images are for inspiration. Final details and pricing are confirmed during your consultation.
          </p>
        </div>
      </div>
    </section>
  );
}
