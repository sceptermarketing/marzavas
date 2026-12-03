/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

export type InfoCard = {
  /** Large serif number, as in the Custom Jewelry guided process ("01"). */
  num?: string;
  /** Small icon from /images/icons, shown in a white circle. */
  icon?: string;
  /** Small capitals label over the title. */
  eyebrow?: string;
  title: string;
  text: string;
  /** Diamond-bullet points under the text. */
  points?: string[];
  /** Makes the whole card a link, with a "Learn more" line at the bottom. */
  href?: string;
  linkLabel?: string;
};

type InfoCardsProps = {
  title: React.ReactNode;
  text?: string;
  cta?: { label: string; href: string };
  cards: InfoCard[];
  columns?: 2 | 3 | 4;
  /** Section background; cards take the opposite tone. */
  tone?: "white" | "surface";
  id?: string;
};

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" };

/** Intro row plus a grid of cards, after the Figma Custom Jewelry "Main content" block (2040:7198). */
export default function InfoCards({ title, text, cta, cards, columns = 3, tone = "white", id }: InfoCardsProps) {
  const card = tone === "white" ? "bg-surface" : "bg-white";
  return (
    <section id={id} className={`scroll-mt-[110px] ${tone === "white" ? "bg-white" : "bg-surface"}`}>
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div data-reveal-stagger className="flex max-w-[736px] flex-col gap-4">
            <h2 className="heading-xl">{title}</h2>
            {text && <p className="text-[16px] leading-[1.5]">{text}</p>}
          </div>
          {cta && (
            <div data-reveal>
              <Button href={cta.href} className="h-[54px]">
                {cta.label}
              </Button>
            </div>
          )}
        </div>

        <ul data-reveal-stagger className={`grid grid-cols-1 gap-6 ${cols[columns]}`}>
          {cards.map((c) => (
            <li
              key={c.title}
              className={`group relative flex flex-col gap-4 rounded-[8px] ${card} p-6 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] lg:gap-5 lg:p-8`}
            >
              {c.num && <p className="font-serif text-[40px] leading-[1.15] font-bold">{c.num}</p>}
              {c.icon && (
                <span className={`flex size-[52px] items-center justify-center rounded-full ${tone === "white" ? "bg-white" : "bg-surface"}`}>
                  <img src={c.icon} alt="" className="size-6" />
                </span>
              )}
              <div className="flex flex-col gap-2">
                {c.eyebrow && <p className="text-[12px] leading-[1.5] font-bold tracking-[1.92px] uppercase text-black/60">{c.eyebrow}</p>}
                <h3 className="font-serif text-[26px] leading-[1.2] font-bold lg:text-[28px]">{c.title}</h3>
              </div>
              <p className="text-[16px] leading-[1.5]">{c.text}</p>
              {c.points && (
                <ul className="flex flex-col gap-2 border-t border-black/10 pt-4">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                      <span aria-hidden className="mt-[9px] size-[5px] shrink-0 rotate-45 bg-black" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              {c.href && (
                <Link href={c.href} className="mt-auto flex items-center gap-[10px] pt-2 text-[16px] font-bold after:absolute after:inset-0">
                  {c.linkLabel ?? "Learn more"}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <Icon {...icons.arrowRightBold} />
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
