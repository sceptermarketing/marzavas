import Image from "next/image";
import Link from "next/link";
import Button from "../Button";

const options = [
  { lead: "I am Shopping For", title: "An Engagement Ring", src: "/images/begin-engagement.jpg", href: "/wedding/engagement-rings" },
  { lead: "I am looking For", title: "Wedding Gifts", src: "/images/begin-wedding-gifts.jpg", href: "/jewelry/gifts" },
  { lead: "I Want Something", title: "Unique", src: "/images/begin-unique.jpg", href: "/custom-jewelry" },
];

export default function BeginHere() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20 lg:flex-row">
        <div data-reveal-stagger className="flex w-full flex-col items-start gap-4 lg:w-[41.25%] lg:shrink-0">
          <h2 className="heading-xl">Not Sure Where to Begin?</h2>
          <p className="text-[16px] leading-[1.5]">
            Tell us what you’re looking for, and we’ll help point you in the right direction.
          </p>
          <Button href="/contact" className="h-[54px]">
            Help Me Find My Piece
          </Button>
        </div>
        <div data-reveal-stagger className="grid w-full flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
          {options.map((o) => (
            <Link
              key={o.title}
              href={o.href}
              className="group flex flex-col items-center gap-3 rounded-[12px] bg-white px-1 pt-1 pb-3 text-center"
            >
              <span className="relative block h-[260px] w-full overflow-hidden rounded-[8px]">
                <Image
                  src={o.src}
                  alt={o.title}
                  fill
                  sizes="(min-width: 1024px) 225px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </span>
              <span className="font-bold">
                <span className="block text-[12px] leading-[24px]">{o.lead}</span>
                <span className="block text-[16px] leading-[1.5]">{o.title}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
