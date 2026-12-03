"use client";

/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon, { icons } from "../Icon";
import ZoomImage from "../gallery/ZoomImage";
import Lightbox from "../gallery/Lightbox";
import { site } from "@/lib/site";
import { ringAlt, ringOptions, type Ring, type RingCollection } from "@/lib/ring-collections";

const metals = [
  { name: "White gold", swatch: "/images/icons/metal-white-gold.svg" },
  { name: "Yellow gold", swatch: "/images/icons/metal-yellow-gold.svg" },
  { name: "Rose gold", swatch: "/images/icons/metal-rose-gold.svg" },
];

const DownArrow = () => <Icon {...icons.arrowRightBold} className="rotate-90" />;

/** Figma "Classic solitaire — Product detail" › Product overview (2026:18760). */
export default function ProductOverview({ ring, collection }: { ring: Ring; collection: RingCollection }) {
  const [metal, setMetal] = useState(metals[0].name);
  const [size, setSize] = useState("");
  const [photo, setPhoto] = useState(ring.photo);
  const photos = ring.gallery ?? [ring.photo];
  const [lightbox, setLightbox] = useState(false);
  const opts = collection.options ?? ringOptions;
  const sizeLabel = opts.sizeName[0].toUpperCase() + opts.sizeName.slice(1);

  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-8 px-5 pt-8 pb-12 md:pt-12 md:pb-16 lg:flex-row lg:items-start lg:pt-16 lg:pb-20 laptop:px-10 desktop:px-20">
        {/* Gallery */}
        <div data-reveal="left" className="flex flex-col gap-4 lg:w-[55%] lg:shrink-0">
          <div className="flex aspect-[704/584] w-full items-center justify-center overflow-hidden rounded-[16px] bg-white lg:aspect-auto lg:h-[584px]">
            <div className="relative aspect-[664/374] w-[94.3%]">
              <ZoomImage
                src={photo}
                alt={ringAlt(ring, collection)}
                priority
                sizes="(min-width: 1024px) 664px, 94vw"
                onOpen={() => setLightbox(true)}
              />
            </div>
          </div>
          {ring.gallery && (
            <ul className="flex flex-wrap gap-2" aria-label="More views">
              {ring.gallery.map((g, i) => (
                <li key={g}>
                  <button
                    type="button"
                    aria-label={`View ${i + 1} of ${ring.gallery!.length}`}
                    aria-pressed={photo === g}
                    onClick={() => setPhoto(g)}
                    className={`relative block h-[45px] w-20 cursor-pointer overflow-hidden rounded-[8px] border-2 transition-colors ${
                      photo === g ? "border-black" : "border-transparent hover:border-black/30"
                    }`}
                  >
                    <Image src={g} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {lightbox && (
            <Lightbox
              images={photos}
              alt={ringAlt(ring, collection)}
              index={Math.max(0, photos.indexOf(photo))}
              onIndex={(i) => setPhoto(photos[i])}
              onClose={() => setLightbox(false)}
            />
          )}
          <p className="text-[11px] leading-[1.5] font-bold whitespace-pre uppercase">{`${ring.caption}  /  Design inspiration`}</p>
          <p className="font-serif text-[24px] leading-[1.2] font-bold md:text-[28px]">{collection.story}</p>
          <p className="max-w-[650px] text-[14px] leading-[1.5]">
            Shown as design inspiration. Final stone, metal, and setting details are selected with our team.
          </p>
        </div>

        {/* Personalize your ring */}
        <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-[34px] leading-[1.2] font-bold md:text-[46px]">
              {ring.title[0]} <br className="hidden md:block" />
              {ring.title[1]}
            </h1>
            <p className="text-[16px] leading-[1.5]">{ring.text}</p>
            <p className="text-[18px] leading-[1.5] font-bold">Price upon consultation</p>
            <p className="text-[13px] leading-[1.5]">Personalized to your stone, setting, and metal.</p>
          </div>

          <span aria-hidden className="h-px w-full bg-[#d8d8d8]" />

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-[14px] leading-[1.45] font-bold whitespace-pre">{"01  Choose your metal"}</legend>
            <div className="flex gap-[10px]">
              {metals.map((m) => {
                const on = metal === m.name;
                return (
                  <button
                    key={m.name}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setMetal(m.name)}
                    className={`flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] px-1.5 py-[14px] text-[13px] leading-[1.5] transition-colors sm:gap-[9px] sm:px-3 ${
                      on ? "bg-black font-bold text-surface" : "bg-white hover:bg-neutral-100"
                    }`}
                  >
                    <img src={m.swatch} alt="" className="size-4 shrink-0" />
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[12px] leading-[1.5]">Metal options and availability confirmed in consultation.</p>
          </fieldset>

          <div className="flex flex-col gap-[10px]">
            <p className="text-[14px] leading-[1.2] font-bold whitespace-pre">{"02  Make it your own"}</p>
            <a
              href="#design-details"
              className="flex items-center justify-center gap-2 rounded-[12px] bg-white p-4 text-center text-[14px] leading-[1.5] font-bold transition-colors hover:bg-neutral-100"
            >
              {opts.stoneButton}
              <DownArrow />
            </a>
            <p className="text-[13px] leading-[1.5]">Explore the shape, size, and details that feel like you.</p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <label
              className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-white p-4 text-[14px] leading-[1.5] font-bold transition-colors focus-within:outline-2 focus-within:outline-black hover:bg-neutral-100 ${
                opts.sizeGuide ? "w-[76.5%]" : "w-full"
              }`}
            >
              <span>{size ? `${sizeLabel} ${size}` : `Select ${opts.sizeName}`}</span>
              <DownArrow />
              <select
                aria-label={sizeLabel}
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="absolute inset-0 cursor-pointer opacity-0"
              >
                <option value="">Select {opts.sizeName}</option>
                {opts.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            {opts.sizeGuide && (
              <Link href={opts.sizeGuide.href} className="text-[14px] leading-[1.5] whitespace-nowrap underline hover:opacity-70">
                {opts.sizeGuide.label}
              </Link>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <Link
              href="/contact"
              className="flex h-[54px] w-full items-center justify-center rounded-[12px] bg-black px-6 text-[16px] leading-[normal] font-bold text-white transition-colors hover:bg-neutral-800"
            >
              Request a personalized quote
            </Link>
            <p className="text-center text-[12px] leading-[1.5]">Availability and customization: ask in store.</p>
          </div>

          <span aria-hidden className="h-px w-full bg-[#ddddda]" />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[14px] leading-[1.5] font-bold whitespace-pre">
              {"Prefer to talk?  "}
              <a href={site.phoneHref} className="hover:underline">
                {site.phone}
              </a>
            </p>
            <p className="text-[13px] leading-[1.5]">
              Visit us at {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
