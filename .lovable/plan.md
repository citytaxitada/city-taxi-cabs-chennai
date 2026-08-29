# AI + Analytics Attribution Audit v1.0 — Audit Plan (Read-Only)

Audit-only. No source, public, database, config, MCP, SEO, pricing, booking or UI file is created, modified or deployed. The only writes are new report files under `audits/ai-analytics-attribution-v1.0/`.

## Pre-flight evidence already confirmed this turn

- MCP endpoint `POST /functions/v1/mcp` is **LIVE** (JSON-RPC over SSE; requires `Accept: application/json, text/event-stream` — a plain JSON Accept returns 406). `tools/list` returns the tool set; `get_service_area` returns a live provenance-carrying answer whose `primaryStates` are Tamil Nadu, Andhra Pradesh, Puducherry, Karnataka with Kerala as outbound drop-off only — matching `regionalAuthority.ts` and `llms.txt`. Manifest at `.lovable/mcp/manifest.json` declares `auth: none`, server `cabs-chennai-mcp` v2.0.0, all tools `readOnlyHint: true`.
- GA4 `G-7RMK0VW792` is injected by a deferred loader in `index.html`; `trackFunnel` has 3 call sites (`HeroBookingPanel`, `BookingForm`, `HomepageQuickCallback`).
- Prior audits exist and will be reused unchanged: `ai-citation-benchmark-v1.0/`, `external-entity-authority-v1.0/`, `marketing-sales-funnel-v1.0/`, `ai-citation-mcp-health-v1.0/`, `ai-visibility-v1|v2/`.

## What the audit will do

1. **MCP layer** — re-probe all 18 tools live (initialize, tools/list, sampled tools/call), compare live output against `canonicalFacts.ts`, `regionalAuthority.ts`, `businessFacts.ts`, `airportFacts.ts`; record inconsistencies without repair. Classify status: live / healthy / stale / limited, and note that MCP is a pull interface with **no request logging or client identification**, i.e. zero attribution surface today.
2. **Lovable AI dashboard evidence** — analyse the 60 Gemini requests / 0.03 credits / 100% success / ~702 ms / Gemini 2.5 Flash Lite separately, using AI Gateway request logs where available. State plainly whether any of it is public-search or citation evidence.
3. **Reconciliation** — explain why the 60 Lovable Gateway calls and the 24-query live Gemini grounding benchmark are different measurements (own outbound app/audit calls vs. simulated public retrieval), and that neither observes Google AI Overviews.
4. **Analytics & attribution** — inventory GA4 config, deferred-load timing, funnel events, UTM/referrer/landing-page capture, CTA instrumentation, visitor counter vs GA4 divergence; determine which traffic classes (Google, Bing, answer engines, direct, referral, AI agents/MCP) can be distinguished.
5. **Commercial join** — determine whether an AI/search referral can be tied to landing page → enquiry → lead → booking → revenue; cross-check against `marketing-sales-funnel-v1.0` (no persistent lead object, no source/UTM capture).
6. **AI-facing surfaces, measurement readiness only** — `llms.txt`, canonical pages, MCP exposure, existing AI instrumentation.
7. **Classification & priority** — every finding labelled OBSERVED / VERIFIED / INFERRED / NOT DETERMINABLE / EXTERNAL-OWNER-VERIFICATION-REQUIRED; P0–P3 matrix split into "fixable inside the project" vs "requires Google/GBP/external evidence".
8. **Minimum future instrumentation** — described only, not implemented, with an explicit performance-risk assessment (critical path, bundle, hydration, page speed, booking flow, MCP transport must stay untouched).
9. **Final verdict** — MCP status + AI citation status + attribution status + commercial measurement status + single highest priority.

## Reports to be produced (only these)

`audits/ai-analytics-attribution-v1.0/`
- `README.md`
- `mcp-health-and-consistency.md`
- `lovable-ai-usage-analysis.md`
- `measurement-reconciliation.md`
- `analytics-attribution-audit.md`
- `ai-traffic-observability.md`
- `commercial-measurement-gap.md`
- `priority-matrix.csv`
- `future-instrumentation-plan.md` (proposal only)
- `final-verdict.md`

## Frozen — must not be touched in this audit or in any follow-up without a separate approval

`src/**`, `public/**` (incl. `llms.txt`, `robots.txt`, sitemaps), `index.html`, `supabase/**` (incl. the MCP function), `scripts/vite-plugin-prerender.mjs`, all pricing/fact/authority data modules, all existing `audits/*` folders, GA4 configuration and any database data.

## Constraints

Read-only tooling: file reads, ripgrep, live HTTP probes of already-public endpoints, read-only DB queries, AI Gateway log reads. No writes outside the new audit folder, no build, no deploy, no analytics change. No recommendation to add content, backlinks, pages or schema purely because citation is weak; no claim that MCP improves Google AI Overview citations.
