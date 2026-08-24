# AI Citation + MCP Health Recovery v1.0 — Executive Summary

Date: 2026-08-24 · Mode: diagnose-first, repair verified P0/P1 only

## Verdict

MCP is **LIVE AND HEALTHY**. The AI-citation weakness is **not** an MCP defect — it is a
crawl-surface defect on the single highest-impression URL plus unresolved distance facts.
One P0 was found and fixed; one commercial contradiction is reported for owner decision.

## MCP live status

| Check | Result |
| --- | --- |
| Endpoint | `https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp` |
| Reachability | HTTP 200 (`/.mcp/list-tools`) |
| `initialize` handshake | OK — protocol `2025-06-18` |
| `tools/list` | 18 tools, all read-only |
| `tools/call` (`get_service_area`) | OK — returns authority-derived coverage incl. Kerala DROP_OFF_ONLY |
| Source-vs-live match | Match — deployed bundle reflects `destinationScopes` + retired-CID removal |
| Provenance | source / verifiedAt / scope / confidence / freshnessStatus present on all fact tools |
| PII / credential exposure | none (41/41 blocking commercial checks, 76/76 MCP fact checks) |

## Crawl / structured-data status

| Surface | Status |
| --- | --- |
| Core hubs (`/`, `/airport-transfers`, `/sri-city`) | 200, indexable, JSON-LD present |
| Reverse routes (Sri City / Gummidipoondi / Tada / Sullurupeta → Chennai) | 200, self-canonical, 2 JSON-LD blocks, in `sitemap-priority.xml` |
| Local / near-me intent layer | internal-only by design (v1.1 decision) — not an AI-surface defect |
| AI crawlers | GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, **Google-Extended**, Applebot-Extended, CCBot, Meta, Mistral all `Allow: /` |
| `llms.txt` | 200, coverage + Kerala drop-off-only statement correct |

## P0 fixed — homepage served document had no canonical / no og:title

`/` is served from `dist/index.html`, but the homepage prerender was written only to
`home.prerendered.html` / `index.prerendered.html`. So the document Google, Gemini and
non-JS AI fetchers actually receive for the site's highest-impression URL (13,190 impressions)
carried **no `rel=canonical` and no `og:title`/`og:description`** — matching
`audits/ai-citation-ctr-v1.0/10-schema-coverage.csv` (`/` → canonical `n`, og_title `n`).

Fix (2 files, no product/booking/commercial change):
1. `index.html` — homepage canonical + og:title/og:description/og:url + twitter title/description,
   each marked `data-prerender="1"` so `src/main.tsx` removes them once react-helmet commits.
2. `scripts/vite-plugin-prerender.mjs` —
   - per-route render strips those homepage-default tags from the template, so every route file
     still emits exactly **one** canonical / description / og:title (verified in `dist/`);
   - the inlined route-meta script strips the homepage canonical + og:url and sets
     `robots=noindex,follow` on any **unknown** path served through the SPA fallback, so the
     2026 "Duplicate without user-selected canonical" regression cannot return.

## Reported, not changed — commercial contradiction

`llms.txt` vs `canonicalFacts.ts` distance drift (11 routes, reported-class, owner decision):
most are ±5–10 km rounding, but **CHENNAI_HOSUR is canonical 45 km vs llms.txt 305 km**.
45 km is a Bangalore–Hosur figure, not Chennai–Hosur. Fares were not touched.
Owner confirmation required before either value is treated as canonical.

## Verification

- `audit-regional-authority.mjs` — 48/48 pass
- `audit-mcp-fact-consistency.mjs` — 76/76 pass
- `audit-commercial-facts.mjs` — 41/41 blocking pass, 11 reported (above)
- `validate-prerender.mjs` — 1 `<title>`, 1 `<h1>`, 171 internal links, **0 orphans**
- `audit-perf-budget.mjs` — all budgets OK (index.html 44.4 KB / 45.0 KB ceiling)
- Vitest — 103/103 pass (two stale route-meta test files realigned to the shipped
  `24/7 One Way Cab` title formula and fare-first description formula)

Booking, pricing, commercial and client behaviour: unchanged.
