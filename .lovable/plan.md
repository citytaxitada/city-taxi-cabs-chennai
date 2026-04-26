
# CityCabs Site Audit — Remediation Plan (Excluding Thin-Content)

Scope: Address every audit finding from `CityCabs_Site_Audit_2026-04-26.pdf` and the SEO Issues / Content Uniqueness screenshots **except** the "Extremely thin content" / "Low word count" warnings (handled separately by content expansion). Zero changes to existing layout, brand, NAP, pricing, or business logic.

## Issue Inventory (from audit, excluding thin content)

| # | Severity | Category | Affected | Root Cause |
|---|---|---|---|---|
| 1 | ERROR | Internal Links | `internalLinksMap` → `/luxury-car-rent..` | Stale audit cache referencing pre-rename slug. Real link `/luxury-car-rental-chennai` resolves correctly. |
| 2 | WARNING ×2 | Meta Tags | `/locations/omr`, `/locations/ecr` (SEO Issues panel) | Stale URL records in admin `seo_issues` data — actual app routes are `/chennai/omr`, `/chennai/ecr` (titles are 50 & 49 chars, well under 60). |
| 3 | WARNING ×2 | Meta Tags | `/chennai/anna-nagar` (62), `/chennai/velachery` (61) | LocalityPage title template `Cab in {short} \| Airport & Outstation \| City Cabs` — long names overflow 60. |
| 4 | WARNING | Keyword Stuffing | `/nightTaxi` ("night" ×5) | Hero/intro repeats "night" too densely in the first 50 words. |
| 5 | WARNING ×8 | Schema (Insufficient ≥5) | `/about`, `/tariff`, `/one-way-cab-chennai`, `/round-trip-taxi-chennai`, `/outstation-taxi-chennai`, `/locations`, `/tamil-nadu`, `/faq`, `/cancellation-policy`, `/refund-policy` | Pages emit only 3–4 schema types. Missing one or more of: `BreadcrumbList`, `LocalBusiness`, `Service`, `FAQPage`, `WebPage`. |
| 6 | WARNING ×4 | Schema | `/luxuryCarRental`, `/tempoTraveller`, `/corporateCab`, `/nightTaxi`, `/weddingCarHire` | Only 1 schema type emitted; **`BreadcrumbList` missing**. |
| 7 | INFO ×13 | Title-H1 Alignment | Multiple pages | H1 phrasing diverges from `<title>` primary keyword. |
| 8 | RECOMMENDATION | Repo Hygiene | `placeholder.svg`, duplicate logos, `dd6a039fe78d4a1e9ac833c53719014a.txt`, `google2fb31ccb3f04a51f.html` | Unused / one-time verification artifacts in `public/`. |
| 9 | Content Uniqueness | FAQ duplicates | 31 duplicate FAQ answer patterns + 1 duplicate question (`Thiruvarur` ×2) across 352 TN locations | Generic templated answers reused verbatim across many cities. |

## Fix Plan (ordered, isolated changes)

### Fix 1 — Broken internal-link audit reference
- File: `src/components/admin/URLAuditDashboard.tsx` / `URLIssuesTable.tsx` (and the audit-data store).
- Action: Confirm `internalLinksMap.luxury` → `/luxury-car-rental-chennai`. Add a one-shot "stale-issue cleanup" call inside `URLAuditDashboard` that purges `seo_issues` rows whose `page_url` no longer exists in the live route table on next scan (idempotent, guarded by admin role).
- Risk: None — purges only orphan rows.

### Fix 2 — Stale `/locations/omr` & `/locations/ecr` issues
- Same cleanup pass as Fix 1 removes them automatically (routes don't exist).
- No public-page changes.

### Fix 3 — LocalityPage title overflow
- File: `src/pages/LocalityPage.tsx` (line 138).
- Change template to: `Cab in {shortName} Chennai | City Cabs` (≤55 chars even for "Anna Nagar", "Velachery", "Sholinganallur"). Keep H1 unchanged so on-page UX stays the same.
- Verify all 30 localities ≤60 chars via a tiny dev-only assertion test in the LocationsManager validator.

### Fix 4 — `/nightTaxi` keyword stuffing
- File: `src/pages/NightTaxiChennai.tsx`.
- Reword the first paragraph + meta description to use synonyms (after-hours, late-night, midnight, 24×7 nocturnal) so "night" appears ≤3 times in any 50-word window. No content removal — just lexical variety.

### Fix 5 — Insufficient schema on 8 pages
- Standardize all listed pages to emit a 5-block `@graph`:
  1. `WebPage` (self)
  2. `BreadcrumbList`
  3. `LocalBusiness` (City Cabs Chennai NAP — sourced from `siteConfig`)
  4. `Service` (specific service: Tariff/Outstation/One-Way/Round-Trip/Locations/TN-Locations/FAQ/Policy)
  5. Page-type specific:
     - `/about` → `Organization` + `AggregateRating`
     - `/tariff` → `OfferCatalog` with priceSpecification
     - `/one-way-cab-chennai`, `/round-trip-taxi-chennai`, `/outstation-taxi-chennai` → `TaxiService` + `Offer`
     - `/locations`, `/tamil-nadu` → `ItemList` of areas served
     - `/faq` → `FAQPage` with Q/A items (reuses existing FAQ data)
     - `/cancellation-policy`, `/refund-policy` → `WebPage` with `mainEntity` `DigitalDocument`
- Implementation: extract a shared helper `src/lib/schema/pageGraph.ts` exporting `buildPageGraph({type, path, name, description, extra})`. Refactor each page to call it; eliminates copy-paste drift.
- Risk: Low — pure additive `<script type="application/ld+json">` markup; no UI/render impact.

### Fix 6 — Missing BreadcrumbList on 5 service pages
- Files: `LuxuryCarRental.tsx`, `TempoTravellerChennai.tsx`, `CorporateCabChennai.tsx`, `NightTaxiChennai.tsx`, `WeddingCarHireChennai.tsx`.
- Add the same `pageGraph` helper call (3 schema types min: `WebPage`, `BreadcrumbList`, `Service`). Brings them from 1 → 5 schema types.

### Fix 7 — Title↔H1 alignment (13 INFO)
- For each flagged page, adjust the H1 to start with the same primary keyword as `<title>` (e.g., "Cabs in Chennai" → H1 `Cabs in Chennai – Outstation, Airport & Local`). No layout change — only text in the existing H1 element.

### Fix 8 — Repo hygiene
- Delete (after confirming Search Console verification is via the meta tag, not the file):
  - `public/placeholder.svg` — unused
  - `public/dd6a039fe78d4a1e9ac833c53719014a.txt` — IndexNow key file no longer referenced (already served via `/IndexNowKey` route)
  - Duplicate logo files (`city-cabs-logo.webp`, `city-cabs-logo-512.png` if redundant with `city-cabs-logo-new.webp`)
- Keep `public/google2fb31ccb3f04a51f.html` (still listed as the active GSC verification token in memory).

### Fix 9 — Duplicate FAQ answers (31 patterns) + 1 duplicate question
- Use existing `BulkContentGenerator` (v2.0) to:
  1. Identify duplicate-answer cluster IDs from `ContentUniquenessScanner` results.
  2. Regenerate **only the duplicate** answers via Lovable AI Gateway, passing each location's `DISTRICT_CONTENT_CONTEXT` (district, landmarks, nearest highway, dialect-flavoured tone) so each answer becomes entity-specific.
  3. For the single duplicate question (`Thiruvarur` ×2), delete one row (true duplicate — same location appears twice) via admin "Delete" action already wired in the Duplicate FAQ Questions panel.
- Add a guard in `generate-location-content` edge function: refuse to write an FAQ answer if its normalized hash already exists for ≥3 other locations (forces re-roll with different prompt seed).

## Verification

After implementation, run the in-app `SystemReportGenerator` audit:
- Critical issues drop from 31 → ~28 (only thin-content remains, intentionally deferred).
- Errors: 1 → 0.
- Warnings: 55 → ~10 (only thin-content low-word-count remain).
- Schema "Insufficient" findings: 20 → 0.
- Internal Links: ERROR → PASS.
- Content Uniqueness: 87 duplicate answers → <10; 1 duplicate question → 0.

## Files Touched (summary)

```text
src/pages/LocalityPage.tsx                     (title template)
src/pages/NightTaxiChennai.tsx                 (de-stuff + schema)
src/pages/About.tsx                            (schema)
src/pages/Tariff.tsx                           (schema)
src/pages/OneWayCabChennai.tsx                 (schema)
src/pages/RoundTripTaxiChennai.tsx             (schema)
src/pages/OutstationTaxiChennai.tsx            (schema)
src/pages/Locations.tsx                        (schema)
src/pages/TNLocationsIndex.tsx                 (schema)
src/pages/FAQPage.tsx                          (schema)
src/pages/CancellationPolicy.tsx               (schema)
src/pages/RefundPolicy.tsx                     (schema)
src/pages/LuxuryCarRental.tsx                  (BreadcrumbList + schema)
src/pages/TempoTravellerChennai.tsx            (BreadcrumbList + schema)
src/pages/CorporateCabChennai.tsx              (BreadcrumbList + schema)
src/pages/WeddingCarHireChennai.tsx            (BreadcrumbList + schema)
src/lib/schema/pageGraph.ts                    (NEW — shared builder)
src/components/admin/URLAuditDashboard.tsx     (orphan-issue cleanup)
supabase/functions/generate-location-content/  (duplicate-answer guard)
public/                                        (delete unused assets)
```

## Out of Scope (per user instruction)
- All "Extremely thin content" / "Low word count" warnings — handled in a separate content-expansion pass.
- Core Web Vitals (already passing).
- NAP, robots.txt, sitemap, canonical, hreflang (already passing).

## No Impact On
- Public layout, colors, fonts, brand identity (memory rules respected).
- Booking flow, pricing engine, auth, RLS policies.
- Existing hreflang config (`src/config/hreflangLocales.ts`) — schema additions sit alongside it.
- Current page widths (1400px standard) and floating-button sizes (48×48).
