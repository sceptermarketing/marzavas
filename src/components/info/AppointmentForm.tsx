"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { appointmentKinds, appointmentReasons, appointmentSchema, appointmentTimes, submitForm } from "@/lib/forms";
import { site } from "@/lib/site";

type Field = "day" | "name" | "phone" | "email";
type Kind = (typeof appointmentKinds)[number];

const fieldClass =
  "w-full rounded-[8px] border border-black/[0.08] bg-white p-[18px] text-[16px] leading-[1.55] text-black placeholder:text-black/60 focus:border-black focus:outline-none aria-[invalid=true]:border-red-600";
const labelClass = "text-[14px] leading-[1.5] font-bold";

/** Local date as yyyy-mm-dd, for the date picker's minimum. */
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

/** Appointment request form. /appointment?type=virtual opens on a virtual appointment. */
export default function AppointmentForm() {
  // The plain form renders on the server; the query-aware one takes over in the browser.
  return (
    <Suspense fallback={<Form />}>
      <FormWithQuery />
    </Suspense>
  );
}

function FormWithQuery() {
  return <Form virtual={useSearchParams().get("type") === "virtual"} />;
}

function Form({ virtual = false }: { virtual?: boolean }) {
  const [kind, setKind] = useState<Kind>("In-store visit");
  const [time, setTime] = useState<(typeof appointmentTimes)[number]>("Morning");
  const [minDay, setMinDay] = useState<string>();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => setMinDay(today()), []);
  useEffect(() => {
    if (virtual) setKind("Virtual appointment");
  }, [virtual]);

  const err = (id: Field) =>
    errors[id] && (
      <p id={`appt-${id}-error`} className="text-[14px] leading-[1.5] text-red-700">
        {errors[id]}
      </p>
    );
  const aria = (id: Field) => ({ "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `appt-${id}-error` : undefined });

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const data = {
          kind,
          time,
          ...Object.fromEntries(["reason", "day", "name", "phone", "email", "message", "company"].map((k) => [k, String(fd.get(k) ?? "")])),
        };
        const check = appointmentSchema.safeParse(data);
        if (!check.success) {
          const next: Partial<Record<Field, string>> = {};
          for (const issue of check.error.issues) next[issue.path[0] as Field] ??= issue.message;
          setErrors(next);
          setState("idle");
          return;
        }
        if (new Date(`${check.data.day}T12:00`).getDay() === 0) {
          setErrors({ day: "We’re closed on Sundays. Please choose Monday to Saturday." });
          return;
        }
        setErrors({});
        setState("pending");
        try {
          await submitForm("appointment", check.data);
          setState("done");
          setMsg("Thank you! We’ll call or email to confirm your time.");
          form.reset();
        } catch (error) {
          setState("error");
          setMsg((error as Error).message);
        }
      }}
    >
      <fieldset className="flex flex-col gap-[10px]">
        <legend className={`${labelClass} mb-[10px]`}>How would you like to meet? *</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {appointmentKinds.map((k) => (
            <label
              key={k}
              className={`flex cursor-pointer flex-col gap-1 rounded-[12px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-black ${
                kind === k ? "border-black bg-white" : "border-black/[0.08] hover:border-black/40"
              }`}
            >
              <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
              <span className="flex items-center justify-between gap-2 text-[16px] font-bold">
                {k}
                <span aria-hidden className={`flex size-5 items-center justify-center rounded-full border ${kind === k ? "border-black" : "border-black/30"}`}>
                  {kind === k && <span className="size-[10px] rounded-full bg-black" />}
                </span>
              </span>
              <span className="text-[14px] leading-[1.5] text-black/70">
                {k === "In-store visit" ? `${site.address.street}, ${site.address.city}` : "A video call from home"}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-[10px]">
        <label htmlFor="appt-reason" className={labelClass}>
          What can we help with? *
        </label>
        <select
          id="appt-reason"
          name="reason"
          defaultValue={appointmentReasons[0]}
          className={`${fieldClass} appearance-none bg-[url('/images/icons/chevron-down.svg')] bg-[length:12px] bg-[position:right_18px_center] bg-no-repeat pr-12`}
        >
          {appointmentReasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-[10px]">
          <label htmlFor="appt-day" className={labelClass}>
            Preferred day *
          </label>
          <input id="appt-day" name="day" type="date" min={minDay} className={fieldClass} {...aria("day")} />
          {err("day")}
        </div>
        <fieldset className="flex flex-col gap-[10px]">
          <legend className={`${labelClass} mb-[10px]`}>Preferred time *</legend>
          <div className="grid grid-cols-3 gap-2">
            {appointmentTimes.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={time === t}
                onClick={() => setTime(t)}
                className={`h-[62px] cursor-pointer rounded-[8px] border text-[15px] transition-colors ${
                  time === t ? "border-black bg-black font-bold text-white" : "border-black/[0.08] bg-white hover:border-black/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-[10px]">
          <label htmlFor="appt-name" className={labelClass}>
            Name *
          </label>
          <input id="appt-name" name="name" type="text" autoComplete="name" placeholder="Your full name" className={fieldClass} {...aria("name")} />
          {err("name")}
        </div>
        <div className="flex flex-col gap-[10px]">
          <label htmlFor="appt-phone" className={labelClass}>
            Phone *
          </label>
          <input id="appt-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" className={fieldClass} {...aria("phone")} />
          {err("phone")}
        </div>
      </div>
      <div className="flex flex-col gap-[10px]">
        <label htmlFor="appt-email" className={labelClass}>
          Email
        </label>
        <input id="appt-email" name="email" type="email" autoComplete="email" placeholder="Your email address" className={fieldClass} {...aria("email")} />
        {err("email")}
      </div>
      <div className="flex flex-col gap-[10px]">
        <label htmlFor="appt-message" className={labelClass}>
          Anything we should know?
        </label>
        <textarea id="appt-message" name="message" rows={3} placeholder="A piece you’re looking for, a repair, an idea…" className={`${fieldClass} h-[120px] resize-y`} />
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px" />

      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={state === "pending"}
          className="cursor-pointer rounded-[12px] bg-black px-6 py-4 text-[16px] leading-[normal] font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-60"
        >
          {state === "pending" ? "Sending…" : "Request Appointment"}
        </button>
        <p className="text-[13px] leading-[1.55] text-black/70">* Required. We’ll confirm your time by phone or email; requests aren’t booked until we do.</p>
        {(state === "done" || state === "error") && (
          <p role="status" className={`text-[14px] leading-[1.5] ${state === "error" ? "text-red-700" : ""}`}>
            {msg}
          </p>
        )}
      </div>
    </form>
  );
}
