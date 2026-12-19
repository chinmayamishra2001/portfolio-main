export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: real users never see or fill this. */
  company?: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 2000 },
  email: { max: 254 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function normalizeContact(raw: unknown): ContactInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name),
    email: str(r.email).toLowerCase(),
    subject: str(r.subject),
    message: str(r.message),
    company: str(r.company),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (input.name.length < LIMITS.name.min) errors.name = "Please enter your name.";
  else if (input.name.length > LIMITS.name.max) errors.name = `Name must be under ${LIMITS.name.max} characters.`;

  if (!input.email) errors.email = "Please enter your email address.";
  else if (input.email.length > LIMITS.email.max || !EMAIL_RE.test(input.email))
    errors.email = "Please enter a valid email address.";

  if (input.subject.length < LIMITS.subject.min) errors.subject = "Please add a short subject.";
  else if (input.subject.length > LIMITS.subject.max)
    errors.subject = `Subject must be under ${LIMITS.subject.max} characters.`;

  if (input.message.length < LIMITS.message.min)
    errors.message = `Message should be at least ${LIMITS.message.min} characters.`;
  else if (input.message.length > LIMITS.message.max)
    errors.message = `Message must be under ${LIMITS.message.max} characters.`;

  return errors;
}

export const isSpam = (input: ContactInput) => Boolean(input.company);

export function buildMailto(to: string, input: ContactInput) {
  const body = `${input.message}\n\n— ${input.name} (${input.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(input.subject)}&body=${encodeURIComponent(body)}`;
}
