"use client";

import { useState } from "react";
import { newsletterSchema, submitForm } from "@/lib/forms";

/** Footer "Subscribe us" form. */
export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  return (
    <form
      noValidate
      className="flex flex-col gap-3 md:flex-row md:items-center"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const data = { email: String(fd.get("email") ?? ""), company: String(fd.get("company") ?? "") };
        const check = newsletterSchema.safeParse(data);
        if (!check.success) {
          setState("error");
          setMsg("Please enter a valid email address.");
          return;
        }
        setState("pending");
        try {
          await submitForm("newsletter", data);
          setState("done");
          setMsg("Thanks for subscribing!");
          form.reset();
        } catch (err) {
          setState("error");
          setMsg((err as Error).message);
        }
      }}
    >
      <p className="flex-1 text-[24px] leading-[normal] uppercase">Subscribe us</p>
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex gap-3">
          <label htmlFor="footer-email" className="sr-only">
            Email address
          </label>
          <input
            id="footer-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            aria-invalid={state === "error"}
            className="min-w-0 flex-1 rounded-[12px] bg-neutral-100 px-6 py-4 text-[16px] leading-[normal] placeholder:text-black focus:outline-2 focus:outline-black"
          />
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px" />
          <button
            type="submit"
            disabled={state === "pending"}
            className="cursor-pointer rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] text-white hover:bg-neutral-800 disabled:opacity-60"
          >
            {state === "pending" ? "…" : "Subscribe"}
          </button>
        </div>
        {(state === "done" || state === "error") && (
          <p role="status" className={`text-[14px] ${state === "error" ? "text-red-700" : "text-black"}`}>
            {msg}
          </p>
        )}
      </div>
    </form>
  );
}
