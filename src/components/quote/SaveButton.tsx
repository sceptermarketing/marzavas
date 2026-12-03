"use client";

import { useEffect, useState } from "react";
import { onSavedChange, readSaved, writeSaved } from "@/lib/saved";

/** Figma Quote Flow bookmark: saves the design to the visitor's Saved Designs (this browser). */
export default function SaveButton({ id, name }: { id: string; name: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(readSaved().includes(id));
    sync();
    return onSavedChange(sync);
  }, [id]);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved designs` : `Save ${name}`}
      title={saved ? "Saved: see your saved designs from the bookmark in the header" : "Save this design"}
      onClick={() => {
        const list = readSaved().filter((x) => x !== id);
        writeSaved(saved ? list : [...list, id]);
      }}
      className="flex shrink-0 cursor-pointer items-center rounded-[12px] bg-[#fefefe] p-[7px] transition-colors hover:bg-white"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M6.5 4h11v16.5L12 16l-5.5 4.5V4z" />
      </svg>
    </button>
  );
}
