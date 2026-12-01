"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Icon, { icons } from "./Icon";

const navItems = [
  { label: "Custom Jewelry", href: "/custom-jewelry" },
  { label: "Wedding", href: "/wedding", dropdown: true },
  { label: "Jewelry", href: "/jewelry", dropdown: true },
  { label: "Watches", href: "/watches", dropdown: true },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-30">
      {/* Announcement bar */}
      <div className="flex items-center justify-center bg-black px-[10px] py-2">
        <p className="text-[13px] leading-[normal] font-bold text-white">
          Family Owned. Lorain Rooted. Since 1957.
        </p>
      </div>

      {/* Main nav */}
      <div className="bg-white pt-3 pb-4">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 md:px-[56px]">
          <div className="flex items-center gap-7">
            <Link href="/" aria-label="Marzavas & Son Jewelers home" className="shrink-0">
              <Image
                src="/images/logo.png"
                alt="Marzavas & Son Jewelers"
                width={248}
                height={41}
                priority
                className="h-[34px] w-auto md:h-[41.29px]"
              />
            </Link>
            <nav aria-label="Main" className="hidden items-center gap-4 xl:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center text-[14px] leading-[normal] whitespace-nowrap hover:opacity-70"
                >
                  {item.label}
                  {item.dropdown && <Icon {...icons.chevronDown} size={20} />}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button type="button" aria-label="Search" className="hidden cursor-pointer sm:block">
              <Icon {...icons.search} />
            </button>
            <Link href="/wishlist" aria-label="Saved items" className="hidden sm:block">
              <Icon {...icons.bookmark} />
            </Link>
            <Link href="/cart" aria-label="Shopping bag" className="hidden sm:block">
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
                className="hidden items-center justify-center gap-1 rounded-[12px] bg-black px-3 py-2 sm:flex text-[14px] leading-[normal] whitespace-nowrap text-white hover:bg-neutral-800"
              >
                <Icon {...icons.call} />
                Contact Us
              </Link>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] xl:hidden"
            >
              <span className={`h-[2px] w-6 bg-black transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-[2px] w-6 bg-black transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-[2px] w-6 bg-black transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <nav aria-label="Mobile" className="border-t border-neutral-200 px-4 pt-2 xl:hidden">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-neutral-100 py-3 text-[16px]"
              >
                {item.label}
                {item.dropdown && <Icon {...icons.chevronDown} size={20} className="-rotate-90" />}
              </Link>
            ))}
            <Link
              href="/virtual-appointment"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1 py-3 text-[16px]"
            >
              <Icon {...icons.speaker} />
              Virtual Appointment
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
