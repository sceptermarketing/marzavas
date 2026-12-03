"use client";

import { useEffect, useRef, useState } from "react";
import { quoteSchema, submitForm } from "@/lib/forms";
import { site } from "@/lib/site";

type Field = "name" | "email" | "phone";

const fieldClass =
  "w-full rounded-[8px] border border-black/[0.12] bg-white px-4 py-3 text-[16px] leading-[1.5] placeholder:text-black/45 focus:border-black focus:outline-none aria-[invalid=true]:border-red-600";
const labelClass = "mb-2 block text-[14px] leading-[1.5] font-bold";
const ringMetals = ["White gold", "Yellow gold", "Rose gold"];

/**
 * Quote request form in a dialog, opened by any QuoteButton on the page ("quote:open" event).
 * The design is filled in; everything else but name, email and phone is optional.
 */
export default function QuoteDialog({
  design,
  sizeLabel,
  sizes,
  metals = ringMetals,
  metalLabel = "Metal",
  messageLabel = "Tell us about your ideas",
  messagePlaceholder = "Stone, budget, timeline, or anything else",
}: {
  design: string;
  sizeLabel: string;
  sizes: string[];
  metals?: string[];
  metalLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const show = () => {
      setState("idle");
      setErrors({});
      setOpen(true);
    };
    window.addEventListener("quote:open", show);
    return () => window.removeEventListener("quote:open", show);
  }, []);

  // Native <dialog>: focus trap, Esc to close and a backdrop come for free.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const field = (id: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`quote-${id}`} className={labelClass}>
        {label}
      </label>
      <input id={`quote-${id}`} name={id} aria-invalid={!!errors[id]} className={fieldClass} {...props} />
      {errors[id] && <p className="mt-1 text-[13px] leading-[1.5] text-red-700">{errors[id]}</p>}
    </div>
  );

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quote-title"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === dialog.current && setOpen(false)}
      className="m-auto w-[calc(100%-24px)] max-w-[560px] rounded-[16px] bg-white p-0 text-black backdrop:bg-black/60 open:motion-safe:animate-[fade-in_200ms_ease-out]"
    >
      <div className="flex max-h-[calc(100dvh-24px)] flex-col overflow-y-auto p-6 md:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="quote-title" className="font-serif text-[28px] leading-[1.15] font-bold md:text-[32px]">
              Request a Quote
            </h2>
            <p className="mt-1 text-[14px] leading-[1.45] text-[#535862]">{design}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-neutral-100"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {state === "done" ? (
          <div className="flex flex-col items-start gap-4 py-4">
            <p className="text-[16px] leading-[1.5]">{msg}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-[48px] cursor-pointer rounded-[12px] bg-black px-6 text-[16px] font-bold text-white hover:bg-neutral-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            noValidate
            className="flex flex-col gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const data = { design, ...Object.fromEntries(["name", "email", "phone", "metal", "size", "message", "company"].map((k) => [k, String(fd.get(k) ?? "")])) };
              const check = quoteSchema.safeParse(data);
              if (!check.success) {
                const next: Partial<Record<Field, string>> = {};
                for (const issue of check.error.issues) next[issue.path[0] as Field] ??= issue.message;
                setErrors(next);
                return;
              }
              setErrors({});
              setState("pending");
              try {
                await submitForm("quote", check.data);
                setState("done");
                setMsg("Thank you! Our team will be in touch soon to talk through your design and pricing.");
              } catch (err) {
                setState("error");
                setMsg((err as Error).message);
              }
            }}
          >
            {field("name", "Name *", { type: "text", autoComplete: "name", placeholder: "Your full name" })}
            <div className="grid gap-4 sm:grid-cols-2">
              {field("email", "Email *", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
              {field("phone", "Phone *", { type: "tel", autoComplete: "tel", placeholder: "(440) 555-0123" })}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-metal" className={labelClass}>
                  {metalLabel}
                </label>
                <select id="quote-metal" name="metal" className={fieldClass} defaultValue="Not sure yet">
                  {["Not sure yet", ...metals].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quote-size" className={labelClass}>
                  {sizeLabel}
                </label>
                <select id="quote-size" name="size" className={fieldClass} defaultValue="">
                  <option value="">Not sure yet</option>
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="quote-message" className={labelClass}>
                {messageLabel}
              </label>
              <textarea
                id="quote-message"
                name="message"
                rows={3}
                placeholder={messagePlaceholder}
                className={`${fieldClass} resize-y`}
              />
            </div>
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px" />
            <button
              type="submit"
              disabled={state === "pending"}
              className="mt-1 h-[54px] w-full cursor-pointer rounded-[12px] bg-black text-[16px] font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-60"
            >
              {state === "pending" ? "Sending…" : "Send Quote Request"}
            </button>
            {state === "error" && <p className="text-[14px] text-red-700">{msg}</p>}
            <p className="text-center text-[13px] leading-[1.45] text-[#535862]">
              Prefer to talk? Call{" "}
              <a href={site.phoneHref} className="font-bold underline">
                {site.phone}
              </a>
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
