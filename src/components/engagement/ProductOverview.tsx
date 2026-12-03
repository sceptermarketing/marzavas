"use client";

import Image from "next/image";
import { useState } from "react";
import ZoomImage from "../gallery/ZoomImage";
import QuoteButton from "../quote/QuoteButton";
import QuoteDialog from "../quote/QuoteDialog";
import SaveButton from "../quote/SaveButton";
import Lightbox from "../gallery/Lightbox";
import { site } from "@/lib/site";
import { copyOf, ringAlt, ringOptions, type Ring, type RingCollection } from "@/lib/ring-collections";

/** Figma "Classic Solitaire · Product Detail — Quote Flow" › Product overview (2098:2763). */
export default function ProductOverview({ ring, collection }: { ring: Ring; collection: RingCollection }) {
  const [photo, setPhoto] = useState(ring.photo);
  const photos = ring.gallery ?? [ring.photo];
  const [lightbox, setLightbox] = useState(false);
  const opts = collection.options ?? ringOptions;
  const copy = copyOf(collection);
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
          <p className="text-[11px] leading-[1.5] font-bold whitespace-pre uppercase">{`${ring.caption}  /  ${copy.captionTag}`}</p>
          <p className="font-serif text-[24px] leading-[1.2] font-bold">{collection.story}</p>
          <p className="max-w-[650px] text-[14px] leading-[1.5]">
            {copy.disclaimer}
          </p>
        </div>

        {/* About the design and request a quote */}
        <div data-reveal-stagger className="flex min-w-0 flex-1 flex-col gap-6 lg:pt-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-serif text-[28px] leading-[1.2] font-bold md:text-[32px]">{ring.title.join(" ")}</h1>
              <SaveButton id={`${collection.base}/${ring.slug}`} name={ring.name} />
            </div>
            <p className="text-[16px] leading-[1.5] text-[#535862]">{ring.text}</p>
            <p className="text-[16px] leading-[1.5] font-bold text-[#ff383b]">{copy.priceNote}</p>
          </div>

          <span aria-hidden className="h-px w-full bg-[#d8d8d8]" />

          <div className="flex flex-col gap-[10px]">
            <h2 className="font-serif text-[24px] leading-[1.12] font-bold text-[#111]">{copy.yoursHeading}</h2>
            <p className="max-w-[505px] text-[14px] leading-[1.45] text-[#535862]">{opts.yours}</p>
          </div>

          {/* Design options: information only, decided with the jeweler */}
          <dl className="flex flex-col">
            {[
              [copy.metalLabel, copy.metalNote],
              [opts.stoneLabel, opts.stoneNote],
              [sizeLabel.replace(/\b\w/g, (c) => c.toUpperCase()), opts.sizeNote],
            ].map(([k, v], i) => (
              <div key={k} className={`flex items-center gap-[18px] py-[10px] text-[12px] leading-[1.45] ${i ? "border-t border-[#d8d8d8]" : ""}`}>
                <dt className="w-[106px] shrink-0 font-bold text-[#111]">{k}</dt>
                <dd className="text-[#535862]">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-4">
            <QuoteButton className="w-full" />
            <p className="text-center text-[14px] leading-[1.45] text-[#535862]">{copy.followUp}</p>
          </div>

          <span aria-hidden className="h-px w-full bg-[#ddddda]" />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <a href={site.phoneHref} className="text-[14px] leading-[1.5] font-bold underline hover:opacity-70">
              Call {site.phone}
            </a>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-[13px] leading-[1.5] underline hover:opacity-70">
              Visit us at {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}.
            </a>
          </div>
        </div>
        <QuoteDialog design={`${ring.title.join(" ")} (${ring.caption})`} sizeLabel={sizeLabel} sizes={opts.sizes} metals={copy.metals} metalLabel={copy.metalLabel} messageLabel={copy.messageLabel} messagePlaceholder={copy.messagePlaceholder} />
      </div>
    </section>
  );
}
