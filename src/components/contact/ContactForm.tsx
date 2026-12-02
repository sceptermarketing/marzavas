"use client";

import { useState } from "react";
import { contactSchema, submitForm } from "@/lib/forms";

type Field = "name" | "email" | "phone" | "message";

/* Figma "Inquiry form" (2040:7980): 14px bold labels, 18px-padded fields on the grey card. */
const fieldClass =
  "w-full rounded-[8px] border border-black/[0.08] bg-transparent p-[18px] text-[16px] leading-[1.55] text-black placeholder:text-black/60 focus:border-black focus:outline-none aria-[invalid=true]:border-red-600";

export default function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const field = (id: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="flex flex-col gap-[10px]">
      <label htmlFor={`contact-${id}`} className="text-[14px] leading-[1.5] font-bold">
        {label}
      </label>
      <input
        id={`contact-${id}`}
        name={id}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `contact-${id}-error` : undefined}
        className={fieldClass}
        {...props}
      />
      {errors[id] && (
        <p id={`contact-${id}-error`} className="text-[14px] leading-[1.5] text-red-700">
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const data = Object.fromEntries(["name", "email", "phone", "message", "company"].map((k) => [k, String(fd.get(k) ?? "")]));
        const check = contactSchema.safeParse(data);
        if (!check.success) {
          const next: Partial<Record<Field, string>> = {};
          for (const issue of check.error.issues) {
            const key = issue.path[0] as Field;
            next[key] ??= issue.message;
          }
          setErrors(next);
          setState("idle");
          return;
        }
        setErrors({});
        setState("pending");
        try {
          await submitForm("contact", check.data);
          setState("done");
          setMsg("Thank you! We’ll be in touch soon.");
          form.reset();
        } catch (err) {
          setState("error");
          setMsg((err as Error).message);
        }
      }}
    >
      {field("name", "Name *", { type: "text", autoComplete: "name", placeholder: "Your full name" })}
      {field("email", "Email *", { type: "email", autoComplete: "email", placeholder: "Your email address" })}
      {field("phone", "Phone *", { type: "tel", autoComplete: "tel", placeholder: "Your phone number" })}
      <div className="flex flex-col gap-[10px]">
        <label htmlFor="contact-message" className="text-[14px] leading-[1.5] font-bold">
          Inquiry
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell us about your piece, idea, or question"
          className={`${fieldClass} h-[133px] resize-y`}
        />
      </div>
      {/* Honeypot: bots fill it, people never see it */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px" />
      <p className="text-[13px] leading-[1.55]">* Required fields</p>
      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={state === "pending"}
          className="cursor-pointer rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-60"
        >
          {state === "pending" ? "Sending…" : "Send Inquiry"}
        </button>
        {(state === "done" || state === "error") && (
          <p role="status" className={`text-[14px] leading-[1.5] ${state === "error" ? "text-red-700" : ""}`}>
            {msg}
          </p>
        )}
      </div>
    </form>
  );
}
