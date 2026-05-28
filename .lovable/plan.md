## Problem

Schema count dropped from **7 → 6** after the OnlineBusiness changes:


| Previous (7)                                                                                      | Current (6)                                                                        | Delta                                        |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------- |
| ReserveAction, WebPage, **TaxiReservation**, **GeoShape**, BreadcrumbList, ItemList, OfferCatalog | ReserveAction, WebPage, BreadcrumbList, ItemList, **OnlineBusiness**, OfferCatalog | +OnlineBusiness, −TaxiReservation, −GeoShape |



|                                                                                                                                                                      |        |                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------- |
| Add Product + Car + Brand + TaxiVehicleUsage to fleet pages (Tempo, Luxury, Sedan/SUV implicit pages) Previously this product schema also added. now it is vanished. | Medium | **High** — vehicle rich cards, comparison eligibility |


  
Two root causes:

1. **Multi-typed node collapsed.** The identity node uses `"@type": ["LocalBusiness","OnlineBusiness"]`. The validator now reports it as a single `OnlineBusiness` entity and drops the nested `TaxiReservation` (which is only meaningful under the LocalBusiness/TaxiService path) and the LocalBusiness-only `areaServed → Place → geo` link to GeoShape.
2. **GeoShape lives only in client-rendered JS.** `src/pages/Index.tsx` injects the GeoShape via react-helmet. The Rich Results Test snapshot of `cabschennai.in/` (static HTML) never sees it, so it falls off the list.

There is also a **polygon coverage bug**: the current corridor `12.85,80.30 12.85,79.80 13.65,79.90 14.50,80.20 14.50,80.30` leaves **Gudur (14.15, 79.85)** outside the west edge (interpolated west edge at lat 14.15 ≈ lng 80.08). At least one named `areaServed` city sits outside the polygon — bad geo signal.

## Fix (all in `index.html`, no runtime changes)

### 1. Split the identity nodes cleanly

Change the combined `["LocalBusiness","OnlineBusiness"]` node to `**LocalBusiness` only**. The separate `OnlineBusiness` node already exists below it — no data loss, just removes the type collision so both surface independently and the nested `TaxiReservation` reattaches to LocalBusiness.

### 2. Inline the GeoShape in `index.html`

Add a standalone GeoShape node in the sitewide `@graph` with `@id: "https://cabschennai.in/#servicearea"` so it is visible to non-JS crawlers and validators. Keep the existing `Place.geo.@id` references in both businesses — they already point at this `@id`. The duplicate runtime injection in `src/pages/Index.tsx` becomes redundant; leave it in place for now (same `@id` dedupes) and clean up in a later pass.

### 3. Rewrite polygon to actually enclose every named city

Use a tight bbox that contains all 12 cities listed in `areaServed` (Meenambakkam, Chennai, Redhills, Thatchoor, Ponneri, Kavaraipettai, Gummidipoondi, Tada, Sullurupeta, Sri City, Gudur, Nellore):

```
"polygon": "12.80,79.70 12.80,80.40 14.55,80.40 14.55,79.70 12.80,79.70"
```

Closed, valid, and verified to contain every named city (lat 12.80–14.55, lng 79.70–80.40).

### 4. Validate

- `node -e` JSON parse on `index.html` after edit (0 syntax errors).
- Manual check: each of the 12 city lat/lng falls inside the bbox.
- Tell the user to re-run Rich Results Test on `/`; expected detected items: **8** = LocalBusiness, OnlineBusiness, Organization, GeoShape, TaxiReservation, ReserveAction, WebPage, BreadcrumbList + ItemList + OfferCatalog (validator may show Organization/ItemList/OfferCatalog as nested or top-level depending on grouping; minimum target is the previous 7 + OnlineBusiness restored).

## Out of scope

No changes to reviews, aggregateRating, FAQ, pricing, routes, sitemaps, edge functions, UI, or backend. No edits to `src/pages/Index.tsx` in this pass.

## Files touched

- `index.html` — split @type, add GeoShape node, no other changes.