
# Phase 2.5 — Enterprise Service Network Knowledge Hub

Build **one** new canonical authority page at `/service-network` that consolidates the entire transport network into a single semantic hub. Fully additive — no changes to booking, pricing, routing, existing schema, or existing audits. Reuses every knowledge dataset and component already shipped in Phase 1 + B1–B4.

---

## Scope

- **New page:** `/service-network` (CollectionPage — canonical parent hub for districts, localities, routes, airports, industries, pilgrimage, tourism, medical, corporate).
- **New route registration:** `src/App.tsx` + lazy import.
- **New prerender entry:** `scripts/vite-plugin-prerender.mjs` (title/description/canonical/OG + full linked @graph).
- **New sitemap entry:** `scripts/generate-sitemaps.mjs` → added to `sitemap-priority.xml` with `priority=0.9`.
- **New audit report:** `audits/phase2-5-service-network-report.md`.
- **No edits** to: pricing, booking flow, admin, edge functions, existing routes, existing schemas, existing audit scripts (they'll pick this URL up automatically since they walk `dist/`).

---

## Page Architecture

Single React page (`src/pages/ServiceNetwork.tsx`) composed **entirely of existing components + curated datasets already in the repo**:

```text
Hero (network philosophy — factual, no sales copy)
  ↓
Coverage Overview (TN → Districts → Localities → Routes → Booking hierarchy)
  ↓
Chennai Coverage        → chennaiLocalities.ts + localityKnowledge.ts (zones)
  ↓
Tamil Nadu Coverage     → districtKnowledge.ts (all curated districts)
  ↓
Airport Network         → MAA / TRZ / IXM / CJB / TCR / PNY
  ↓
Railway Network         → Central, Egmore, Tambaram, Katpadi, TPJ, MDU, CBE, SA
  ↓
Industrial Network      → Sri City, MWC, SIPCOT, Foxconn, OMR, Guindy, Ambattur, Oragadam, TIDEL
  ↓
Pilgrimage Network      → Tirupati, Rameswaram, Velankanni, Palani, Madurai, Kanchipuram…
  ↓
Tourism Network         → Mahabalipuram, Pondicherry, Yelagiri, Yercaud, Kodai, Courtallam, Kanyakumari
  ↓
Medical Travel          → CMC Vellore, Apollo, MIOT, SRMC, Sankara Nethralaya
  ↓
Corporate Travel        → employee / factory / industrial visit / exec transfers
  ↓
Route Network           → Most Popular / Longest / Pilgrimage / Weekend / Business / Airport
  ↓
Internal Knowledge Graph (visual hierarchy — CSS/SVG, no JS lib)
  ↓
Quick Facts · Coverage Stats · Comparison Tables · Checklists · Glossary · Timeline · Operational Workflow
  ↓
FAQ (visible → FAQPage schema)
  ↓
EEATBlock (reuses eeatFacts.ts)
  ↓
AICitationStack + TopicGraphBlock (reused)
```

Every district/locality/destination link points to an existing page — no orphan links, no new URLs.

---

## Schema Strategy (single linked @graph, zero duplication)

Injected via `vite-plugin-prerender.mjs` for this route only. All existing global entities (`Organization`, `LocalBusiness`, `WebSite`, `Brand`, `ServiceArea`) referenced by `@id` from `entityGraph.ts` — **never redeclared**.

New nodes owned by this page:

- `CollectionPage` with `@id = /service-network#collection`, `isPartOf` → website, `about` → LocalBusiness, `mainEntity` → primary ItemList.
- `BreadcrumbList` (Home → Service Network).
- `ItemList` × 6 (Districts, Localities, Airports, Industries, Pilgrimage, Tourism) — each item references existing page URLs.
- `SpeakableSpecification` scoped to `h1` + `.network-summary` (matches static prerender selectors — audit-safe).
- `FAQPage` **only** because FAQs are visibly rendered.
- No `AggregateRating` / `Review` on this page (stays on LocalBusiness only — respects the "single AggregateRating" rule fixed earlier).

Guard rails:
- Reuses `webPageId()`, `breadcrumbId()`, `faqId()` helpers → no duplicate `@id`s (Phase 1 gate passes).
- No `Product`, no per-page `Organization`, no per-page `LocalBusiness` redeclaration.

---

## Technical SEO

- Title ≤ 60 chars: `Chennai Cab Service Network | Districts, Airports & Routes`
- Meta description ≤ 160 chars.
- Self-canonical `https://cabschennai.in/service-network`.
- OG + Twitter cards mirroring title/desc.
- Semantic HTML: single `<h1>`, sectioned `<h2>`/`<h3>` hierarchy, `<nav aria-label="Coverage hierarchy">`, `<main>` wrapper.
- Lazy-loaded images with explicit width/height, WebP, alt text.
- Internal links only to existing indexed routes; external links avoided (or `rel="noopener"` on any authority citation).
- hreflang: reuses existing `hreflangLocales.ts` config + `x-default`.

---

## Audits & Validation

Existing audit suite walks `dist/**/index.html` — this new page is picked up automatically. Expected gate after build:

- `audit:all` → **15/15 PASS** (no new script needed).
- `audit-entity` → Organization + LocalBusiness present via @id refs.
- `audit-schema-validation` → no duplicate `@id`, valid graph.
- `audit-schema-rating-duplication` → passes (no rating on this page).
- `audit-intent-matrix` → new "network-hub" intent row added to `intentMap.ts` (additive).
- `audit-snippet-length` → title/desc within limits.
- `audit-sitemap-canonicals` → URL present + self-canonical matches.

New report file: `audits/phase2-5-service-network-report.md` — build status, audit summary, single GSC URL for manual indexing.

---

## Files Touched (additive only)

**New:**
- `src/pages/ServiceNetwork.tsx`
- `src/components/network/CoverageHierarchy.tsx` (visual graph, CSS-only)
- `src/components/network/NetworkSectionGrid.tsx` (reusable list renderer)
- `src/data/serviceNetworkContent.ts` (factual copy: hero, glossary, timeline, FAQs, workflow — no duplication of existing datasets, just references)
- `audits/phase2-5-service-network-report.md`

**Edited (minimal, additive):**
- `src/App.tsx` — add lazy route.
- `scripts/vite-plugin-prerender.mjs` — add `/service-network` entry with meta + linked @graph.
- `scripts/generate-sitemaps.mjs` — add URL to priority sitemap; bump `lastmod`.
- `src/data/intentMap.ts` — add `network-hub` intent (additive row).
- `src/components/Footer.tsx` — add one link "Service Network" under existing "Explore" column (single link, no restructure).

**Not touched:** booking, pricing, admin, auth, edge functions, existing routes, existing schemas, existing audit scripts, all Phase 1/B1–B4 datasets.

---

## Success Criteria

1. `bun run build` succeeds, prerendered HTML contains full linked @graph.
2. `bun run audit:all` → 15/15 PASS on first run.
3. Sitemap refreshed, `/service-network` present with `lastmod` today.
4. Zero regression on existing routes (entity audit unchanged for prior URLs).
5. Single GSC URL delivered for manual indexing.
6. Page functions as parent hub: every existing district, locality, and destination reachable within 1 click.

---

## Out of Scope (explicit)

- No multilingual content (hreflang scaffolding only).
- No new GBP categories or edits.
- No pricing/booking/admin changes.
- No Batch B5 district expansion (deferred).
- No new audit scripts (existing suite is sufficient).

On approval I'll execute in one pass: create files → build → run `audit:all` → refresh sitemap → write report → hand back the GSC URL.
