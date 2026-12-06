import { CONSENT_VERSION, leadSchema, zodIssuesToFieldErrors } from "@/lib/validations/lead";
import { fakeLeadReference, generateLeadReference } from "@/lib/reference";
import { withSecurityHeaders } from "@/lib/security-headers";

export const runtime = "edge";

const MAX_BYTES = 10 * 1024;

function json(data: unknown, status = 200, extra: HeadersInit = {}) {
  return Response.json(data, {
    status,
    headers: withSecurityHeaders({ "Cache-Control": "no-store", ...extra }),
  });
}

export async function POST(request: Request) {
  const ctype = request.headers.get("content-type") || "";
  if (!ctype.toLowerCase().includes("application/json")) {
    return json({ ok: false, error: "unsupported_media_type" }, 415);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BYTES) {
    return json({ ok: false, error: "payload_too_large" }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody || "null");
  } catch {
    return json({ ok: false, error: "invalid_json", errors: { form: "invalid" } }, 400);
  }

  // Honeypot first: fake success even if other fields are junk — no D1 write
  if (
    body &&
    typeof body === "object" &&
    "honeypot" in body &&
    String((body as { honeypot?: unknown }).honeypot ?? "").trim() !== ""
  ) {
    return json({ ok: true, reference: fakeLeadReference() });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, errors: zodIssuesToFieldErrors(parsed.error) }, 400);
  }

  const data = parsed.data;

  const id = crypto.randomUUID();
  const reference = generateLeadReference();
  const consentAt = new Date().toISOString();
  const ua = (request.headers.get("user-agent") || "").slice(0, 300);

  try {
    const { env } = await import("cloudflare:workers");
    const db = (env as { DB?: D1Database }).DB;
    if (!db) {
      return json({ ok: false, error: "service_unavailable" }, 503);
    }

    // Legacy NOT NULL columns kept populated for existing schema compatibility
    const result = await db
      .prepare(
        `INSERT INTO leads (
          id, created_at, locale, full_name, email, phone, city,
          property_type, currently_rented, message, consent,
          reference, idempotency_key, name, postcode, units, monthly_rent,
          consent_at, consent_version, user_agent
        ) VALUES (?, datetime('now'), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(idempotency_key) DO NOTHING`,
      )
      .bind(
        id,
        data.locale,
        data.name,
        data.email,
        data.phone,
        data.city,
        "n/a",
        "yes",
        data.message,
        1,
        reference,
        data.idempotency_key,
        data.name,
        data.postcode,
        data.units,
        data.monthly_rent,
        consentAt,
        CONSENT_VERSION,
        ua,
      )
      .run();

    if (result.meta.changes === 0) {
      const existing = await db
        .prepare(`SELECT reference FROM leads WHERE idempotency_key = ? LIMIT 1`)
        .bind(data.idempotency_key)
        .first<{ reference: string }>();
      if (existing?.reference) {
        return json({ ok: true, reference: existing.reference, idempotent: true });
      }
      return json({ ok: false, error: "conflict" }, 409);
    }

    return json({ ok: true, reference });
  } catch (err) {
    console.error("[leads] insert failed", err);
    return json({ ok: false, error: "server_error" }, 500);
  }
}

export async function GET() {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}
