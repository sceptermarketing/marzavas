import { NextResponse } from "next/server";
import { Resend } from "resend";
import { formSchemas, formTitles, type FormName } from "@/lib/forms";
import { site } from "@/lib/site";

/**
 * Receives every website form and emails it to the store.
 *
 * Needs these environment variables (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY    API key from resend.com
 *   FORMS_TO_EMAIL    where enquiries go (comma-separate several addresses)
 *   FORMS_FROM_EMAIL  optional sender, e.g. "Marzavas Website <web@yourdomain.com>" (domain verified in Resend)
 * Without them, forms return a clear error in production and are only logged in development.
 */

const labels: Record<string, string> = {
  meet: "How to meet",
  kind: "Appointment type",
  reason: "Reason for visit",
  day: "Preferred day",
  time: "Preferred time",
  stone: "Center stone",
  metal: "Metal",
  style: "Starting style",
  notes: "Notes",
  message: "Inquiry",
  design: "Design",
  size: "Size",
};

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let body: { form?: string; data?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const form = body.form as FormName;
  const schema = formSchemas[form];
  if (!schema) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });

  const parsed = schema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields." }, { status: 422 });
  }

  const { company, photo, ...fields } = parsed.data as Record<string, string | undefined> & {
    photo?: { name: string; type: string; data: string };
  };
  // Honeypot filled: pretend it worked so bots learn nothing.
  if (company) return NextResponse.json({ ok: true });

  const rows = Object.entries(fields).filter(([, v]) => v);
  if (photo) rows.push(["photo", `${photo.name} (attached)`]);
  const title = formTitles[form];
  const text = rows.map(([k, v]) => `${labels[k] ?? k[0].toUpperCase() + k.slice(1)}: ${v}`).join("\n");
  const html = `<h2>${escape(title)}</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${escape(labels[k] ?? k[0].toUpperCase() + k.slice(1))}</b></td><td>${escape(String(v)).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO_EMAIL;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[forms] ${title} (email not configured)\n${text}`);
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json(
      { ok: false, error: `Online forms aren’t set up yet. Please call us at ${site.phone}.` },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const replyTo = fields.email || undefined;
  const { error } = await resend.emails.send({
    from: process.env.FORMS_FROM_EMAIL ?? "Marzavas Website <onboarding@resend.dev>",
    to: to.split(",").map((s) => s.trim()),
    replyTo,
    subject: `${title}${fields.name ? ` from ${fields.name}` : ""}`,
    text,
    html,
    attachments: photo ? [{ filename: photo.name, content: photo.data }] : undefined,
  });
  if (error) {
    console.error("[forms] send failed", error);
    return NextResponse.json({ ok: false, error: `We couldn’t send that. Please call us at ${site.phone}.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
