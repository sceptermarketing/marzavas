import Image from "next/image";
import Link from "next/link";
import Icon, { icons } from "../Icon";
import type { Ring } from "@/lib/ring-collections";

/** Figma "Engagement Rings" ring card: grey card, white photo panel, name, description, View Details. */
export default function RingCard({
  ring,
  href,
  alt,
  fit = "contain",
  className = "",
  flush = false,
}: {
  ring: Ring;
  href: string;
  alt: string;
  /** "cover" for full-bleed studio renders, "contain" for cut-out product shots. */
  fit?: "contain" | "cover";
  className?: string;
  /** Quote Flow "More designs": no inner padding, card blends into the grey section. */
  flush?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex h-full flex-col gap-3 rounded-[16px] bg-surface lg:h-[313px] ${flush ? "" : "p-2.5 sm:p-3"} ${className}`}
    >
      <span className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-[12px] bg-white sm:h-[194px] lg:h-auto lg:flex-1">
        <Image
          src={ring.card}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 278px, 45vw"
          className={`${fit === "cover" ? "object-cover" : "object-contain"} transition-transform duration-500 group-hover:scale-105`}
        />
      </span>
      <span className="flex min-w-0 flex-col gap-[5px] text-[13px] leading-[1.5] sm:text-[14px]">
        <span className="truncate">{ring.name}</span>
        <span className="truncate text-black/60">{ring.text}</span>
      </span>
      <span className="mt-auto flex items-center justify-between text-[13px] leading-[normal] font-bold sm:text-[14px]">
        View Details
        <Icon {...icons.arrowRightBold} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
