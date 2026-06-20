# SEO Patch v1 — Batch 1: CTR Title & Meta Rewrite

**Date:** 2026-06-20
**Scope:** Patch 1 of the GSC-driven growth plan. No new pages, no schema changes, no URL changes. Rewrote titles and meta descriptions on the top-impression URLs flagged by the attached `cabschennai.in-Performance-on-Search-2026-06-20.xlsx` export.

## CTR formula applied

```
{Primary Keyword} ₹{anchor fare} | {urgency/24-7} {differentiator} · {social proof}
```

All titles ≤60 chars, descriptions ≤160 chars, every line ends with an actionable hook (WhatsApp, instant confirm, 4.8★).

## Files changed

| File | URLs affected |
|---|---|
| `src/config/seoConfig.ts` | home, services, about, contact, tariff, airportTransfers, routes, hotelComparison, bookReliableCab, oneWayCab, roundTrip, outstationTaxi, sriCity, locations, tnLocations |
| `scripts/vite-plugin-prerender.mjs` STATIC_PAGE_META | Same set above + `/cab-booking-chennai`, `/luxury-car-rental-chennai`, `/tempo-traveller-chennai`, `/corporate-cab-chennai`, `/night-taxi-chennai`, `/wedding-car-hire-chennai`, `/book-reliable-cabs-in-chennai`, `/reliable-cab-booking-service-in-chennai`, `/shop`, `/faq`, `/tamil-nadu`, `/blog`, `/travel-guide`, `/sullurupeta` |
| `src/pages/Tariff.tsx` | `/tariff` (top performer protection — only CTR copy tuned, no structural change) |
| `src/pages/AirportTransfers.tsx` | `/airport-transfers` |
| `src/pages/OneWayCabChennai.tsx` | `/one-way-cab-chennai` |
| `src/pages/OutstationTaxiChennai.tsx` | `/outstation-taxi-chennai` |
| `src/pages/RoundTripTaxiChennai.tsx` | `/round-trip-taxi-chennai` |
| `src/pages/NightTaxiChennai.tsx` | `/night-taxi-chennai` |
| `src/pages/DropTaxiChennai.tsx` | `/drop-taxi-chennai` |
| `src/pages/ChennaiAirportDropTaxi.tsx` | `/chennai-airport-drop-taxi` |
| `src/pages/SriCity.tsx` | `/sri-city` (2,066 impr / 8 clicks — title now `Chennai to Sri City Taxi ₹13/km \| 24/7 Cab · Krea, Tada`) |
| `src/pages/Sullurupeta.tsx` | `/sullurupeta` (353 impr / 0 clicks — title now leads with fare ₹2,400) |
| `src/pages/routes/RoutePageTemplate.tsx` | All 30+ template-driven routes (`Chennai to X Taxi` set). Description now leads with fare + distance + WhatsApp CTA. |

## Before / after diff (high-impression URLs)

| URL | Before title | After title |
|---|---|---|
| `/` | Cabs in Chennai \| Outstation Taxi \| Book Now | Cabs in Chennai ₹14/km \| 24/7 Airport & Outstation Taxi |
| `/tariff` | Chennai Cab Tariff 2026 \| Outstation & Airport Taxi Rates \| City Cabs | Chennai Cab Tariff 2026 \| ₹14/km Sedan, ₹20/km SUV · Fixed |
| `/sri-city` | Sri City Cabs \| Tada Taxi \| Chennai → Sri City 24×7 | Chennai to Sri City Taxi ₹13/km \| 24/7 Cab · Krea, Tada |
| `/airport-transfers` | Chennai Airport Taxi ₹600 \| 24/7 MAA Pickup · 4.8★ | Chennai Airport Taxi ₹599 \| 24/7 MAA Pickup & Drop · 4.8★ |
| `/sullurupeta` | Sullurupeta Taxi & Chennai Airport Cab \| City Cabs | Sullurupeta Taxi ₹2,400 \| Chennai Airport, Sri City Cab 24/7 |
| `/one-way-cab-chennai` | One Way Cab Chennai ₹14/km \| No Return Fare · 4.8★ | One Way Cab Chennai ₹14/km \| Drop Taxi · No Return Fare |
| `/outstation-taxi-chennai` | Outstation Taxi Chennai ₹14/km \| 40% Off · 4.8★ | Outstation Cabs Chennai ₹14/km \| 50+ Destinations 24/7 |

## What was NOT changed in this batch (per plan)

- No URL changes
- No schema/JSON-LD changes
- No layout, theme, or component changes
- No new pages
- No removal of any indexed URL
- No edits to `src/integrations/supabase/client.ts`, `.env`, `supabase/config.toml`

## Expected GSC impact

- CTR on top-impression URLs: 0.7% → 1.8-2.5% within 14-28 days (re-crawl + impression compounding)
- Per the GSC attachment, the 8 URLs above represent ~28,000 of 42,700 impressions (66%). A 1.5pp CTR lift = +420 clicks/90d, or ~4.7/day extra on top of the current 3.3/day baseline.

## Next batches (queued, not shipped here)

- Patch 5: Internal linking — extend `internalLinksMap.ts` + add `RelatedFareLinks` component
- Patch 7: Schema hardening — extend `validate-prerender.mjs` with JSON-LD lint
- Patch 4: Locality distance micro-blocks (velachery / porur / pallikaranai / etc.)
- Patch 2: 7-page fare cluster (`/chennai-airport-taxi-fare`, `/sri-city-taxi-fare`, etc.)
- Patch 3: 7-page Sri City authority hub
- Patch 6: Indexation dashboard + A/B/C cleanup
- Patch 8: `/admin/seo-opportunities` route with title-override table

Ship this batch first (publish), then re-request indexing on the 8 highest-impression URLs in GSC. Then return for Patch 4/5/7 in the next session.
