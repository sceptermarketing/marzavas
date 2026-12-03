import Image from "next/image";
import Link from "next/link";

const tiles = [
  {
    label: "Watches",
    href: "/watches",
    image: "/images/bands/tile-watches.jpg",
    alt: "Man in a suit wearing a watch",
    shade: "linear-gradient(49.8deg, rgba(0,0,0,0.41) 5.8%, rgba(102,102,102,0) 97.8%)",
  },
  {
    label: "Engagement Rings",
    href: "/engagement-rings",
    image: "/images/bands/tile-engagement.jpg",
    alt: "Bride wearing a diamond engagement ring",
    shade: "rgba(0,0,0,0.2)",
  },
  { label: "Anniversary", href: "/jewelry/anniversary", image: "/images/bands/tile-anniversary.jpg", alt: "Two gold wedding bands", shade: "" },
];

/** Figma "Men's Wedding Bands" › Celebrate Every Beautiful Moment (2116:4314). */
export default function CollectionTiles() {
  return (
    <section className="bg-[#f4f4f4]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:pt-16 lg:pb-20 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Celebrate Every Beautiful Moment</h2>
          <p className="max-w-[900px] text-[16px] leading-[1.5]">
            Explore timeless watches, engagement rings, and anniversary pieces designed to make every milestone unforgettable.
          </p>
        </div>
        <ul data-reveal-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {tiles.map((t) => (
            <li key={t.label}>
              <Link href={t.href} className="group relative block h-[260px] overflow-hidden rounded-[12px] sm:h-[280px] lg:h-[361.575px]">
                <Image
                  src={t.image}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {t.shade && <span aria-hidden className="absolute inset-0" style={{ background: t.shade }} />}
                <span className="absolute bottom-[26px] left-6 text-[18px] leading-[normal] font-bold text-white">{t.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
