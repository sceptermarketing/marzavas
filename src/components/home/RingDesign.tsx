/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import Button from "../Button";

const steps = [
  { icon: "/images/icons/step-01.svg", label: "Pick a starting style" },
  { icon: "/images/icons/step-02.svg", label: "Choose your stone & metal" },
  { icon: "/images/icons/step-03.svg", label: "Finalize with our designer" },
];

type Ring = { name: string; slug: string; ext?: string; w?: number; h?: number };

/* Image sizes follow the Figma cards (230×100 by default). */
const rings: Ring[] = [
  { name: "Halo", slug: "halo" },
  { name: "Bridal Set", slug: "bridal-set" },
  { name: "Colored Gemstone", slug: "colored-gemstone" },
  { name: "Cushion Halo", slug: "cushion-halo", w: 150, h: 72 },
  { name: "Birthstone", slug: "birthstone" },
  { name: "Toi et Moi", slug: "toi-et-moi" },
  { name: "Solitaire", slug: "solitaire", w: 133, h: 63 },
  { name: "Bypass", slug: "bypass" },
  { name: "Three-Stone", slug: "three-stone" },
  { name: "Two-Tone", slug: "two-tone" },
  { name: "Oval Halo", slug: "oval-halo" },
  { name: "East-West Emerald", slug: "east-west-emerald" },
];

export default function RingDesign() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-4 py-20 md:px-20">
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Personalized Ring Design</h2>
          <p className="text-[16px] leading-[1.5]">
            Start with a style you love, then make it yours. Every ring below can be customized with the stone, metal,
            and details you choose.
          </p>
        </div>

        <ol className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
          {steps.map((s, i) => (
            <li key={s.label} className="flex items-center gap-6">
              <span className="flex items-center gap-3">
                <img src={s.icon} alt={`Step ${i + 1}`} className="size-9" />
                <span className="text-[16px] leading-[1.5] font-bold whitespace-nowrap">{s.label}</span>
              </span>
              {i < steps.length - 1 && <span aria-hidden className="hidden h-px w-14 bg-black/25 md:block" />}
            </li>
          ))}
        </ol>

        <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
          {rings.map((r) => (
            <Link
              key={r.slug}
              href={`/custom-jewelry/${r.slug}`}
              className="group flex h-[168px] flex-col items-center justify-center gap-[14px] rounded-[8px] bg-white px-3 py-6 transition-shadow hover:shadow-[0_0_0_1px_#000]"
            >
              <span className="flex h-[100px] w-full items-center justify-center">
                <Image
                  src={`/images/rings/${r.slug}.png`}
                  alt={`${r.name} ring`}
                  width={r.w ?? 230}
                  height={r.h ?? 100}
                  className="max-h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  style={{ height: r.h ?? 100 }}
                />
              </span>
              <span className="text-[14px] leading-[1.5] font-bold whitespace-nowrap">{r.name}</span>
            </Link>
          ))}
        </div>

        <Button href="/custom-jewelry/appointment">Book a Design Appointment</Button>
      </div>
    </section>
  );
}
