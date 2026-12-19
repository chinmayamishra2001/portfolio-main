/**
 * POST /api/contact — only built with `npm run build:server` (DEPLOY_TARGET=server).
 * Secrets stay on the server: RESEND_API_KEY is read here and never sent to the browser.
 */
import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { isSpam, normalizeContact, validateContact } from "@/lib/validation";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const input = normalizeContact(body);
  // Pretend success for bots so they don't retry.
  if (isSpam(input)) return NextResponse.json({ ok: true });

  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (apiKey && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: input.email,
        subject: `[Portfolio] ${input.subject}`,
        html: `<p><strong>${escapeHtml(input.name)}</strong> &lt;${escapeHtml(input.email)}&gt;</p><p>${escapeHtml(
          input.message,
        ).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "The message could not be sent right now." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // No mail provider configured: in development, keep messages in a local file so the form is testable.
  if (process.env.NODE_ENV !== "production") {
    const dir = path.join(process.cwd(), ".contact-messages");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "messages.jsonl"),
      JSON.stringify({ ...input, company: undefined, at: new Date().toISOString() }) + "\n",
    );
    return NextResponse.json({ ok: true, dev: true });
  }

  return NextResponse.json(
    { ok: false, error: "Email delivery is not configured.", fallback: "mailto" },
    { status: 503 },
  );
}
