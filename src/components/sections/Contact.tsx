"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";
import clsx from "clsx";
import { useState, type FormEvent } from "react";
import { profile, whatsappLink } from "@/data/profile";
import { basePath } from "@/lib/site";
import {
  LIMITS,
  buildMailto,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "@/lib/validation";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; note?: string }
  | { kind: "mail" }
  | { kind: "error"; message: string; mailto?: string };

const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "", company: "" };

/** Where the form is delivered, decided at build time (see README). */
const API = process.env.NEXT_PUBLIC_CONTACT_API === "1" ? `${basePath}/api/contact/` : "";
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

const channels = [
  { label: "LinkedIn", value: "in/chinmaya-mishra", href: profile.links.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: "chinmayamishra2001", href: profile.links.github, Icon: GithubIcon },
  { label: "WhatsApp", value: profile.phoneDisplay, href: whatsappLink(), Icon: WhatsappIcon },
];

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute group-focus-within:text-electric-soft">
          {label} <span aria-hidden>*</span>
        </label>
        {hint && <span className="font-mono text-[10px] text-dim">{hint}</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 flex items-center gap-1.5 text-xs text-rose-300"
          >
            <AlertCircle className="h-3.5 w-3.5" aria-hidden /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls = (bad?: string) =>
  clsx(
    "mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-paper placeholder:text-dim outline-none transition-colors",
    "focus:border-electric focus:ring-0",
    bad ? "border-rose-400/70" : "border-line-strong",
  );

export function Contact() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const update = (k: keyof ContactInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateContact(normalizeContact(next)));
    if (status.kind === "error") setStatus({ kind: "idle" });
  };
  const blur = (k: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(normalizeContact(values)));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = normalizeContact(values);
    const errs = validateContact(input);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      const first = (["name", "email", "subject", "message"] as const).find((k) => errs[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (input.company) {
      setStatus({ kind: "sent" });
      return;
    }
    const mailto = buildMailto(profile.email, input);
    if (!API && !ENDPOINT) {
      window.location.href = mailto;
      setStatus({ kind: "mail" });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(API || ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(input),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors; dev?: boolean };
      if (res.ok) {
        setStatus({ kind: "sent", note: data.dev ? "Development mode: saved to .contact-messages/messages.jsonl." : undefined });
        setValues(EMPTY);
        setTouched({});
        return;
      }
      if (data.errors) setErrors(data.errors);
      setStatus({ kind: "error", message: data.error || "Something went wrong while sending.", mailto });
    } catch {
      setStatus({ kind: "error", message: "Network error: the message was not sent.", mailto });
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  const err = (k: keyof ContactInput) => (touched[k] ? errors[k] : undefined);
  const aria = (k: keyof ContactInput) => ({
    "aria-invalid": Boolean(err(k)),
    "aria-describedby": err(k) ? `contact-${k}-error` : undefined,
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <SectionHeading index="07" kicker="Contact" id="contact-title" title="Let's build something" accent="intelligent." />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5" data-stagger>
            <p data-reveal="up" className="eyebrow mb-4">
              Email
            </p>
            <div data-reveal="up" className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="link-underline break-all font-display text-[clamp(1.4rem,2.4vw,2.1rem)] font-semibold tracking-tight text-paper"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-mute transition hover:border-paper hover:text-paper"
              >
                {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email copied" : ""}
              </span>
            </div>

            <ul className="mt-12 border-t border-line">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label} data-reveal="up">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border-b border-line py-5 transition-colors hover:text-paper"
                  >
                    <Icon className="h-5 w-5 text-mute transition-colors group-hover:text-electric" />
                    <span className="font-display text-xl font-semibold uppercase tracking-tight text-paper">{label}</span>
                    <span className="ml-auto truncate text-sm text-mute">{value}</span>
                    <ArrowUpRight className="h-4 w-4 flex-none text-dim transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <p data-reveal="up" className="mt-8 text-sm text-mute">
              {profile.location} · Open to full-time roles and collaborations.
            </p>
          </div>

          <form
            noValidate
            onSubmit={onSubmit}
            data-reveal="up"
            className="relative space-y-9 rounded-[2rem] border border-line bg-coal p-7 md:p-12 lg:col-span-7"
            aria-describedby="form-status"
          >
            <div className="grid gap-9 sm:grid-cols-2">
              <Field id="contact-name" label="Name" error={err("name")}>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  maxLength={LIMITS.name.max}
                  onChange={(e) => update("name", e.target.value)}
                  onBlur={() => blur("name")}
                  className={inputCls(err("name"))}
                  placeholder="Your name"
                  required
                  {...aria("name")}
                />
              </Field>
              <Field id="contact-email" label="Email" error={err("email")}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  maxLength={LIMITS.email.max}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => blur("email")}
                  className={inputCls(err("email"))}
                  placeholder="you@company.com"
                  required
                  {...aria("email")}
                />
              </Field>
            </div>
            <Field id="contact-subject" label="Subject" error={err("subject")}>
              <input
                id="contact-subject"
                name="subject"
                value={values.subject}
                maxLength={LIMITS.subject.max}
                onChange={(e) => update("subject", e.target.value)}
                onBlur={() => blur("subject")}
                className={inputCls(err("subject"))}
                placeholder="Automation project, role, collaboration…"
                required
                {...aria("subject")}
              />
            </Field>
            <Field id="contact-message" label="Message" error={err("message")} hint={`${values.message.trim().length}/${LIMITS.message.max}`}>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                maxLength={LIMITS.message.max}
                onChange={(e) => update("message", e.target.value)}
                onBlur={() => blur("message")}
                className={clsx(inputCls(err("message")), "resize-y")}
                placeholder="Tell me about the process or idea…"
                required
                data-lenis-prevent
                {...aria("message")}
              />
            </Field>

            {/* Honeypot: hidden from people and assistive tech. */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
              <label htmlFor="contact-company">Company</label>
              <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={(e) => update("company", e.target.value)} />
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary disabled:cursor-wait disabled:opacity-70">
                {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <p className="text-xs text-dim">All fields are required.</p>
            </div>

            <div id="form-status" role="status" aria-live="polite">
              <AnimatePresence mode="wait">
                {status.kind === "sent" && (
                  <motion.p key="sent" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none" aria-hidden />
                    <span>
                      Thanks! Your message was sent. I&apos;ll get back to you soon.
                      {status.note && <span className="block text-xs text-emerald-300/80">{status.note}</span>}
                    </span>
                  </motion.p>
                )}
                {status.kind === "mail" && (
                  <motion.p key="mail" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-2xl border border-electric/40 bg-electric/10 p-4 text-sm text-paper/90">
                    <Mail className="mt-0.5 h-4 w-4 flex-none text-electric-soft" aria-hidden />
                    <span>
                      Your email app should now be open with the message ready. Just press send. Nothing opened? Email{" "}
                      <a className="underline" href={`mailto:${profile.email}`}>
                        {profile.email}
                      </a>
                      .
                    </span>
                  </motion.p>
                )}
                {status.kind === "error" && (
                  <motion.p key="error" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 rounded-2xl border border-rose-400/40 bg-rose-400/10 p-4 text-sm text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-none" aria-hidden />
                    <span>
                      {status.message}{" "}
                      {status.mailto && (
                        <a className="font-medium text-white underline" href={status.mailto}>
                          Send it by email instead
                        </a>
                      )}
                    </span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
