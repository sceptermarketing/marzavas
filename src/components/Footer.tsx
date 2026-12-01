/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import Icon, { icons } from "./Icon";

/** Crops one icon out of a Figma sprite sheet, matching the design's offsets. */
function SpriteIcon({
  src,
  width,
  height,
  imgW,
  imgH,
  top,
  left,
}: {
  src: string;
  width: number;
  height: number;
  imgW: string;
  imgH: string;
  top: string;
  left: string;
}) {
  return (
    <span aria-hidden className="relative block shrink-0 overflow-hidden" style={{ width, height }}>
      <img
        alt=""
        src={src}
        className="absolute max-w-none"
        style={{ width: imgW, height: imgH, top, left }}
      />
    </span>
  );
}

const infoIcon = (left: string) => (
  <span className="flex size-[52.926px] items-center justify-center rounded-full bg-black">
    <SpriteIcon
      src="/images/sprite-info.png"
      width={35.743}
      height={27.995}
      imgW="409.94%"
      imgH="174.46%"
      top="-37.23%"
      left={left}
    />
  </span>
);

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/", left: "-15.44%" },
  { label: "Instagram", href: "https://www.instagram.com/", left: "-109.91%" },
  { label: "Pinterest", href: "https://www.pinterest.com/", left: "-201.83%" },
];

const shopLinks = ["Engagement Rings", "Wedding Bands", "Fine Jewelry", "Custom Designs", "Collections", "Gifts"];
const navLinks = ["Custom Jewelry", "Wedding", "Jewelry", "Watches", "Services", "Our Story", "Contact"];
const serviceLinks = ["Custom Jewelry Design", "Jewelry Repair", "Clock & Watch Repair"];
const careLinks = ["FAQs", "Ring Sizing", "Jewelry Care", "Shipping & Returns", "Financing", "Appointments"];

const slug = (s: string) =>
  "/" +
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 pt-16 pb-8 md:px-10 lg:px-[120px] lg:pt-20">
        {/* CTA banner */}
        <div className="relative flex min-h-[401px] flex-col items-start justify-center gap-6 overflow-hidden rounded-[24px] p-8 md:p-20">
          <Image
            src="/images/cta-banner.png"
            alt=""
            fill
            sizes="(min-width: 1440px) 1200px, 100vw"
            className="object-cover"
          />
          <p className="relative font-serif text-[34px] leading-[normal] font-bold text-white md:text-[44px]">
            Find Jewelry That Looks Like You
          </p>
          <div className="relative flex flex-wrap items-center gap-4 md:gap-6">
            <Link
              href="/virtual-appointment"
              className="flex items-center justify-center gap-1 rounded-[12px] bg-white px-6 py-4 text-[16px] leading-[normal] font-bold hover:bg-neutral-100"
            >
              <Icon {...icons.speakerBold} />
              Virtual Appointment
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-1 rounded-[12px] bg-white px-6 py-4 text-[16px] leading-[normal] font-bold hover:bg-neutral-100"
            >
              <Icon {...icons.callBold} />
              Contact Us
            </Link>
          </div>
        </div>

        {/* Visit us */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-1 flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Image
                src="/images/logo-storefront.png"
                alt="Marzavas & Son Jewelers storefront logo"
                width={129}
                height={90}
                className="h-[89.724px] w-[128.715px] object-cover"
              />
              <h2 className="font-serif text-[34px] leading-[normal] font-bold uppercase md:text-[44px]">
                We would love to see you!
              </h2>
              <p className="max-w-[527px] text-[16px] leading-[1.5]">
                Explore our collection, get expert guidance, or discuss a custom design we’re here to make your
                experience special.
              </p>
            </div>
            <hr className="border-t border-black/10" />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-start gap-[10px]">
                {infoIcon("-29.22%")}
                <p className="text-[16px] leading-[1.5] font-bold">Our Location</p>
                <a
                  href="https://maps.google.com/?q=800+Broadway+Ave,+Lorain,+OH+44052"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] leading-[1.5] hover:underline"
                >
                  800 Broadway Ave, Lorain, OH 44052
                </a>
              </div>
              <div className="flex flex-col items-start gap-[10px]">
                {infoIcon("-154.97%")}
                <p className="text-[16px] leading-[1.5] font-bold">Business Hours</p>
                <div className="text-[14px] leading-[1.5]">
                  <p>
                    <span className="font-bold">Mon:</span> to <span className="font-bold">Fri:</span>
                  </p>
                  <p>09:00am – 05:00pm</p>
                  <p className="font-bold">Sat:</p>
                  <p>09:00am – 04:00pm</p>
                </div>
              </div>
              <div className="flex flex-col items-start gap-[10px]">
                {infoIcon("-282.19%")}
                <p className="text-[16px] leading-[1.5] font-bold">Get in Touch</p>
                <a href="tel:+14402440426" className="text-[14px] leading-[1.5] hover:underline">
                  (440) 244-0426
                </a>
                <div className="flex items-center gap-[5.881px]">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex size-[23.523px] items-center justify-center rounded-full bg-charcoal shadow-[inset_0px_-1.528px_1.528px_0px_rgba(87,87,87,0.4)]"
                    >
                      <SpriteIcon
                        src="/images/sprite-social.png"
                        width={17.225}
                        height={13.491}
                        imgW="403.66%"
                        imgH="171.79%"
                        top="-32.25%"
                        left={s.left}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <a
            href="https://maps.google.com/?q=800+Broadway+Ave,+Lorain,+OH+44052"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open map to 800 Broadway Ave, Lorain, OH"
            className="relative h-[347px] w-full shrink-0 overflow-hidden rounded-[16px] lg:w-[366px]"
          >
            <Image src="/images/map.png" alt="Map of Marzavas & Son Jewelers location" fill sizes="366px" className="object-cover" />
          </a>
        </div>

        <hr className="border-t border-black/10" />

        {/* Subscribe */}
        <form className="flex flex-col gap-3 md:flex-row md:items-center" action="#">
          <p className="flex-1 text-[24px] leading-[normal] uppercase">Subscribe us</p>
          <div className="flex flex-1 gap-3">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-[12px] bg-neutral-100 px-6 py-4 text-[16px] leading-[normal] placeholder:text-black focus:outline-2 focus:outline-black"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] text-white hover:bg-neutral-800"
            >
              Subscribe
            </button>
          </div>
        </form>

        <hr className="border-t border-black/10" />

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 lg:flex lg:justify-center">
          <div className="flex flex-1 flex-col gap-[10px]">
            <p className="text-[16px] leading-[1.5] font-bold uppercase">Shop</p>
            <ul className="text-[14px] leading-[1.9]">
              {shopLinks.map((l) => (
                <li key={l}>
                  <Link href={slug(l)} className="hover:underline">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-1 flex-col gap-[10px]">
            <p className="text-[16px] leading-[1.5] font-bold">NAVIGATION</p>
            <ul className="flex flex-col gap-3 text-[16px] leading-[1.6] whitespace-nowrap lg:w-[220px]">
              {navLinks.map((l) => (
                <li key={l}>
                  <Link href={slug(l)} className="hover:underline">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 text-[16px] lg:w-[269px]">
            <p className="leading-[1.5] font-bold">SERVICES</p>
            {serviceLinks.map((l) => (
              <Link key={l} href={slug(l)} className="leading-[1.6] hover:underline">
                {l}
              </Link>
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-[10px]">
            <p className="text-[16px] leading-[1.5] font-bold uppercase">Customer Care</p>
            <ul className="text-[14px] leading-[1.9]">
              {careLinks.map((l) => (
                <li key={l}>
                  <Link href={slug(l)} className="hover:underline">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black py-2">
        <p className="text-center text-[14px] leading-[1.5] font-light whitespace-pre-wrap text-white">
          {"© Copyright 2026   |    All Rights Reserved   |   Powered by Scepter"}
        </p>
      </div>
    </footer>
  );
}
