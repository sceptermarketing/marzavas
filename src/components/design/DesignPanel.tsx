"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChipGroup, FieldError, Honeypot, Input, Label, Segmented, Select, Textarea, upcomingDays } from "../forms/fields";
import { ringDesignSchema, submitForm } from "@/lib/forms";
import { budgets, centerStones, meetTimes, metals, ringImage, ringStyles } from "@/lib/ring-styles";
import { site } from "@/lib/site";

/**
 * "Design Your Ring" side panel (Figma: Personalized Ring Design – User Flow).
 * Step 1 starting style → Step 2 stone & metal → Step 3 meet our designer → confirmation.
 */

const NOT_SURE = "Not sure yet";
const MAX_PHOTO = 3 * 1024 * 1024;
const meetOptions = ["In-store · Lorain", "Virtual appointment"] as const;

type Meet = (typeof meetOptions)[number];
type Photo = { name: string; type: string; data: string };

export default function DesignPanel({ initialStyle, onClose }: { initialStyle?: string; onClose: () => void }) {
  const days = useMemo(() => [...upcomingDays(4), "Other"], []);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(initialStyle ? 2 : 1);
  const [style, setStyle] = useState<string>(initialStyle ?? "");
  const [stone, setStone] = useState<string>(centerStones[0]);
  const [metal, setMetal] = useState<string>(metals[0]);
  const [budget, setBudget] = useState<string>(budgets[0]);
  const [notes, setNotes] = useState("");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [meet, setMeet] = useState<Meet>(meetOptions[0]);
  const [day, setDay] = useState(days[0]);
  const [time, setTime] = useState<(typeof meetTimes)[number]>("Morning");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const styleLabel = style || NOT_SURE;
  const styleSlug = ringStyles.find((r) => r.name === style)?.slug;

  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Lock page scroll, focus the panel, close on Escape.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [step]);

  const onPhoto = (file: File | undefined) => {
    setPhotoError("");
    if (!file) return setPhoto(null);
    if (!file.type.startsWith("image/")) return setPhotoError("Please choose an image file.");
    if (file.size > MAX_PHOTO) return setPhotoError("Please choose a photo under 3 MB.");
    const reader = new FileReader();
    reader.onload = () => setPhoto({ name: file.name, type: file.type, data: String(reader.result).split(",")[1] ?? "" });
    reader.readAsDataURL(file);
  };

  const submit = async () => {
    const data = {
      style: styleLabel,
      stone,
      metal,
      budget,
      notes,
      meet,
      day,
      time,
      name,
      phone,
      email,
      photo: photo ?? undefined,
      company,
    };
    const parsed = ringDesignSchema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSendError("");
    setSending(true);
    try {
      await submitForm("ring-design", parsed.data);
      setStep(4);
    } catch (e) {
      setSendError((e as Error).message);
    } finally {
      setSending(false);
    }
  };

  const stepLabel = { 1: "Starting style", 2: "Stone & metal", 3: "Meet our designer" } as const;

  return (
    <div className="fixed inset-0 z-50" role="presentation">
      <div aria-hidden className="absolute inset-0 animate-[fade-in_200ms_ease-out] bg-black/50" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="design-panel-title"
        tabIndex={-1}
        className="absolute inset-y-0 right-0 flex w-full max-w-[520px] animate-[slide-in_300ms_cubic-bezier(0.22,0.61,0.36,1)] flex-col bg-white outline-none"
      >
        {/* Header */}
        <div className="px-6 pt-8 sm:px-10">
          <div className="flex items-center justify-between">
            <h2 id="design-panel-title" className="font-serif text-[32px] leading-[1.1] font-bold">
              Design Your Ring
            </h2>
            <button type="button" aria-label="Close" onClick={onClose} className="flex size-10 cursor-pointer items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                <path d="M3 3l14 14M17 3L3 17" stroke="black" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {step < 4 && (
            <>
              <p className="mt-6 text-[12px] font-bold tracking-[2.88px] text-black/60 uppercase">
                Step {step} of 3 · {stepLabel[step as 1 | 2 | 3]}
              </p>
              <div className="mt-3 h-1 w-full rounded-full bg-neutral-200" aria-hidden>
                <div className="h-full rounded-full bg-black transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
              </div>
            </>
          )}
        </div>

        {/* Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto px-6 py-6 sm:px-10">
          {step === 1 && (
            <div className="flex flex-col gap-5">
              <p className="text-[14px] leading-[1.5] text-black/70">Pick a style to start from, or skip and decide with our designer.</p>
              <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Starting style">
                {ringStyles.map((r) => (
                  <button
                    key={r.slug}
                    type="button"
                    role="radio"
                    aria-checked={style === r.name}
                    onClick={() => setStyle(r.name)}
                    className={`flex h-[100px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[8px] border bg-white px-2 transition-colors ${
                      style === r.name ? "border-black shadow-[0_0_0_1px_#000]" : "border-black/15 hover:border-black"
                    }`}
                  >
                    <Image src={ringImage(r.slug)} alt="" width={92} height={40} className="h-10 w-auto max-w-full object-contain" />
                    <span className="text-center text-[12px] leading-[1.2] font-bold">{r.name}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                role="radio"
                aria-checked={style === ""}
                onClick={() => setStyle("")}
                className={`h-12 cursor-pointer rounded-[8px] border border-dashed text-[14px] font-bold transition-colors ${
                  style === "" ? "border-black bg-surface" : "border-black/25 hover:border-black"
                }`}
              >
                Not sure yet — I’ll decide with the designer
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 rounded-[12px] bg-neutral-100 p-3">
                <span className="flex h-[60px] w-[86px] shrink-0 items-center justify-center rounded-[6px] bg-white">
                  {styleSlug && <Image src={ringImage(styleSlug)} alt="" width={80} height={36} className="h-9 w-auto object-contain" />}
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] font-bold tracking-[2px] text-black/60 uppercase">Starting style</span>
                  <span className="block font-serif text-[22px] leading-[1.2] font-bold">{styleLabel}</span>
                </span>
                <button type="button" onClick={() => setStep(1)} className="cursor-pointer px-2 text-[14px] font-bold underline">
                  Change
                </button>
              </div>
              <ChipGroup name="stone" label="Center stone" options={centerStones} value={stone as (typeof centerStones)[number]} onChange={setStone} />
              <ChipGroup name="metal" label="Metal" options={metals} value={metal as (typeof metals)[number]} onChange={setMetal} />
              <div>
                <Label htmlFor="dp-budget">Budget (optional)</Label>
                <Select id="dp-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label htmlFor="dp-notes">Anything else? (optional)</Label>
                <Textarea id="dp-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ring size, a photo you love, or an idea…" />
              </div>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-[14px] font-bold underline">
                  + {photo ? "Replace photo" : "Attach a photo"}
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" className="sr-only" onChange={(e) => onPhoto(e.target.files?.[0])} />
                </label>
                {photo && (
                  <p className="mt-2 flex items-center gap-3 text-[14px]">
                    <span className="truncate">{photo.name}</span>
                    <button type="button" onClick={() => setPhoto(null)} className="cursor-pointer text-black/60 underline">
                      Remove
                    </button>
                  </p>
                )}
                <FieldError message={photoError} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 rounded-[12px] bg-neutral-100 p-3">
                <span className="flex h-[44px] w-[64px] shrink-0 items-center justify-center rounded-[6px] bg-white">
                  {styleSlug && <Image src={ringImage(styleSlug)} alt="" width={60} height={28} className="h-7 w-auto object-contain" />}
                </span>
                <span className="flex-1 text-[14px] font-bold">
                  {styleLabel} · {stone} · {metal}
                </span>
                <button type="button" onClick={() => setStep(2)} className="cursor-pointer px-2 text-[14px] font-bold underline">
                  Edit
                </button>
              </div>
              <Segmented label="How would you like to meet?" options={meetOptions} value={meet} onChange={setMeet} />
              <ChipGroup name="day" label="Preferred day" options={days} value={day} onChange={setDay} />
              <ChipGroup name="time" label="Preferred time" options={meetTimes} value={time} onChange={setTime} />
              <fieldset className="relative flex flex-col gap-3">
                <legend className="mb-2 text-[14px] leading-[1.5] font-bold">Your details</legend>
                <Honeypot value={company} onChange={(e) => setCompany(e.target.value)} />
                <div>
                  <Input placeholder="Full name" aria-label="Full name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
                  <FieldError message={errors.name} />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <Input placeholder="Phone" aria-label="Phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} />
                    <FieldError message={errors.phone} />
                  </div>
                  <div>
                    <Input placeholder="Email" aria-label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
                    <FieldError message={errors.email} />
                  </div>
                </div>
              </fieldset>
              {sendError && (
                <p role="alert" className="text-[14px] text-red-700">
                  {sendError}
                </p>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-6" role="status">
              <span className="flex size-16 items-center justify-center rounded-full bg-black" aria-hidden>
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <path d="M6 14.5l5 5L22 8.5" stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="font-serif text-[40px] leading-[1.1] font-bold">Your request is in.</h3>
              <p className="text-[16px] leading-[1.5] text-black/70">
                Thanks, {name.trim().split(" ")[0]}. A Marzavas designer will call you to confirm your appointment and talk through your ideas.
              </p>
              <dl className="rounded-[12px] bg-neutral-100 px-5 py-2 text-[14px]">
                {[
                  ["Style", styleLabel],
                  ["Center stone", stone],
                  ["Metal", metal],
                  ["Budget", budget],
                  ["Appointment", `${meet === "Virtual appointment" ? "Virtual" : "In-store"} · ${day} · ${time}`],
                ].map(([k, v], i) => (
                  <div key={k} className={`flex justify-between gap-4 py-3 ${i ? "border-t border-black/10" : ""}`}>
                    <dt className="text-black/60">{k}</dt>
                    <dd className="text-right font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="mb-3 text-[14px] font-bold">What happens next</p>
                <ol className="flex flex-col gap-2 text-[16px] leading-[1.5]">
                  {["We call to confirm your time", "Meet our designer and see stone options", "Approve your design, then we craft it"].map((t, i) => (
                    <li key={t} className="flex items-baseline gap-3">
                      <span className="font-gilda text-[14px] text-black/60">0{i + 1}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 px-6 pt-4 pb-6 sm:px-10">
          {step === 1 && <PrimaryButton onClick={() => setStep(2)}>Continue</PrimaryButton>}
          {step === 2 && (
            <>
              <PrimaryButton onClick={() => setStep(3)}>Continue</PrimaryButton>
              <p className="text-center text-[12px] text-black/60">No payment needed. This just helps our designer prepare.</p>
            </>
          )}
          {step === 3 && (
            <>
              <PrimaryButton onClick={submit} disabled={sending}>
                {sending ? "Sending…" : "Request Appointment"}
              </PrimaryButton>
              <p className="text-center text-[12px] text-black/60">We’ll call to confirm your time. No payment needed.</p>
            </>
          )}
          {step === 4 && (
            <>
              <button
                type="button"
                onClick={onClose}
                className="h-[52px] cursor-pointer rounded-[12px] border border-black text-[16px] font-bold transition-colors hover:bg-neutral-100"
              >
                Back to Browsing
              </button>
              <p className="text-center text-[12px] text-black/60">
                Questions? Call{" "}
                <a href={site.phoneHref} className="underline">
                  {site.phone}
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="h-[52px] cursor-pointer rounded-[12px] bg-black text-[16px] font-bold text-white transition-colors hover:bg-neutral-800 disabled:cursor-wait disabled:opacity-60"
    >
      {children}
    </button>
  );
}
