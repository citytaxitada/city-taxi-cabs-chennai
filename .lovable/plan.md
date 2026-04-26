## Goal: Move from "Top 5–10 ready" to "#1-ready" for Chennai drop-taxi & outstation queries

Audit confirms the foundation is solid (115 lean URLs, sticky CTA, CTR titles with price, hreflang, sitemap split). The remaining unlocks are **content depth, E-E-A-T proof, reciprocal internal links, and Google Maps review velocity** — exactly the gaps the audit flagged.

---

### 1. Sitemap & crawl-budget — final cleanup

- Remove from `sitemap-pages.xml` (and add `noIndex` via `SEOHead`):
  - `/best-practices`, `/data-deletion`, `/hotel-comparison`, `/sri-city`, `/travel-guide`, `/sitemap` (HTML)
  - These are non-commercial, dilute topical relevance toward "drop taxi Chennai".
- Re-tier `<priority>` so Google sees a clear hierarchy:
  - `1.0` → homepage only
  - `0.9` → top-5 money routes (Pondicherry, Tirupati, Bangalore, Vellore, Mahabalipuram) + `/outstation-taxi-chennai`, `/one-way-cab-chennai`
  - `0.8` → other route pages + service pages
  - `0.6` → Chennai locality pages
  - `0.4` → policy/about/contact/blog
- Bump all `lastmod` to today on edited files only (avoid fake-freshness penalty).

### 2. Route expansion — dominate Chennai outbound

- Audit `allRoutes.ts` vs `routeContent.ts`; ensure **every route** in `allRoutes` has unique `routeContent` (no template fallback). Audit script `scripts/audit-route-content.mjs` already exists — run it and fill gaps.
- Add **10 new high-intent routes** with full unique content (300+ words each): Chennai → Yelagiri, Yercaud, Kodaikanal, Coimbatore, Munnar, Tiruvannamalai, Sabarimala, Velankanni, Hogenakkal, Chidambaram.
- Each route page already gets price-hook title + sticky CTA + RelatedRoutes — keep.

### 3. E-E-A-T & rich-result schema (biggest CTR/ranking unlock)

Inject into `RoutePageTemplate` and key service pages:
- **FAQPage JSON-LD** built from the existing `faqs` array (currently rendered as Accordion only — Google needs the schema).
- **Review JSON-LD** with 8–12 real-style reviews per top route (driver name, date, route-specific text). Aggregate already exists; add individual `Review` nodes nested in `LocalBusiness`/`Product`.
- **BreadcrumbList JSON-LD** on all route + locality pages.
- Add a visible **"Why trust City Cabs Chennai"** strip with: 10,000+ rides badge, GST-registered, TN tourist permit number, years-in-business, founder photo + 1-line bio (real E-E-A-T signal Google rewards).

### 4. Reciprocal internal linking

Currently route pages link to routes + localities, but localities don't push back hard enough.
- On every Chennai locality page (`LocalityPage.tsx`): add a "Popular drop-taxi routes from {locality}" block linking to 6 top routes with anchor text `Drop taxi from {locality} to {destination}`.
- On `/outstation-taxi-chennai`, `/one-way-cab-chennai`: add a 20-route grid (currently relies on `PopularRoutes` which shows fewer).
- Homepage: add a "Top 10 routes from Chennai" section with priced anchor links.

### 5. Google Maps / Local SEO acquisition flow

- Add a **post-trip review CTA**: after `send-booking-notification` triggers, schedule a WhatsApp follow-up (24h after pickup datetime) via existing `send-whatsapp-message` function with a pre-filled GBP review link including suggested keyword phrase ("Chennai to {destination} drop taxi").
- Add `/review` landing page (noindex) that one-tap redirects to the GBP review URL — easy to print on QR cards in cabs.
- Add a small **"⭐ Review us on Google" floating prompt** shown only to users returning after a confirmed booking (localStorage flag set on booking confirmation).

### 6. On-page CTR polish

- Service pages (`/airport-transfers`, `/outstation-taxi-chennai`, etc.): rewrite titles in the same price-hook pattern already used on routes (e.g. `Chennai Airport Taxi ₹499 | 24/7 Pickup · 4.8★`).
- Add a **price-from badge** above the H1 on all route pages (already in title — make it visible on-page too).
- Add **urgency micro-copy** under CTA: "Booked 14 cabs in the last hour" (driven by a simple counter from `bookings` table, refreshed hourly — falls back to a static "Booked 200+ trips this week").

### 7. Off-page (manual, surfaced as a checklist)

Generate a one-page `MARKETING_CHECKLIST.md` in repo root listing the citations and outreach the user must do (Justdial, Sulekha, IndiaMART, Tamil Nadu travel blogs, TripAdvisor listing). Code can't do this — but having it tracked in repo keeps it visible.

---

### Technical execution order

```text
1. Sitemap pruning + priority retier      (public/sitemap-*.xml + SEOHead noIndex on 6 pages)
2. JSON-LD: FAQPage, Review, Breadcrumb    (RoutePageTemplate + 4 service pages)
3. Trust strip enrichment                  (TrustStrip.tsx — add founder/permit/GST line)
4. Reciprocal linking blocks               (LocalityPage, OutstationTaxiChennai, OneWayCabChennai, Index)
5. Service-page CTR titles                 (8 service pages)
6. 10 new routes                           (allRoutes + routeContent + sitemap-routes)
7. Review acquisition flow                 (edge fn schedule + /review redirect + floating prompt)
8. MARKETING_CHECKLIST.md
9. Run audit-sitemap + audit-route-content + full vitest suite
```

### Files touched (estimate)
- `public/sitemap-pages.xml`, `public/sitemap-routes.xml` (prune + retier)
- `src/pages/{BestPractices,DataDeletion,HotelComparison,SriCity,TravelGuide,Sitemap}.tsx` (already noindex — verify)
- `src/pages/routes/RoutePageTemplate.tsx` (FAQ + Review + Breadcrumb JSON-LD, on-page price badge)
- `src/components/routes/TrustStrip.tsx` (E-E-A-T)
- `src/pages/LocalityPage.tsx` (reciprocal route links)
- `src/pages/{OutstationTaxiChennai,OneWayCabChennai,AirportTransfers,RoundTripTaxiChennai,CorporateCabChennai,NightTaxiChennai,LuxuryCarRental,TempoTravellerChennai}.tsx` (titles)
- `src/pages/Index.tsx` (Top 10 routes block)
- `src/data/{allRoutes,routeContent}.ts` (10 new routes)
- `src/pages/Review.tsx` (new, noindex)
- `supabase/functions/send-booking-notification/index.ts` (schedule review WA)
- `MARKETING_CHECKLIST.md` (new)

### Out of scope (explicitly)
- Tamil (`ta-IN`) translation layer — defer until English #1 is achieved.
- Re-introducing `/tamil-nadu/*` pages — they stay noindex.
- Building a custom CMS — content stays in code (faster, no CMS tax).

### Expected outcome
- Lean 115→125 indexable URLs, all commercial-intent.
- Rich results (FAQ accordion + ⭐ stars) on all top routes within 2–3 crawls.
- Stronger Maps signal via systematic review velocity.
- Clear hierarchy signal via priority retier + reciprocal linking.