import { z } from "zod";
import { normalizeDutchPhone } from "../phone";
import { normalizeDutchPostcode } from "../postcode";

export type LeadErrorCode =
  | "required"
  | "too_short"
  | "too_long"
  | "invalid"
  | "invalid_email"
  | "invalid_phone"
  | "invalid_postcode"
  | "invalid_units"
  | "invalid_rent"
  | "consent_required"
  | "invalid_locale"
  | "invalid_uuid";

export type FieldErrors = Partial<
  Record<
    | "name"
    | "email"
    | "phone"
    | "postcode"
    | "city"
    | "units"
    | "monthly_rent"
    | "message"
    | "consent"
    | "locale"
    | "idempotency_key"
    | "honeypot"
    | "form",
    LeadErrorCode
  >
>;

const uuidRe =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Fields are `unknown` so missing/mistyped values reach the transform and get our error codes, not Zod's English text.
export const leadSchema = z
  .object({
    name: z.unknown().optional(),
    email: z.unknown().optional(),
    phone: z.unknown().optional(),
    postcode: z.unknown().optional(),
    city: z.unknown().optional(),
    units: z.unknown().optional(),
    monthly_rent: z.unknown().optional(),
    message: z.unknown().optional(),
    consent: z.unknown().optional(),
    locale: z.unknown().optional(),
    idempotency_key: z.unknown().optional(),
    honeypot: z.unknown().optional(),
  })
  .transform((raw, ctx) => {
    const name = String(raw.name ?? "").trim();
    if (!name) {
      ctx.addIssue({ code: "custom", path: ["name"], message: "required" });
    } else if (name.length < 2) {
      ctx.addIssue({ code: "custom", path: ["name"], message: "too_short" });
    } else if (name.length > 100) {
      ctx.addIssue({ code: "custom", path: ["name"], message: "too_long" });
    }

    const emailRaw = String(raw.email ?? "").trim().toLowerCase();
    if (!emailRaw) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "required" });
    } else if (emailRaw.length > 254) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "too_long" });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "invalid_email" });
    }

    const phoneNorm = normalizeDutchPhone(String(raw.phone ?? ""));
    if (!String(raw.phone ?? "").trim()) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "required" });
    } else if (!phoneNorm) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "invalid_phone" });
    }

    const postcodeNorm = normalizeDutchPostcode(String(raw.postcode ?? ""));
    if (!String(raw.postcode ?? "").trim()) {
      ctx.addIssue({ code: "custom", path: ["postcode"], message: "required" });
    } else if (!postcodeNorm) {
      ctx.addIssue({ code: "custom", path: ["postcode"], message: "invalid_postcode" });
    }

    const city = String(raw.city ?? "").trim();
    if (!city) {
      ctx.addIssue({ code: "custom", path: ["city"], message: "required" });
    } else if (city.length < 2) {
      ctx.addIssue({ code: "custom", path: ["city"], message: "too_short" });
    } else if (city.length > 80) {
      ctx.addIssue({ code: "custom", path: ["city"], message: "too_long" });
    }

    const unitsRaw = String(raw.units ?? "").trim();
    const unitsNum = typeof raw.units === "number" ? raw.units : Number(unitsRaw);
    if (raw.units === null || raw.units === undefined || unitsRaw === "") {
      ctx.addIssue({ code: "custom", path: ["units"], message: "required" });
    } else if (!Number.isInteger(unitsNum) || unitsNum < 1 || unitsNum > 500) {
      ctx.addIssue({ code: "custom", path: ["units"], message: "invalid_units" });
    }

    let monthlyRent: number | null = null;
    const rentRaw = raw.monthly_rent;
    if (rentRaw !== undefined && rentRaw !== null && String(rentRaw).trim() !== "") {
      const n = typeof rentRaw === "number" ? rentRaw : Number(String(rentRaw).trim());
      if (!Number.isInteger(n) || n < 0 || n > 100_000) {
        ctx.addIssue({ code: "custom", path: ["monthly_rent"], message: "invalid_rent" });
      } else {
        monthlyRent = n;
      }
    }

    let message: string | null = null;
    if (raw.message !== undefined && raw.message !== null) {
      const m = String(raw.message).trim();
      if (m.length > 1000) {
        ctx.addIssue({ code: "custom", path: ["message"], message: "too_long" });
      } else if (m) {
        message = m;
      }
    }

    const consent =
      raw.consent === true || raw.consent === "true" || raw.consent === "on" || raw.consent === "1";
    if (!consent) {
      ctx.addIssue({ code: "custom", path: ["consent"], message: "consent_required" });
    }

    const locale = String(raw.locale ?? "");
    if (locale !== "nl" && locale !== "en") {
      ctx.addIssue({ code: "custom", path: ["locale"], message: "invalid_locale" });
    }

    const idem = String(raw.idempotency_key ?? "").trim();
    if (!idem || !uuidRe.test(idem)) {
      ctx.addIssue({ code: "custom", path: ["idempotency_key"], message: "invalid_uuid" });
    }

    const honeypot = String(raw.honeypot ?? "");

    return {
      name,
      email: emailRaw,
      phone: phoneNorm ?? "",
      postcode: postcodeNorm ?? "",
      city,
      units: Number.isFinite(unitsNum) ? unitsNum : 0,
      monthly_rent: monthlyRent,
      message,
      consent,
      locale: locale as "nl" | "en",
      idempotency_key: idem,
      honeypot,
    };
  });

export type LeadPayload = z.output<typeof leadSchema>;

const ERROR_CODES = new Set<string>([
  "required",
  "too_short",
  "too_long",
  "invalid",
  "invalid_email",
  "invalid_phone",
  "invalid_postcode",
  "invalid_units",
  "invalid_rent",
  "consent_required",
  "invalid_locale",
  "invalid_uuid",
]);

export function zodIssuesToFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !out[key as keyof FieldErrors]) {
      out[key as keyof FieldErrors] = ERROR_CODES.has(issue.message) ? (issue.message as LeadErrorCode) : "invalid";
    }
  }
  if (!Object.keys(out).length) out.form = "invalid";
  return out;
}

export const CONSENT_VERSION = "2026-12-06";
