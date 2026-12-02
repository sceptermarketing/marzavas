"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll-in animations. Mark elements with `data-reveal` ("up" by default, or "left" | "right" | "zoom"),
 * or mark a container with `data-reveal-stagger` to bring its children in one after another.
 * The hidden start state only applies once <html> has the `reveal-ready` class (set before paint in the
 * layout, and never when the visitor prefers reduced motion), so content is never hidden without JS.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("reveal-ready")) return;

    // Stagger containers hand their children a delay and reveal them together.
    document
      .querySelectorAll<HTMLElement>("[data-reveal-stagger]")
      .forEach((group) => {
        Array.from(group.children).forEach((child, i) => {
          const el = child as HTMLElement;
          if (!el.hasAttribute("data-reveal"))
            el.setAttribute("data-reveal", group.dataset.revealStagger || "up");
          el.style.setProperty("--reveal-delay", `${i * 110}ms`);
        });
      });

    const show = (el: HTMLElement) => {
      el.classList.add("is-revealed");
      // Once in, hand the element back to its own transitions (hover lifts etc.).
      const done = () => {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-revealed");
        el.style.removeProperty("--reveal-delay");
      };
      const delay =
        parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      window.setTimeout(done, delay + 950);
    };

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const group = el.closest<HTMLElement>("[data-reveal-stagger]");
          // Children of a stagger group come in together, in order.
          if (group && el.parentElement === group) {
            Array.from(group.children).forEach((c) => {
              if ((c as HTMLElement).hasAttribute("data-reveal")) {
                io.unobserve(c);
                show(c as HTMLElement);
              }
            });
          } else {
            io.unobserve(el);
            show(el);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
