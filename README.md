# Huurbaken

German-backed property investment company (fictional demo) that buys **rented homes and buildings directly from owners in the Netherlands**. Bilingual NL (default) / EN. Primary goal: owner lead capture.

## Live

- NL: https://huurbaken.mamagptt.workers.dev/nl  
- EN: https://huurbaken.mamagptt.workers.dev/en  

## Brand kit

![Huurbaken logo](public/brand/logo.svg)

| Asset | Path |
|-------|------|
| Logo | [public/brand/logo.svg](public/brand/logo.svg) |
| Icon | [public/brand/icon.svg](public/brand/icon.svg) |
| Favicon | [public/favicon.svg](public/favicon.svg) |

| Color | Hex | Role |
|-------|-----|------|
| Teal | `#0F6B5C` | Primary CTA |
| Ink | `#171A20` | Text / dark surfaces |
| Canvas | `#FFFFFF` | Page background |
| Ash | `#F4F4F4` | Subtle surfaces |
| Sand | `#E8E0D5` | Section / accent wash |
| Copper | `#B87333` | Decoration / large text only |
| Copper safe | `#8A5224` | Small text on light backgrounds (AA) |

**Fonts:** Newsreader (display), Sora (body/UI) via `next/font` with `font-display: swap`.

**Contrast notes**

| Pair | Approx ratio | AA body text |
|------|--------------|--------------|
| Teal `#0F6B5C` on white | 6.41:1 | Pass |
| White on teal `#0F6B5C` | 6.41:1 | Pass (buttons) |
| Copper `#B87333` on white | 3.79:1 | Fail — decoration / large text only |
| Copper safe `#8A5224` on white | 6.34:1 | Pass |
| Ink `#171A20` on white | 17.43:1 | Pass |

## Stack

- **vinext** (Next App Router on Cloudflare Workers)
- Tailwind CSS v4, React 19, **Zod** validation
- **D1** `huurbaken-leads` → table `leads`
- Security headers via `middleware.ts` + API `Cache-Control: no-store`

### Architecture

```
Browser (/nl|/en/…)
  → LeadForm (JSON POST /api/leads)
  → Zod shared schema
  → D1 parameterized INSERT (idempotency_key UNIQUE)
```

```
app/                 routes, api/leads, sitemap, robots
components/          Header, Footer, LeadForm
lib/                 i18n, seo, phone, postcode, validations
messages/            nl.json, en.json
migrations/          0001_create_leads.sql, 0002_extend_leads.sql
proxy.ts             security headers + x-locale (Next 16 proxy convention)
public/_headers      baseline headers for static assets
```

## Local setup

```bash
npm install
npx wrangler d1 migrations apply huurbaken-leads --local
npm run dev
```

`vite.config.ts` points the dev server at `.wrangler/state`, so `npm run dev` and `wrangler d1 … --local` share one local database.

Query local leads:

```bash
npx wrangler d1 execute huurbaken-leads --local --command "SELECT reference, email, created_at FROM leads ORDER BY created_at DESC LIMIT 5"
```

Self-check:

```bash
npm run typecheck
npx tsx lib/check-lead.ts
npm run build
```

## Remote (run yourself — not automated here)

```bash
npx wrangler d1 migrations apply huurbaken-leads --remote
npm run deploy
```

## API: `POST /api/leads`

**Request** `Content-Type: application/json` (max 10 KB)

```json
{
  "name": "Ada Owner",
  "email": "ada@example.com",
  "phone": "0612345678",
  "postcode": "1012AB",
  "city": "Amsterdam",
  "units": 2,
  "monthly_rent": 1850,
  "message": "optional",
  "consent": true,
  "locale": "nl",
  "idempotency_key": "550e8400-e29b-41d4-a716-446655440000",
  "honeypot": ""
}
```

**Success** `200` `{ "ok": true, "reference": "HB-2026-XXXXXX" }`  
**Validation** `400` `{ "ok": false, "errors": { "phone": "invalid_phone" } }`  
**Too large** `413` · **Wrong type** `415` · **Server** `500` `{ "ok": false, "error": "server_error" }`

Honeypot filled → fake `200` success, no D1 write. Duplicate `idempotency_key` → same `reference`, one row.

## Trade-offs & next steps

- **CSP** allows `'unsafe-inline'` for scripts/styles (vinext/React hydration). Tighten with nonces when the toolchain supports it.
- Add **Cloudflare Turnstile**, Workers **rate limiting** / KV per IP, email/CRM webhook on insert.
- GDPR retention job + deletion endpoint; analytics; automated e2e; error monitoring.
- **Legacy columns** `full_name`, `property_type`, `currently_rented`, `consent` are `NOT NULL` in the original production table. The API fills them (`full_name` mirrors `name`; the others get fixed placeholder values) so existing rows and constraints stay untouched. Drop them in a later table rebuild once old rows are migrated or archived.
- OG image: `public/og.png` (1200×630) is generated from `public/og.svg`.

## Privacy contact

`contact@huurbaken.example`
