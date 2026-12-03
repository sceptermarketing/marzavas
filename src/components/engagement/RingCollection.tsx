import RingCard from "./RingCard";
import GuidanceBar from "./GuidanceBar";
import { ringAlt, ringHref, type RingCollection as Collection } from "@/lib/ring-collections";

/* The Figma grid repeats the four designs across three rows. */
const rows = 3;

/** Figma "Engagement Rings" › Engagement ring collection, reused for other small ring collections. */
export default function RingCollection({ collection }: { collection: Collection }) {
  return (
    <section id="ring-styles" className="scroll-mt-[110px] bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-[72px] laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex flex-col items-center gap-4 text-center">
          <h2 className="heading-xl">Find your starting style.</h2>
          <p className="text-[16px] leading-[1.5]">{collection.intro}</p>
        </div>

        {Array.from({ length: rows }, (_, row) => (
          <ul key={row} data-reveal-stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {collection.rings.map((d) => (
              <li key={d.slug}>
                <RingCard ring={d} href={ringHref(collection, d.slug)} alt={ringAlt(d, collection)} />
              </li>
            ))}
          </ul>
        ))}

        <GuidanceBar />
      </div>
    </section>
  );
}
