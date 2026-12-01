import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
  className?: string;
};

/** Figma primary button: 24/16 padding, 12px radius, Helvetica Bold 16px. */
export default function Button({ href, children, variant = "dark", className = "" }: ButtonProps) {
  const colors =
    variant === "dark" ? "bg-black text-white hover:bg-neutral-800" : "bg-white text-black hover:bg-neutral-100";
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-[12px] px-6 py-4 text-[16px] leading-[normal] font-bold transition-colors ${colors} ${className}`}
    >
      {children}
    </Link>
  );
}
