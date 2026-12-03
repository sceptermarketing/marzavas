import Image from "next/image";
import Link from "next/link";
import Button from "../Button";
import Icon, { icons } from "../Icon";

type ImageStoryProps = {
  image: string;
  alt: string;
  title: React.ReactNode;
  paragraphs: string[];
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Section background: white, the light grey surface (#f6f6f6), or the About Us grey (#f4f4f4). */
  tone?: "white" | "surface" | "muted";
  /** Diamond-bullet list under the copy (Figma "Service highlights"); `lead` is set in bold. */
  highlights?: { lead?: string; text: string }[];
  /** Left-to-right shade over the photo, as on the Figma About Us page. */
  photoShade?: boolean;
  /** object-position for the photo. */
  imageClass?: string;
  /** Photo on the right on desktop (it stays on top on phones). */
  imageRight?: boolean;
  id?: string;
};

/** Figma "Related content" block: 580×565 photo beside a heading, copy and buttons. */
export default function ImageStory({
  image,
  alt,
  title,
  paragraphs,
  primary,
  secondary,
  tone = "white",
  imageRight = false,
  id,
  highlights,
  photoShade = false,
  imageClass = "",
}: ImageStoryProps) {
  const bg = { white: "bg-white", surface: "bg-surface", muted: "bg-[#f4f4f4]" }[tone];
  return (
    <section id={id} className={`scroll-mt-[110px] ${bg}`}>
      <div className={`mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 py-12 md:py-16 lg:py-20 ${imageRight ? "lg:flex-row-reverse" : "lg:flex-row"} laptop:px-10 desktop:px-20`}>
        <div
          data-reveal={imageRight ? "right" : "left"}
          className="relative h-[360px] w-full shrink-0 overflow-hidden rounded-[12px] md:h-[480px] lg:h-[565px] lg:w-[45.3%]"
        >
          <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className={`object-cover ${imageClass}`} />
          {photoShade && <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/60 to-[rgba(102,102,102,0)]" />}
        </div>
        <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <h2 className="heading-xl">{title}</h2>
          <div className="flex flex-col gap-6 text-[16px] leading-[1.5]">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          {highlights && (
            <ul className="flex w-full flex-col">
              {highlights.map((h) => (
                <li key={h.text} className={`flex items-center gap-[14px] ${h.lead ? "py-[13px]" : "min-h-[34px] py-1"}`}>
                  <span aria-hidden className="flex size-[7.071px] shrink-0 items-center justify-center">
                    <span className="size-[5px] rotate-45 bg-black" />
                  </span>
                  <span className="text-[16px] leading-[1.6]">
                    {h.lead && <b>{h.lead}</b>}
                    {h.lead ? ` ${h.text}` : h.text}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Button href={primary.href}>{primary.label}</Button>
            {secondary && (
              <Link
                href={secondary.href}
                className="flex h-[52px] items-center justify-center gap-[10px] rounded-[12px] px-2 py-4 text-[16px] leading-[normal] font-bold hover:opacity-70"
              >
                {secondary.label}
                <Icon {...icons.arrowRightBold} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
