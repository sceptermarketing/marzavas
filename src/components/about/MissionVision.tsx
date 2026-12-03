import Image from "next/image";

const blocks = [
  {
    title: "Make fine jewelry personal.",
    text: "We help each customer find or create jewelry that feels right for them. We listen first, offer honest guidance, and bring care to every detail, from selecting stones to finishing the piece.",
  },
  {
    title: "Keep fine craftsmanship alive in Lorain.",
    text: "We want future generations of Lorain families to have a local jeweler they know and trust, and to pass down pieces with stories worth telling.",
  },
];

/** Figma "About Us" › Mission & Vision (2102:3517): grey editorial panel with copy and the branded ring box. */
export default function MissionVision() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1920px] px-5 pt-0 pb-12 md:pb-16 lg:pt-[60px] lg:pb-[68px] laptop:px-10 desktop:px-20">
        <div className="flex flex-col gap-8 overflow-hidden rounded-[12px] bg-[#f4f4f4] p-6 md:p-8 lg:flex-row lg:items-center lg:gap-[62px] lg:px-11 lg:py-8">
          <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col gap-[19px] lg:max-w-[650px]">
            <h2 className="font-serif text-[32px] leading-[1.1] font-bold text-[#111] md:text-[48px]">Mission &amp; Vision</h2>
            {blocks.map((b, i) => (
              <div key={b.title} className="flex flex-col gap-[19px]">
                {i > 0 && <span aria-hidden className="h-px w-full bg-[#d8d6d3]" />}
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-[24px] leading-[1.15] font-bold text-[#111] md:text-[28px]">{b.title}</h3>
                  <p className="max-w-[590px] text-[16px] leading-[1.5] text-[#403c38]">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div
            data-reveal="right"
            className="relative ml-auto aspect-[480/428] w-full shrink-0 overflow-hidden rounded-[10px] lg:w-[40.27%] lg:max-w-[480px]"
          >
            <Image
              src="/images/history/partnership.jpg"
              alt="Gemstone ring in its original Marzavas & Son box"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
