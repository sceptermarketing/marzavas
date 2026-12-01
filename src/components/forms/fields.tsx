"use client";

import { forwardRef } from "react";

/** Form controls styled after the Design Your Ring panel in Figma. */

export const inputClass =
  "w-full rounded-[8px] border border-black/15 bg-white px-4 py-3 text-[16px] leading-[1.5] placeholder:text-black/45 focus:border-black focus:outline-none aria-[invalid=true]:border-red-600";

export function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[14px] leading-[1.5] font-bold">
      {children}
    </label>
  );
}

export function FieldError({ message, id }: { message?: string; id?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-[14px] leading-[1.5] text-red-700">
      {message}
    </p>
  );
}

export const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Input(
  { className = "", ...props },
  ref,
) {
  return <input ref={ref} className={`${inputClass} ${className}`} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea(
  { className = "", ...props },
  ref,
) {
  return <textarea ref={ref} className={`${inputClass} min-h-[96px] resize-y ${className}`} {...props} />;
});

export const Select = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(function Select(
  { className = "", children, ...props },
  ref,
) {
  return (
    <select ref={ref} className={`${inputClass} appearance-none bg-[url('/images/icons/chevron-down.svg')] bg-[length:10px] bg-[position:right_16px_center] bg-no-repeat pr-10 ${className}`} {...props}>
      {children}
    </select>
  );
});

/** Single-choice pill buttons (radio group). */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  name,
}: {
  label: string;
  options: readonly T[];
  value: T | undefined;
  onChange: (v: T) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[14px] leading-[1.5] font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2" role="radiogroup">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              name={name}
              onClick={() => onChange(o)}
              className={`h-9 cursor-pointer rounded-full border px-4 text-[14px] leading-none transition-colors ${
                on ? "border-black bg-black font-bold text-white" : "border-black/15 bg-white hover:border-black"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Two-option toggle (In-store / Virtual). */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[14px] leading-[1.5] font-bold">{label}</legend>
      <div className="grid grid-cols-2 overflow-hidden rounded-[8px] border border-black/15" role="radiogroup">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={o === value}
            onClick={() => onChange(o)}
            className={`h-11 cursor-pointer text-[14px] transition-colors ${o === value ? "bg-black font-bold text-white" : "bg-white hover:bg-neutral-100"}`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Off-screen field that only bots fill in. */
export const Honeypot = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function Honeypot(props, ref) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company
        <input ref={ref} tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
});

export function SubmitButton({ pending, children, className = "" }: { pending: boolean; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={`flex h-[54px] cursor-pointer items-center justify-center rounded-[12px] bg-black px-6 text-[16px] font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-60 ${className}`}
    >
      {pending ? "Sending…" : children}
    </button>
  );
}

/** Next few open days (store is closed Sundays), for the preferred-day chips. */
export function upcomingDays(count = 4, from = new Date()) {
  const out: string[] = [];
  const d = new Date(from);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push(d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }));
  }
  return out;
}
