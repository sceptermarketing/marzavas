"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon, { icons } from "./Icon";
import { mainNav, site, type NavPanel } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Close menus on navigation.
  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  // Shadow under the sticky header once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMenu = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), 120);
  };

  const active = mainNav.find((i) => i.label === menu && i.panel);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40" onMouseLeave={closeSoon}>
      {/* Announcement bar */}
      <div className="flex items-center justify-center bg-black px-[10px] py-2">
        <p className="text-[13px] leading-[normal] font-bold text-white">{site.tagline}</p>
      </div>

      {/* Main nav */}
      <div
        className={`relative border-b border-hairline bg-white pt-3 pb-[17px] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_20px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-5 laptop:px-10 desktop:px-[56px]">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Image src="/images/logo.png" alt={site.name} width={248} height={41} priority className="h-[30px] w-auto md:h-[36px]" />
          </Link>
          {/* Nav sits centred in the space between the logo and the actions. */}
          <div className="hidden min-w-0 flex-1 justify-center px-7 xl:flex">
            <nav aria-label="Main" className="flex items-center gap-4 desktop:gap-[18px]">
              {mainNav.map((item) => {
                const open = menu === item.label;
                const current = isCurrent(item.href);
                return item.panel ? (
                  <div key={item.label} className="relative flex items-center gap-1" onMouseEnter={() => openMenu(item.label)}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      className="grid text-[14px] leading-[1.35] whitespace-nowrap text-[#181818]"
                    >
                      {/* Bold copy reserves the width so opening a menu doesn't shift the nav */}
                      <span aria-hidden className="invisible col-start-1 row-start-1 font-bold">
                        {item.label}
                      </span>
                      <span className={`col-start-1 row-start-1 ${open || current ? "font-bold" : ""}`}>{item.label}</span>
                    </Link>
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={open}
                      aria-controls="mega-menu"
                      onClick={() => setMenu(open ? null : item.label)}
                      className="cursor-pointer"
                    >
                      <Icon {...icons.chevronDown} size={20} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    {/* Figma "Open category indicator": 2px bar on the header's bottom hairline */}
                    <span
                      aria-hidden
                      className={`absolute -bottom-[27px] left-0 h-[2px] w-full origin-left bg-black transition-transform duration-300 ${open ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={closeSoon}
                    aria-current={current ? "page" : undefined}
                    className={`text-[14px] leading-[1.35] whitespace-nowrap text-[#181818] hover:opacity-70 ${current ? "font-bold" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-3">
            <Link href="/search" aria-label="Search" className="hidden sm:block">
              <Icon {...icons.search} />
            </Link>
            <Link href="/collections" aria-label="Collections" className="hidden sm:block">
              <Icon {...icons.bookmark} />
            </Link>
            <Link href="/jewelry" aria-label="Shop jewelry" className="hidden sm:block">
              <Icon {...icons.bag} />
            </Link>
            <span aria-hidden className="hidden h-[21px] w-px bg-[#d9d9d9] lg:block" />
            <div className="flex items-center gap-3">
              <Link
                href="/virtual-appointment"
                className="hidden items-center justify-center gap-1 text-[14px] leading-[normal] whitespace-nowrap hover:opacity-70 lg:flex"
              >
                <Icon {...icons.speaker} />
                Virtual Appointment
              </Link>
              <Link
                href="/contact"
                className="hidden items-center justify-center gap-1 rounded-[12px] bg-black px-3 py-2 text-[14px] leading-[normal] whitespace-nowrap text-white hover:bg-neutral-800 sm:flex"
              >
                <Icon {...icons.call} />
                Contact Us
              </Link>
            </div>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] xl:hidden"
            >
              <span className={`h-[2px] w-6 bg-black transition ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-[2px] w-6 bg-black transition ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`h-[2px] w-6 bg-black transition ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {/* Desktop dropdown (Figma "Nav" 2043:9413) */}
        {active?.panel && (
          <div id="mega-menu" className="absolute inset-x-0 top-[calc(100%+1px)] hidden xl:block">
            <div onMouseEnter={() => openMenu(active.label)} className="relative z-10 bg-white motion-safe:animate-[fade-in_200ms_ease-out]">
              <MegaPanel key={active.label} panel={active.panel} onNavigate={() => setMenu(null)} />
              {/* Visit and call utility strip */}
              <div className="border-t border-hairline bg-[#f6f6f6]">
                <div className="mx-auto flex h-[49px] w-full max-w-[1920px] items-center justify-between px-10 desktop:px-20">
                  <p className="text-[11px] leading-[1.35] font-bold tracking-[1.15px] whitespace-pre text-[#555] uppercase">
                    {`${site.name}  ·  ${site.address.city}, Ohio`}
                  </p>
                  <div className="flex items-center gap-[104px] pr-[19px] text-[14px] leading-[1.35] text-[#181818]">
                    <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      Visit Our Store
                    </a>
                    <a href={site.phoneHref} className="font-bold hover:underline">
                      {site.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            {/* Click outside to close */}
            <button
              type="button"
              tabIndex={-1}
              aria-hidden
              onClick={() => setMenu(null)}
              onMouseEnter={closeSoon}
              className="absolute inset-x-0 top-full h-screen cursor-default bg-black/[0.18] motion-safe:animate-[fade-in_200ms_ease-out]"
            />
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100vh-100px)] overflow-y-auto border-t border-neutral-200 px-5 pt-2 xl:hidden">
            {mainNav.map((item) => (
              <div key={item.label} className="border-b border-neutral-100">
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="flex-1 py-3 text-[16px]">
                    {item.label}
                  </Link>
                  {item.panel && (
                    <button
                      type="button"
                      aria-label={`${item.label} submenu`}
                      aria-expanded={mobileSub === item.label}
                      onClick={() => setMobileSub(mobileSub === item.label ? null : item.label)}
                      className="flex size-10 cursor-pointer items-center justify-center"
                    >
                      <Icon {...icons.chevronDown} size={20} className={`transition-transform ${mobileSub === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.panel && mobileSub === item.label && (
                  <ul className="pb-3 pl-4">
                    {item.panel.groups.flatMap((g) => g.links).map((c) => (
                      <li key={c.label}>
                        <Link href={c.href} className="block py-2 text-[15px] text-black/80">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link href="/virtual-appointment" className="flex items-center gap-1 py-3 text-[16px]">
              <Icon {...icons.speaker} />
              Virtual Appointment
            </Link>
            <Link href="/contact" className="mb-4 flex items-center justify-center gap-1 rounded-[12px] bg-black px-3 py-3 text-[16px] text-white sm:hidden">
              <Icon {...icons.call} />
              Contact Us
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

function MegaPanel({ panel, onNavigate }: { panel: NavPanel; onNavigate: () => void }) {
  const f = panel.feature;
  return (
    <div className="mx-auto flex min-h-[288px] w-full max-w-[1920px] items-start px-10 pt-7 pb-9 desktop:px-20">
      {/* Intro */}
      <div className="mt-[6px] flex w-[285px] shrink-0 flex-col items-start pr-6">
        <p className="font-serif text-[36px] leading-[1.2] font-bold text-[#181818]">{panel.title}</p>
        <p className="mt-[6px] min-h-[40px] max-w-[248px] text-[15px] leading-[1.35] text-[#555]">{panel.intro}</p>
        {panel.overview && (
          <Link
            href={panel.overview.href}
            onClick={onNavigate}
            className="mt-[31px] border-b border-black pb-[3px] text-[14px] leading-[1.35] font-bold text-[#181818] hover:opacity-70"
          >
            {panel.overview.label}
          </Link>
        )}
      </div>
      <span aria-hidden className="mt-[6px] h-[207px] w-px shrink-0 bg-hairline" />

      {/* Link groups */}
      <div className="mt-3 ml-9 flex gap-[18px]">
        {panel.groups.map((g) => (
          <div key={g.title} className="flex w-[228px] flex-col">
            <p className="mb-[11px] text-[11px] leading-[1.35] font-bold tracking-[1.55px] text-black uppercase">{g.title}</p>
            <ul>
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    onClick={onNavigate}
                    className="block h-11 py-[10px] text-[15px] leading-[1.35] text-[#181818] underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Editorial */}
      <div className="ml-auto max-w-[470px] min-w-0 flex-1 pl-6">
        {f.kind === "card" ? (
          <div className="flex h-[198px] flex-col items-start rounded-[12px] bg-black px-[22px] pt-[23px] text-white">
            <p className="text-[10px] leading-[1.35] font-bold tracking-[1.4px] text-[#d7d7d7] uppercase">{f.eyebrow}</p>
            <p className="mt-[13px] font-serif text-[30px] leading-[1.2] font-bold">{f.title}</p>
            <p className="mt-[15px] text-[14px] leading-[1.35] text-[#eaeaea]">{f.text}</p>
            <Link href={f.link.href} onClick={onNavigate} className="mt-[30px] text-[15px] leading-[1.35] font-bold hover:underline">
              {f.link.label}
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-start">
            <div className={`relative w-full overflow-hidden rounded-[12px] ${f.tall ? "h-[213px]" : "h-[148px]"}`}>
              <Image src={f.image} alt={f.alt} fill sizes="446px" className="object-cover" />
            </div>
            {f.title && <p className="mt-[10px] font-serif text-[25px] leading-[1.2] font-bold text-[#181818]">{f.title}</p>}
            {f.link && (
              <Link href={f.link.href} onClick={onNavigate} className="mt-2 text-[14px] leading-[1.35] font-bold text-[#181818] hover:underline">
                {f.link.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
