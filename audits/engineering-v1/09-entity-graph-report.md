# 09 · Entity Graph Report

## Central Registry
`src/lib/entityGraph.ts` defines stable `@id` URIs:
- `#organization` — City Cabs Chennai (parent brand)
- `#localbusiness` — TaxiService location
- `#taxiservice` — service definition
- `#website` — WebSite + SearchAction
- `#service-network` — Phase 2.5 authority hub

## Coverage Matrix

| Entity | Emitted | Linked | Gap |
|---|---|---|---|
| Organization | ✓ index.html | ✓ via `@id` | none |
| Brand | via Organization.brand | ✓ | none |
| LocalBusiness / TaxiService | ✓ index.html | ✓ | none |
| Service / OfferCatalog | Partial (in service pages) | Partial | Verify OfferCatalog appears on service hub pages |
| Place / City / AdministrativeArea | ✓ district + locality | ✓ | none |
| PostalAddress / GeoCoordinates | ✓ Contact + LocalBusiness | ✓ | none |
| Review + AggregateRating | ✓ sitewide only | ✓ | correct — no per-page duplication |
| BreadcrumbList | Partial | — | verify route templates |
| ImageObject | Partial | — | logo present; per-page hero optional |
| SearchAction | ✓ WebSite | ✓ | none |
| Speakable | ServiceNetwork only | — | extend to top revenue pages |
| CollectionPage | ✓ ServiceNetwork | ✓ | none |

## Findings

### EG1 · Disconnected graph risk (Low)
Every per-page schema should reference `{ "@id": "https://cabschennai.in/#localbusiness" }` rather than inline a fresh Organization. Sample confirms pattern; extend audit script `audit-entity.mjs` to flag inline duplicates.

### EG2 · OfferCatalog coverage (Medium)
Not confirmed on Tariff/Service pages. If Google is to surface pricing chips, add a single `Service` node with `hasOfferCatalog` on `/tariff` and service hubs.

### EG3 · Author / Person entity (Low)
Blog posts should link to a `Person` for E-E-A-T; verify `BlogArticle.tsx` includes author schema.

## Severity Roll-up
Critical 0 · High 0 · Medium 1 (EG2) · Low 2 (EG1, EG3)
