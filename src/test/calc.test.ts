import { describe, expect, it } from "vitest";

import { evaluate } from "@/lib/calc";
import { contactSchema } from "@/lib/contact.schema";

describe("calculator demo follows the Python original", () => {
  it("respects operator precedence", () => {
    expect(evaluate("2+3*4")).toEqual({ ok: true, text: "14" });
  });
  it("division always gives a decimal", () => {
    expect(evaluate("8/2")).toEqual({ ok: true, text: "4.0" });
  });
  it("reports division by zero", () => {
    expect(evaluate("5/0")).toEqual({ ok: false, text: "Error: Div by 0" });
  });
  it("reports a broken expression", () => {
    expect(evaluate("5+*")).toEqual({ ok: false, text: "Error" });
  });
});

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse({ name: "Asha", email: "asha@example.com", message: "Hi" }).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ name: "Asha", email: "not-an-email", message: "Hi" }).success).toBe(false);
  });
  it("rejects an empty message", () => {
    expect(contactSchema.safeParse({ name: "Asha", email: "asha@example.com", message: "   " }).success).toBe(false);
  });
});
