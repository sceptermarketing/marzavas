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
  /** Section background: white, or the light grey surface. */
  tone?: "white" | "surface";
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
}: ImageStoryProps) {
  return (
    <section id={id} className={`scroll-mt-[110px] ${tone === "surface" ? "bg-surface" : "bg-white"}`}>
      <div className={`mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 py-12 md:py-16 lg:py-20 ${imageRight ? "lg:flex-row-reverse" : "lg:flex-row"} laptop:px-10 desktop:px-20`}>
        <div
          data-reveal={imageRight ? "right" : "left"}
          className="relative h-[360px] w-full shrink-0 overflow-hidden rounded-[12px] md:h-[480px] lg:h-[565px] lg:w-[45.3%]"
        >
          <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col items-start gap-4">
          <h2 className="heading-xl">{title}</h2>
          <div className="flex flex-col gap-6 text-[16px] leading-[1.5]">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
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
