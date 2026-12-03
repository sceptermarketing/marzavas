"use client";

/** Opens the page's quote request dialog (see QuoteDialog). */
export default function QuoteButton({ className = "", children = "Request a Quote" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("quote:open"))}
      className={`flex h-[54px] cursor-pointer items-center justify-center rounded-[12px] bg-black px-6 text-[16px] leading-[normal] font-bold text-white transition-colors hover:bg-neutral-800 ${className}`}
    >
      {children}
    </button>
  );
}
