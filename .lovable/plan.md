# SEO Growth Patch v1 — GSC Data-Driven

No redesign. No URL breakage. No branding change. All work is metadata, content depth, internal-linking, schema, sitemap and 2 new tightly-scoped page clusters — driven by the attached GSC export.

## Data signals used (from your GSC export)

High-impression / weak pages we will directly fix:

| URL | Impr | Pos | Click | Action |
|---|---|---|---|---|
| `/` | 11,338 | 12.7 | 75 | Title/desc + Hero H1 CTR rewrite |
| `/tariff` | 8,998 | 6.9 | 130 | Top performer — protect + expand to fare cluster |
| `/sri-city` | 2,066 | 7.8 | 8 | Title + Sri City authority hub |
| `/airport-transfers` | 1,484 | 45.0 | 4 | Title + on-page rewrite (pos 45 = thin/cannibalized) |
| `/chennai-to-pondicherry-taxi` | 1,231 | 35.6 | 1 | Route title/intro rewrite |
| `/chennai/velachery` | 1,145 | 9.3 | 2 | Add "velachery to airport distance" block (305 impr query) |
| `/chennai-to-bangalore-taxi` | 855 | 38 | 1 | Title + above-fold fare table |
| `/chennai/porur` | 713 | 8.5 | 3 | Add "porur to airport distance" (209 impr) |
| `/sullurupeta` | 353 | 7.6 | 0 | Title CTR fix only |
| `/tamil-nadu/madurai`, `/vellore` | 361+456 | 44-55 | 0 | Lift via TN hub internal links |
| `/one-way-cab-chennai` | 260 | 52 | 0 | On-page + internal links from homepage |

High-impression zero-click queries we target: `outstation cabs chennai`, `one way drop taxi`, `velachery/porur to airport distance`, `chennai to sri city distance`, `sri city cab service`, `cab fare`.

## Scope (8 patches)

### 1. CTR rewrite — titles & meta descriptions (site-wide pattern)

Apply the proven formula across all routes/locality/service templates without changing components:

```
{Origin} to {Dest} Taxi ₹{fare}/km | 24/7 One-Way Cab • WhatsApp Book
```

Touch points (data files / SEOHead consumers only):
- `src/data/routeContent.ts`, `src/data/reverseRouteContent.ts` — title/desc generator
- `src/pages/TNLocationPage.tsx`, `src/pages/LocalityPage.tsx` — title formula
- `src/pages/Index.tsx`, `Tariff.tsx`, `AirportTransfers.tsx`, `OneWayCabChennai.tsx`, `OutstationTaxiChennai.tsx`, `ChennaiToPondicherryTaxi.tsx`, `ChennaiToBangaloreTaxi.tsx`, `ChennaiToTirupatiCab.tsx`, `SriCity.tsx`, `Sullurupeta.tsx`
- `scripts/vite-plugin-prerender.mjs` `STATIC_PAGE_META` mirrors

All titles ≤60ch, descriptions ≤160ch, ending with a clear CTA verb (Book, Call, WhatsApp).

### 2. Fare cluster (new pages, /tariff is your #1 winner — expand the cluster)

New indexable routes, each ~1,400 words, with Fare Table, Vehicle Types, Distance, ETA, FAQPage schema, BreadcrumbList, ReserveAction:

- `/chennai-airport-taxi-fare`
- `/sri-city-taxi-fare`
- `/tada-taxi-fare`
- `/sullurpeta-taxi-fare`
- `/tirupati-taxi-fare`
- `/pondicherry-taxi-fare`
- `/nellore-taxi-fare`

All link back to `/tariff` (parent hub) and to corresponding route page. Added to `sitemap-priority.xml`.

### 3. Sri City authority hub (biggest under-monetised opportunity)

`/sri-city` has 2,066 impressions at pos 7.8 but only 8 clicks. Build a topical cluster all interlinked to `/sri-city`:

- `/sri-city-corporate-cab` (already exists — audit + expand)
- `/chennai-airport-to-sri-city`
- `/sri-city-airport-transfer`
- `/sri-city-employee-transport`
- `/sri-city-vendor-transport`
- `/sri-city-factory-visit-taxi`
- `/sri-city-executive-cab`

Each: distance, drive time, 7-tenant company mentions, fare table, FAQ schema, internal links to `/sri-city`, `/tada`, `/sullurupeta`, `/chennai-to-sricity-taxi`, `/sri-city-taxi-fare`.

### 4. Locality distance micro-blocks (zero-click query rescue)

Query data shows huge demand for "{locality} to airport distance" with our pages already at pos 7-10. Inject a small server-rendered block into `LocalityPage.tsx`:

- "Distance from {Locality} to Chennai Airport (MAA)"
- KM, drive time, peak time, fare estimate (sedan/SUV)
- 3-line answer optimized for AI Overviews / Speakable
- Adds `WebPage.speakable` + `Question` entries to existing FAQ schema

Targets velachery / porur / pallikaranai / besant-nagar / adyar / anna-nagar / mogappair / medavakkam / chromepet / thiruvanmiyur / perungudi / ecr (all in GSC top pages).

### 5. Internal linking + breadcrumb depth

Extend `src/data/internalLinksMap.ts` and `src/components/Footer.tsx` to guarantee every page links to: Airport Transfers, Outstation, Corporate Cab, /tariff, /sri-city hub, related routes, homepage.

- New `RelatedFareLinks` component dropped into route, locality and service templates
- Route pages → fare-cluster page + reverse route + nearby districts
- Locality pages → airport + nearest route + Tamil Nadu hub
- TN hub pages → district pages (fixes /madurai pos 55, /vellore pos 43)

No new layout — uses existing card pattern.

### 6. Indexation cleanup (waste-budget audit)

- Run `scripts/audit-sitemap-canonicals.mjs` + new `scripts/audit-indexation-priority.mjs` to classify every URL in `allRoutes.ts` and DB as **A Must / B Nice / C Low**.
- C-tier (thin TN talukas without unique content, duplicate alias variants) → flagged `noindex` via the existing `tnIndexableDistricts.ts` pattern. None of the 13 user-requested URLs are touched.
- A-tier added to `sitemap-priority.xml`; B-tier stays in `sitemap-long-tail.xml`; C-tier removed from sitemaps.
- New admin card: `IndexationDashboardCard.tsx` showing Indexed/Discovered/Crawled/Last Crawl/Priority pulled from GSC URL Inspection (existing GSC connector) + Supabase cache table `indexation_status`.

### 7. Schema hardening (no schema-error regressions)

Per template, ensure exactly one of each where applicable:
- LocalBusiness (sitewide, in index.html — unchanged)
- TaxiService + AggregateOffer (service & route pages — extend existing)
- FAQPage (only where ≥3 Q&A present)
- BreadcrumbList (all non-home)
- SpeakableSpecification (h1 + `.speakable-intro`)
- ReserveAction / TaxiReservation (already in SEOHead — extend dropoff for fare pages)
- AggregateRating (sitewide, already 4.8)

Validated by `scripts/validate-prerender.mjs` (extend with schema lint).

### 8. CTR opportunity report (deliverable, no UI redesign)

New admin route `/admin/seo-opportunities` (uses existing AdminSidebar):
- Pulls last 90 days from GSC connector
- Lists URLs at pos 8-20 with current title/desc and AI-suggested rewrite
- Lists URLs with 100+ impressions & 0 clicks
- Export CSV
- "Apply suggestion" writes to `route_seo_overrides` table; SEOHead reads override → no redeploy needed

## Technical notes

- All new pages use existing `RoutePageTemplate` / `RoutePageTemplate`-like structure — no new design system.
- New tables (Supabase, with GRANTs + RLS):
  - `route_seo_overrides(path pk, title, description, updated_at)` — admin-only write, public read
  - `indexation_status(path pk, state, last_crawl, priority, source, updated_at)` — admin-only
- Sitemap generator `scripts/generate-sitemaps.mjs` extended to include the 7 fare pages + 7 Sri City pages + distance anchors.
- Prerender plugin `STATIC_PAGE_META` extended for the 14 new URLs so first Googlebot fetch has correct title/desc/robots.
- No edits to `src/integrations/supabase/client.ts`, `.env`, or `supabase/config.toml`.

## Out of scope (explicit)

- No redesign, no Tailwind/theme changes, no header/footer restructure
- No URL changes or redirects on existing pages
- No removal of any currently-indexed URL
- No new third-party scripts (PageSpeed budget preserved)

## Roadmap mapping

| Window | Patch landing | Expected clicks/day |
|---|---|---|
| Wk 1 | Patches 1, 5, 7 | 15-25 |
| Wk 2-3 | Patches 2, 4 | 25-50 |
| Wk 4-6 | Patch 3 (Sri City hub) | 50-75 |
| Wk 7-12 | Patch 6, 8 + iteration on GSC report | 100 |

## Deliverables produced on completion

1. Implementation report (`audits/2026-06-seo-patch-v1.md`)
2. Page creation report (14 new pages, schema validated)
3. Indexing report (A/B/C classification CSV)
4. CTR improvement report (before/after title-desc diff)
5. Internal linking report (link graph CSV)
6. Sitemap optimization report (priority vs long-tail diff)
7. Content enhancement report (locality distance blocks)
8. 90-day GSC growth plan checklist

Approve to switch to build mode and execute Patch 1 + 5 + 7 first (highest ROI, no new pages, ships in one batch).
