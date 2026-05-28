## Issue analysis

The current schema has a real mismatch worth fixing — and it's hurting, not helping:

**Current state**
- `LocalBusiness.areaServed` (index.html) + `OnlineBusiness.areaServed`: **13 entries** (Chennai, Meenambakkam, Redhills, Ponneri, Thatchoor, Kavaraipettai, Gummidipoondi, Tada, Sullurupeta, Sri City, Gudur, Nellore + Tamil Nadu/South India/India).
- `GeoShape #servicearea` (src/pages/Index.tsx line 204-209): **6 random points** — Chennai, Vellore, Mysore, Hyderabad, Tirupati, Coimbatore.

**Problems**

1. **Polygon is invalid.** Schema.org/Google require a closed polygon (first coord = last coord). Ours isn't closed → silently ignored by Google as a geo signal.
2. **Polygon is orphaned.** `#servicearea` isn't referenced by any `LocalBusiness.areaServed` / `serviceArea` property, so Google can't connect it to the business. It's dead JSON.
3. **Polygon doesn't match the business reality.** It draws a huge South-India quadrilateral (Hyderabad–Mysore–Coimbatore) but the actual `areaServed` cities are the **Chennai → Nellore corridor** (Redhills, Ponneri, Gummidipoondi, Tada, Sri City, Sullurupeta, Gudur, Nellore). Mixed signals confuse local-pack ranking.
4. **No SEO benefit from the mismatch.** Google uses `areaServed` for "near me" / local intent. A contradictory polygon either gets ignored or dilutes the named-city signal. There's no upside.

**Is having both OK?** Yes — `areaServed` (named places) + a matching `GeoShape` (boundary) is a recommended pattern. But they must agree, the polygon must close, and the GeoShape must be linked from `serviceArea`.

## Plan

### 1. Rewrite the GeoShape polygon (src/pages/Index.tsx)
Replace the 6 random South-India points with a closed polygon that tightly bounds the actual Chennai → Nellore corridor service area:

```
"polygon": "12.85,80.30 12.85,79.80 13.65,79.90 14.50,80.20 14.50,80.30 12.85,80.30"
```
- Southwest corner: south of Chennai (12.85, 80.30)
- Inland edge covering Redhills/Ponneri/Gummidipoondi (~79.80–79.90)
- North to Nellore/Gudur (14.50)
- East along coast back to start (closes the polygon)

Also add a human label:
```json
{
  "@type": "GeoShape",
  "@id": "https://cabschennai.in/#servicearea",
  "name": "City Cabs Chennai service corridor",
  "polygon": "<closed polygon above>"
}
```

### 2. Wire the GeoShape into LocalBusiness (index.html)
Inside `LocalBusiness.areaServed`, add a `Place` entry that references `#servicearea` so Google connects polygon ↔ business:
```json
{ "@type": "Place", "name": "Chennai to Nellore corridor", "geo": { "@id": "https://cabschennai.in/#servicearea" } }
```
Keep all 13 named City/AdministrativeArea/Country entries as-is — named entities are what trigger "near me" and locality-page rankings.

### 3. Mirror into OnlineBusiness.areaServed (index.html)
Add the same `Place + geo @id` reference so both nodes agree.

### 4. Validate
- Re-run Google Rich Results Test on `/` → expect 0 errors / 0 warnings on GeoShape, LocalBusiness, OnlineBusiness.
- Confirm polygon coords visibly enclose all 13 named cities (Chennai 13.08, Redhills 13.19, Ponneri 13.34, Gummidipoondi 13.40, Tada 13.50, Sri City 13.55, Sullurupeta 13.68, Gudur 14.15, Nellore 14.44).

## Out of scope
No changes to: reviews, aggregateRating, FAQ schema, Offer catalog, TaxiService, TaxiReservation, ReserveAction, pricing, routes, UI, sitemaps, or backend.

## Why this helps SEO
- Closes the polygon → Google actually reads it.
- Links polygon to business via `@id` → counted as a service-area signal.
- Polygon matches `areaServed` cities → consistent, reinforcing signal instead of contradictory noise.
- Aligns with how players like Savaari structure city-corridor schemas.
