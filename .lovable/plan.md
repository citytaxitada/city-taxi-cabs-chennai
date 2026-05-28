
# City Cabs Chennai — Full Project Audit (28 May 2026)

Investigated SEO, schemas, indexing, dead code, integrations, and features in parallel. Below is the current state, then a tight cleanup proposal. No changes were made yet.

---

## A. Overall Health Scorecard

| Area | State | Notes |
|---|---|---|
| Routing / no blank pages | ✅ Healthy | All 53 pages registered in `App.tsx`; no orphan components found |
| Sitemaps (5 + index) | ✅ Healthy | 264 URLs across 5 children, `robots.txt:40` references index |
| Canonicals / hreflang | ✅ Correct | Self-referencing via `SEOHead.tsx`; `__INITIAL_CANONICAL__` guard live |
| Schema.org JSON-LD | ✅ Fixed | `Trip.departureLocation` bug closed; 14 valid `@type`s emitted |
| HTTPS audit | ✅ 445/445 pass | `https-audit-report.json` (May 17) |
| Pre-render manifest | ⚠️ Regression risk | `live-title-audit.md` (May 23) reports 126 URLs with generic shell titles |
| Booking + reCAPTCHA | ✅ Working | `CC+YYMMDD+seq` ref, v3 bypass on preview |
| Chatbot (Gemini) | ✅ Working | `google/gemini-2.5-flash` is valid via Lovable AI gateway (subagent flag is a false positive) |
| Voice Assistant | ✅ Working | Mutually exclusive, en-IN/en-GB female voice |
| Google Maps + Places | ⚠️ Legacy API | Uses legacy `google.maps.places.Autocomplete`; should migrate to Places API (New) per platform policy |
| WhatsApp / Email / Analytics | ✅ Working | All secrets present; track-visitor returning 200 |
| Dead code | ✅ Minimal | Only `public/placeholder.svg` confirmed unused |
| Stale audit artifacts at root | ⚠️ Clutter | 7 .md/.json/.csv reports dated May 17–23, now superseded |

---

## B. SEO & Schema Comparison

| Schema @type | Emitted | Where | Effectiveness |
|---|---|---|---|
| Organization / LocalBusiness | ✅ | `index.html:80-289` | High — sitewide identity, NAP, rating |
| OnlineBusiness | ✅ | `index.html` | High — Savaari-style commercial entity |
| TaxiService + OfferCatalog | ✅ | `index.html` | High — 6 service offers |
| TaxiReservation + ReserveAction | ✅ | `SEOHead.tsx:21-67` | High — per-route booking intent (valid shape) |
| Car (Sedan/SUV/Tempo) ItemList | ✅ | `fleetSchemas.ts` → Tariff/Luxury/Tempo | Medium — wired on 3 fleet pages only |
| Airport (IATA MAA) | ✅ | `AirportTransfers.tsx` | High |
| AggregateRating 4.8 / 2450 | ✅ | Frozen in `ratingConfig.ts` | High — consistent across all pages |
| Review | ✅ | `index.html` | Medium — static set, not user-generated |
| FAQPage / BreadcrumbList | ✅ | Multiple pages | High |
| Trip.departureLocation | ❌ Removed | — | Was 6 validator errors; fixed |

---

## C. Issues Worth Acting On

| # | Issue | Impact | Recommended action |
|---|---|---|---|
| 1 | `live-title-audit.md` flags 126 URLs with shell `<title>` on May 23 — pre-render manifest may not have shipped to edge | High SEO — titles drive CTR | Re-run `node scripts/audit-live-titles.mjs` against production; if still failing, verify `scripts/vite-plugin-prerender.mjs` ran during last publish and routes are present in `dist/` |
| 2 | 7 stale root-level audit reports (route-content-audit.md, indexing-audit.md, live-title-audit.md, seo-audit-report.md/json, sitemap-audit-report.csv, https-audit-report.json) | Clutter, confusing future audits | Move to `/audits/archive/2026-05/` or delete; keep `MARKETING_CHECKLIST.md` |
| 3 | `public/placeholder.svg` unreferenced (default Lovable asset) | Tiny; clutter | Delete |
| 4 | Google Maps using **legacy** Places (`google.maps.places.Autocomplete`) in `LocationAutocomplete.tsx`, `HotelSearchAutocomplete.tsx` | Future-deprecation risk; not blocking today | Defer — plan a separate ticket to migrate to `PlaceAutocompleteElement` / `AutocompleteSuggestion` (per platform rules) |
| 5 | Deliberate URL overlap between `sitemap-priority.xml` / `sitemap-long-tail.xml` and child sitemaps | Possible GSC "duplicate in sitemap" warnings | Keep (documented tiered crawl-budget strategy) — monitor only |

---

## D. Proposed Cleanup (Build-mode scope)

Narrow, safe-only changes. Nothing touches business logic, schemas, routes, or integrations.

1. **Archive stale audits** — create `audits/archive/2026-05/` and move the 7 reports (route-content-audit.md, indexing-audit.md, live-title-audit.md, seo-audit-report.md, seo-audit-report.json, sitemap-audit-report.csv, https-audit-report.json). Add a one-line `audits/README.md` explaining the location.
2. **Delete `public/placeholder.svg`** after a final `rg` check confirms zero references.
3. **Re-run live audits** — execute `node scripts/audit-live-titles.mjs --base=https://cabschennai.in` and `node scripts/audit-seo-uniqueness.mjs` to produce fresh reports inside `audits/` so the May 23 regression flag is either confirmed (and gets its own fix ticket) or cleared.
4. **Final summary table** — write `audits/2026-05-28-state.md` capturing sections A–C above for future reference.

### Out of scope (call out, do not change now)
- Places (New) migration — multi-component refactor, needs its own plan.
- Any schema additions — current set already covers Organization, LocalBusiness, OnlineBusiness, TaxiService, TaxiReservation, ReserveAction, Car, Airport, AggregateRating, Review, FAQ, Breadcrumb. No gaps vs Savaari pattern.
- Sitemap tier consolidation — current overlap is intentional.

### Files touched
- New: `audits/README.md`, `audits/archive/2026-05/*` (moved), `audits/2026-05-28-state.md`
- Deleted: `public/placeholder.svg`
- Unchanged: every `src/`, `supabase/`, `scripts/`, `index.html` file

### Verification
- `rg "placeholder.svg"` returns no hits before delete
- `node scripts/audit-live-titles.mjs` exit code 0 (or new failure list captured)
- Build is unchanged (no source edits)

Approve to proceed, or tell me to drop / add steps.
