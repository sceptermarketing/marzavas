/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

const steps = [
  {
    num: "/images/icons/num-01.svg",
    w: 32.717,
    h: 24.128,
    title: "Consultation",
    text: "Share your ideas, inspiration, budget, and timeline. Bring a photo, a sketch, or a family piece.",
  },
  {
    num: "/images/icons/num-02.svg",
    w: 36.501,
    h: 24.603,
    title: "Design",
    text: "We sketch and refine every detail with you, from the setting to the stones and metal.",
  },
  {
    num: "/images/icons/num-03.svg",
    w: 35.797,
    h: 36.095,
    title: "Handcrafted",
    text: "Your piece is crafted, finished, and fitted, ready to be worn and passed down.",
  },
];

const highlights = ["Personalized designs", "Thoughtful craftsmanship", "Jewelry made meaningful"];

export default function CustomProcess() {
  return (
    <section>
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-stretch gap-8 px-5 py-12 md:py-16 lg:py-12 laptop:px-10 desktop:px-20 lg:flex-row lg:gap-0">
        <div data-reveal="left" className="flex flex-1 flex-col items-center justify-center rounded-[12px] bg-surface px-6 py-10 md:px-12 md:py-12 lg:px-10 lg:py-10 desktop:h-[540px] desktop:px-[72px] desktop:py-20">
          <p className="shrink-0 text-[12px] leading-[normal] font-bold tracking-[2.88px] whitespace-nowrap text-black/60">
            HOW CUSTOM DESIGN WORKS
          </p>
          <div aria-hidden className="h-4 shrink-0 desktop:h-7" />
          <ol data-reveal-stagger className="flex w-full shrink-0 flex-col">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex items-start gap-6 py-5 last:pb-0 desktop:gap-8 desktop:py-7 ${i > 0 ? "border-t border-black/[0.12]" : ""}`}
              >
                <img src={s.num} alt={`0${i + 1}`} style={{ width: s.w, height: s.h }} className="shrink-0" />
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="font-serif text-[28px] leading-[1.1] font-bold">{s.title}</h3>
                  <p className="text-[16px] leading-[1.5]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center desktop:h-[540px] lg:w-[46.64%] lg:shrink-0 lg:py-10 lg:pr-0 lg:pl-12 desktop:p-20">
          <div data-reveal-stagger className="flex w-full flex-col items-start gap-4 desktop:w-[381px]">
            <h2 className="heading-xl">
              Your Vision.
              <br />
              Beautifully Crafted.
            </h2>
            <p className="text-[16px] leading-[1.5]">
              Turn your ideas into something extraordinary. Our team helps you create personalized jewelry with the
              details, gemstones, and style that
              make it uniquely yours.
            </p>
            <ul className="flex w-full flex-col">
              {highlights.map((h) => (
                <li key={h} className="flex h-[34px] items-center gap-[14px] py-[13px]">
                  <span aria-hidden className="flex size-[7.071px] items-center justify-center">
                    <span className="size-[5px] rotate-45 bg-black" />
                  </span>
                  <span className="text-[16px] leading-[1.6]">{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/custom-jewelry">Start Your Design</Button>
              <Link
                href="/contact"
                className="flex h-[52px] items-center justify-center gap-[10px] rounded-[12px] px-2 py-4 text-[16px] leading-[normal] font-bold hover:opacity-70"
              >
                Talk to Designer
                <Icon {...icons.arrowRightBold} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
