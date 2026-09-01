# Minimum Future Instrumentation — PROPOSAL ONLY, NOT IMPLEMENTED

Nothing below has been built. This section exists to satisfy requirement 21 and 24:
it names the minimum work, the exact files that a future approved build would touch,
the files that must stay frozen, and the performance risk of each item.

## Design principle

Capture **first touch once**, persist it for the session, and **write it onto the record that
already exists at conversion**. Do not build a parallel analytics system.

```text
first touch (referrer + utm + landing path + timestamp)
        -> sessionStorage/localStorage, written once
        -> read at submit
        -> stored on the booking / enquiry record
        -> joined to revenue in existing admin reporting
```

## Phase 1 — attribution capture (unblocks A-1, A-3)

| Item | File(s) a future build would touch | Perf risk |
|---|---|---|
| First-touch capture helper (referrer, `utm_*`, landing path, device hint), written once per session | new `src/lib/attribution.ts` | Nil — a few hundred bytes, no network, runs after hydration |
| Attach attribution payload to the existing booking insert | `src/components/booking/BookingForm.tsx`, `src/components/HomepageQuickCallback.tsx` | Nil — extra JSON fields on an existing request |
| Nullable attribution columns on the existing booking table + matching grants/RLS | one additive migration | Nil at render time |
| AI-referrer classifier list (openai / perplexity / copilot / gemini / claude) | `src/lib/attribution.ts` | Nil |

## Phase 2 — event integrity (unblocks A-4, A-5, A-6, A-3)

| Item | File(s) | Perf risk |
|---|---|---|
| Queue `funnel_*` events before GA4 loads and flush on load, instead of dropping them | `src/lib/funnelTelemetry.ts` only | Nil — a small in-memory array; no change to the deferred GA4 loader, which must remain deferred |
| Fire the declared-but-unused `quote_shown` event | `src/components/booking/QuotationModal.tsx` (call site only) | Nil |
| CTA click events on `tel:`, `wa.me`, chatbot open, voice open, contact submit | existing CTA components | Nil — event handlers on existing anchors |
| One value-bearing GA4 conversion event on booking success | existing success path | Nil |

## Phase 3 — lead object (unblocks A-2, A-15)

A persistent enquiry/lead record with explicit states (LEAD / ENQUIRY / QUOTED / CONFIRMED /
COMPLETED / CANCELLED), a cancellation reason, and the Phase-1 attribution fields. Backend +
admin only. This is the largest item and should be authorised separately.

## Phase 4 — AI-agent observability (unblocks A-7)

Lightweight request counting inside `supabase/functions/mcp` (tool name, timestamp, coarse client
hint). Server-side only; **must not** alter the tool contract, tool output, provenance fields or
the SSE transport. No client identity beyond what the transport already carries; no PII.

## Explicitly out of scope of any future build

Adding content, pages, backlinks or schema *because* citation is currently weak. This audit found
no evidence linking those to the measured problem, and requirement 17 forbids it. The CID / Google
Maps entity mismatch (A-11) is EXTERNAL / OWNER-VERIFICATION REQUIRED and cannot be fixed in code.

## Performance and safety envelope for all future work

Protected and must remain unaffected: critical rendering path, bundle size, hydration behaviour,
the deferred GA4 loader, prerender output, FCP/LCP/CLS, the booking critical path, and MCP
transport and tool contracts.

## Must remain FROZEN unless a specific approval names them

`index.html` (GA4 loader and static hero), `scripts/vite-plugin-prerender.mjs`, `public/llms.txt`,
`public/robots.txt`, all sitemaps, `src/data/canonicalFacts.ts`, `src/data/regionalAuthority.ts`,
`src/data/businessFacts.ts`, `src/data/airportFacts.ts`, `src/lib/pricing.ts`, `src/lib/mcp/**`
tool contracts, all page/heading/metadata/JSON-LD surfaces, and every existing `audits/*` folder.
