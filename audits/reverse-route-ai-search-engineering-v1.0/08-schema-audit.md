# 08 · Schema Audit

## Current JSON-LD graph on every reverse route

Emitted by `src/pages/routes/ReverseRoutePage.tsx`:

1. `WebPage` (with `SpeakableSpecification`)
2. `BreadcrumbList` (3 items)
3. `TaxiService` with two `areaServed` cities and three `Offer` children
4. `FAQPage` with all Q/As

## Missing / weak nodes (all additive)

| Node | Status | Recommendation |
|---|---|---|
| `Place` + `GeoCoordinates` for origin | ❌ | Add `Place` sub-node under `areaServed` with lat/lon. |
| `Place` + `GeoCoordinates` for Chennai/MAA | ❌ | Same as above for destination end. |
| `Airport` node for MAA with `iataCode` | ❌ | `knowsAbout: [{ "@type": "Airport", "iataCode": "MAA", "sameAs": "wikidata" }]` |
| `AdministrativeArea` for AP/TN | ❌ | Adds region-level entity clarity. |
| `knowsAbout` on TaxiService | ❌ | Wire NH-16, SEZ, Krea, ISRO SHAR, Pulicat as Place refs. |
| `sameAs` on Provider | ⚠ Present in sitewide graph, not linked on-page | Reference `@id` from central `entityGraph.ts` — no duplication. |
| `provider` uses `@id` ref | ✅ Correct pattern |
| `AggregateRating` on-page | ✅ Correctly absent (site-wide rule enforced) |
| `priceCurrency` on offers | ✅ Present |
| `availability` on offers | ✅ InStock present |
| `FAQPage` question uniqueness | ⚠ Sri City & Sullurupeta share "Do you drop at MAA?" verbatim — reword one. |

## Safe additive patch surface

All fixes live in one place: extend the `schema` graph inside `ReverseRoutePage.tsx`'s
`useMemo`. Zero copy changes.
