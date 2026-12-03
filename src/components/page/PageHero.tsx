import Image from "next/image";
import Button from "../Button";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  cta: { label: string; href: string };
  image: string;
  alt: string;
  /** object-position classes, e.g. "object-[70%_center] md:object-center" (phones crop the photo narrow). */
  imageClass?: string;
  /** "upper" (default) sets the eyebrow in capitals; "normal" keeps the text as written. */
  eyebrowCase?: "upper" | "normal";
  /** "strong" darkens more of the left side, for busy photos with the subject behind the copy. */
  shade?: "default" | "strong";
  /** "compact": 48px title in a 432px banner (Figma About Us); default is 56px / 450px. */
  size?: "default" | "compact";
  /** Flip the photo horizontally, as some Figma frames do. */
  mirror?: boolean;
};

/** Inner-page hero from the Figma page frames: full-width photo, left shade, copy on the left. */
export default function PageHero({ eyebrow, title, text, cta, image, alt, imageClass = "object-center", mirror = false, eyebrowCase = "upper", shade = "default", size = "default" }: PageHeroProps) {
  return (
    <section className="relative w-full overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={`object-cover ${imageClass} ${mirror ? "-scale-x-100" : ""} motion-safe:animate-[hero-zoom_7s_ease-out_both]`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-r ${
          shade === "strong" ? "from-black/85 via-black/60 via-45% to-black/0" : "from-black/60 to-[rgba(102,102,102,0)]"
        }`}
      />
      {/* Phones: the photo sits behind the copy, so add a little more shade there */}
      <div aria-hidden className="absolute inset-0 bg-black/25 md:hidden" />
      <div className={`relative mx-auto flex min-h-[420px] w-full max-w-[1920px] flex-col justify-center px-5 py-12 ${size === "compact" ? "md:min-h-[432px]" : "md:min-h-[450px]"} md:py-20 laptop:px-10 desktop:px-20`}>
        <div data-reveal-stagger className="flex w-full max-w-[576px] flex-col items-start gap-3 text-white">
          <p className={`text-[12px] leading-[1.5] font-bold tracking-[1.92px] ${eyebrowCase === "upper" ? "uppercase" : ""}`}>{eyebrow}</p>
          <h1
            className={`font-serif text-[38px] leading-[1.2] font-bold ${
              size === "compact" ? "tracking-[0.48px] md:text-[48px]" : "tracking-[0.56px] md:text-[56px]"
            }`}
          >
            {title}
          </h1>
          <p className="max-w-[576px] text-[16px] leading-[1.5]">{text}</p>
          <Button href={cta.href} variant="light" className="h-[54px]">
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
