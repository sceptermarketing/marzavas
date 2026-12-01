/* eslint-disable @next/next/no-img-element */

/**
 * Renders a Figma "Xnix" line icon. Figma exports only the inner vector, so
 * the vector is positioned inside the icon box with the same insets as the
 * design (`inset`), plus a negative `bleed` so the stroke isn't clipped.
 */
type IconProps = {
  src: string;
  inset: string;
  bleed: string;
  size?: number;
  className?: string;
};

export default function Icon({ src, inset, bleed, size = 24, className = "" }: IconProps) {
  return (
    <span
      aria-hidden
      className={`relative block shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="absolute" style={{ inset }}>
        <span className="absolute" style={{ inset: bleed }}>
          <img alt="" src={src} className="block size-full max-w-none" />
        </span>
      </span>
    </span>
  );
}

export const icons = {
  chevronDown: { src: "/images/icons/chevron-down.svg", inset: "41.67% 29.17% 37.5% 29.17%", bleed: "-18% -9%" },
  chevronDownLg: { src: "/images/icons/chevron-down-lg.svg", inset: "41.67% 29.17% 37.5% 29.17%", bleed: "-11.25% -5.63% -11.25% -5.62%" },
  chevronUpWhite: { src: "/images/icons/chevron-up-white.svg", inset: "41.67% 29.17% 37.5% 29.17%", bleed: "-11.25% -5.63% -11.25% -5.62%" },
  search: { src: "/images/icons/search.svg", inset: "20.83%", bleed: "-3.57%" },
  bookmark: { src: "/images/icons/bookmark.svg", inset: "16.67% 24.94% 12.61% 25%", bleed: "-2.95% -4.16%" },
  bag: { src: "/images/icons/bag.svg", inset: "20.83% 20.81% 16.67% 20.83%", bleed: "-3.33% -3.57%" },
  speaker: { src: "/images/icons/speaker.svg", inset: "12.5% 20.81% 12.5% 20.83%", bleed: "-2.78% -3.57%" },
  speakerBold: { src: "/images/icons/speaker-bold.svg", inset: "12.5% 20.81% 12.5% 20.83%", bleed: "-4.17% -5.36%" },
  call: { src: "/images/icons/call.svg", inset: "20.83% 20.88% 20.8% 20.83%", bleed: "-3.57% -3.58% -3.57% -3.57%" },
  callBold: { src: "/images/icons/call-bold.svg", inset: "20.83% 20.88% 20.8% 20.83%", bleed: "-3.57% -3.58% -5.35% -5.36%" },
  arrowRight: { src: "/images/icons/arrow-right.svg", inset: "29.17% 20.83%", bleed: "-5% -3.57%" },
  arrowRightBold: { src: "/images/icons/arrow-right-bold.svg", inset: "29.17% 20.83%", bleed: "-7.5% -5.36%" },
} as const;
