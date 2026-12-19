import { describe, expect, it } from "vitest";
import { buildMailto, isSpam, normalizeContact, validateContact } from "@/lib/validation";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Automation project",
  message: "Hello, I would like to talk about an RPA project for our finance team.",
};

describe("validateContact", () => {
  it("accepts a valid message", () => {
    expect(validateContact(normalizeContact(valid))).toEqual({});
  });

  it("trims and lowercases input", () => {
    const n = normalizeContact({ ...valid, name: "  Ada  ", email: " ADA@Example.COM " });
    expect(n.name).toBe("Ada");
    expect(n.email).toBe("ada@example.com");
  });

  it("flags every missing field", () => {
    const e = validateContact(normalizeContact({}));
    expect(Object.keys(e).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it.each(["plain", "a@b", "a@b.c", "a b@c.com", "@x.com"])("rejects invalid email %s", (email) => {
    expect(validateContact(normalizeContact({ ...valid, email })).email).toBeDefined();
  });

  it("enforces message length bounds", () => {
    expect(validateContact(normalizeContact({ ...valid, message: "too short" })).message).toBeDefined();
    expect(validateContact(normalizeContact({ ...valid, message: "x".repeat(2001) })).message).toBeDefined();
  });

  it("ignores non-string and non-object input safely", () => {
    expect(() => normalizeContact(null)).not.toThrow();
    expect(normalizeContact({ name: 42 }).name).toBe("");
  });
});

describe("helpers", () => {
  it("detects the honeypot", () => {
    expect(isSpam(normalizeContact({ ...valid, company: "Bots Inc" }))).toBe(true);
    expect(isSpam(normalizeContact(valid))).toBe(false);
  });

  it("builds an encoded mailto link", () => {
    const link = buildMailto("me@example.com", normalizeContact(valid));
    expect(link.startsWith("mailto:me@example.com?subject=Automation%20project&body=")).toBe(true);
  });
});
