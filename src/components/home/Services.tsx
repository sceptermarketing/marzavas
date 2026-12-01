/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

const services = [
  {
    title: "Custom Design",
    text: "Settings, stones, and styles combined into a piece made just for you.",
    href: "/custom-jewelry",
    icon: (
      <span className="relative block h-[29.621px] w-[37.819px] overflow-hidden">
        <img
          alt=""
          src="/images/sprite-services.png"
          className="absolute max-w-none"
          style={{ width: "625.99%", height: "266.41%", left: "-196.23%", top: "-147.58%" }}
        />
      </span>
    ),
  },
  {
    title: "Jewelry Repair",
    text: "Sizing, repairs, and restoration to keep the pieces you love wearable.",
    href: "/services/jewelry-repair",
    icon: <img alt="" src="/images/icons/repair.svg" className="size-7" />,
  },
  {
    title: "Clock & Watch Repair",
    text: "Careful service and repair for your watches and clocks.",
    href: "/services/clock-watch-repair",
    icon: <img alt="" src="/images/icons/clock.svg" className="size-7" />,
  },
  {
    title: "Pre-Owned Rolex",
    text: "A hand-picked selection of pre-owned Rolex watches.",
    href: "/watches/pre-owned-rolex",
    icon: <img alt="" src="/images/icons/watch.svg" className="size-7" />,
  },
];

export default function Services() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-4 py-20 md:px-20">
        <h2 className="heading-xl w-full">More Than Jewelry</h2>
        <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:gap-4">
          {services.map((s, i) => (
            <div key={s.title} className="contents">
              {i > 0 && <span aria-hidden className="hidden w-px shrink-0 self-stretch bg-[#e0e0e0] lg:block" />}
              <div className="flex flex-1 flex-col items-start gap-3 px-3">
                <span className="flex size-14 items-center justify-center rounded-[42px] bg-black">{s.icon}</span>
                <h3 className="font-arimo text-[18px] leading-[1.5] font-bold">{s.title}</h3>
                <p className="font-arimo text-[16px] leading-[1.5]">{s.text}</p>
                <Link href={s.href} className="font-arimo text-[14px] leading-[normal] font-bold whitespace-pre hover:underline">
                  {"Learn More  →"}
                </Link>
              </div>
            </div>
          ))}
        </div>
        <Button href="/contact">
          <Icon {...icons.call} />
          Contact Us
        </Button>
      </div>
    </section>
  );
}
