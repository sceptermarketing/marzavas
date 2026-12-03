import { z } from "zod";

/** Shared validation for every website form (used in the browser and in /api/forms). */

const name = z.string().trim().min(2, "Please enter your name").max(100);
const email = z.string().trim().email("Please enter a valid email").max(200);
const phone = z
  .string()
  .trim()
  .min(7, "Please enter a phone number")
  .max(30)
  .regex(/^[0-9+().\-\s]+$/, "Please enter a valid phone number");
const optional = (s: z.ZodString) => s.optional().or(z.literal(""));
/** Hidden field bots fill in; real visitors never see it. */
const honeypot = z.string().max(200).optional();

export const ringDesignSchema = z.object({
  style: z.string().trim().min(1).max(60),
  stone: z.string().trim().min(1).max(40),
  metal: z.string().trim().min(1).max(40),
  budget: z.string().trim().max(40),
  notes: z.string().trim().max(2000).optional(),
  meet: z.enum(["In-store · Lorain", "Virtual appointment"]),
  day: z.string().trim().max(40),
  time: z.enum(["Morning", "Afternoon", "Late afternoon"]),
  name,
  phone,
  email: optional(email),
  /** Optional inspiration photo, base64 (kept under Vercel's 4.5 MB request limit). */
  photo: z
    .object({
      name: z.string().max(200),
      type: z.string().regex(/^image\/(jpeg|png|webp|heic|heif)$/),
      data: z.string().max(4_000_000),
    })
    .optional(),
  company: honeypot,
});

export const newsletterSchema = z.object({ email, company: honeypot });

export const quoteSchema = z.object({
  design: z.string().trim().min(1).max(200),
  name,
  email,
  phone,
  metal: z.string().trim().max(40).optional(),
  size: z.string().trim().max(40).optional(),
  message: z.string().trim().max(2000).optional(),
  company: honeypot,
});

export const contactSchema = z.object({
  name,
  email,
  phone,
  message: z.string().trim().max(2000).optional(),
  company: honeypot,
});

export const appointmentKinds = ["In-store visit", "Virtual appointment"] as const;
export const appointmentReasons = [
  "Engagement rings & bridal",
  "Custom jewelry design",
  "Jewelry repair",
  "Clock & watch repair",
  "Pre-owned Rolex & watches",
  "Something else",
] as const;
export const appointmentTimes = ["Morning", "Midday", "Afternoon"] as const;

export const appointmentSchema = z.object({
  kind: z.enum(appointmentKinds),
  reason: z.enum(appointmentReasons),
  day: z.string().trim().min(1, "Please choose a day").max(40),
  time: z.enum(appointmentTimes),
  name,
  phone,
  email: optional(email),
  message: z.string().trim().max(2000).optional(),
  company: honeypot,
});

export const formSchemas = {
  "ring-design": ringDesignSchema,
  newsletter: newsletterSchema,
  contact: contactSchema,
  quote: quoteSchema,
  appointment: appointmentSchema,
} as const;

export type FormName = keyof typeof formSchemas;

export const formTitles: Record<FormName, string> = {
  "ring-design": "Design Your Ring request",
  newsletter: "Newsletter sign-up",
  contact: "Website inquiry",
  quote: "Quote request",
  appointment: "Appointment request",
};

/** Posts a form to the API route. Throws with a readable message on failure. */
export async function submitForm(form: FormName, data: unknown) {
  const res = await fetch("/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form, data }),
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong. Please call us instead.");
}
