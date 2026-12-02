"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon, { icons } from "./Icon";
import { mainNav, site, type NavItem } from "@/lib/site";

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

  const active = mainNav.find((i) => i.label === menu && i.children);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40" onMouseLeave={closeSoon}>
      {/* Announcement bar */}
      <div className="flex items-center justify-center bg-black px-[10px] py-2">
        <p className="text-[13px] leading-[normal] font-bold text-white">{site.tagline}</p>
      </div>

      {/* Main nav */}
      <div
        className={`relative bg-white pt-3 pb-4 transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_20px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-5 laptop:px-10 desktop:px-[56px]">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Image src="/images/logo.png" alt={site.name} width={248} height={41} priority className="h-[30px] w-auto md:h-[36px]" />
          </Link>
          {/* Nav sits centred in the space between the logo and the actions. */}
          <div className="hidden min-w-0 flex-1 justify-center px-7 xl:flex">
            <nav aria-label="Main" className="flex items-center gap-4 2xl:gap-6">
              {mainNav.map((item) =>
                item.children ? (
                  <div key={item.label} className="flex items-center" onMouseEnter={() => openMenu(item.label)}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className={`text-[14px] leading-[normal] whitespace-nowrap hover:opacity-70 ${isCurrent(item.href) ? "font-bold" : ""}`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={menu === item.label}
                      aria-controls="mega-menu"
                      onClick={() => setMenu(menu === item.label ? null : item.label)}
                      className="cursor-pointer"
                    >
                      <Icon {...icons.chevronDown} size={20} className={`transition-transform ${menu === item.label ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={closeSoon}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className={`text-[14px] leading-[normal] whitespace-nowrap hover:opacity-70 ${isCurrent(item.href) ? "font-bold" : ""}`}
                  >
                    {item.label}
                  </Link>
                ),
              )}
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

        {/* Desktop dropdown */}
        {active && (
          <div
            id="mega-menu"
            onMouseEnter={() => openMenu(active.label)}
            className="absolute inset-x-0 top-full hidden border-t border-black/10 bg-white shadow-[0_12px_24px_rgba(0,0,0,0.08)] xl:block"
          >
            <MegaPanel item={active} onNavigate={() => setMenu(null)} />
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
                  {item.children && (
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
                {item.children && mobileSub === item.label && (
                  <ul className="pb-3 pl-4">
                    {item.children.map((c) => (
                      <li key={c.href}>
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

function MegaPanel({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-[1920px] gap-16 px-10 desktop:px-[56px] py-10">
      <div className="flex-1">
        <p className="mb-4 text-[12px] font-bold tracking-[2.88px] text-black/60 uppercase">{item.label}</p>
        <ul className="grid grid-cols-2 gap-x-12 gap-y-1">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={onNavigate} className="block py-2 font-serif text-[24px] leading-[1.2] font-bold hover:underline">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={item.href} onClick={onNavigate} className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold hover:underline">
          View all {item.label}
          <Icon {...icons.arrowRight} />
        </Link>
      </div>
      {item.feature && (
        <Link href={item.feature.href} onClick={onNavigate} className="group relative block h-[240px] w-[360px] shrink-0 overflow-hidden rounded-[12px]">
          <Image src={item.feature.image} alt="" fill sizes="360px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-5 left-5 font-serif text-[24px] font-bold text-white">{item.feature.title}</span>
        </Link>
      )}
    </div>
  );
}
