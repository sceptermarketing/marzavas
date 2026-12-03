"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon, { icons } from "../Icon";
import { onSavedChange, readSaved } from "@/lib/saved";

/** Header bookmark: opens Saved Designs and shows how many are saved. */
export default function SavedLink() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const sync = () => setCount(readSaved().length);
    sync();
    return onSavedChange(sync);
  }, []);

  return (
    <Link href="/saved" aria-label={count ? `Saved designs (${count})` : "Saved designs"} className="relative hidden sm:block">
      <Icon {...icons.bookmark} />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -top-1.5 -right-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-black px-1 text-[11px] leading-none font-bold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
