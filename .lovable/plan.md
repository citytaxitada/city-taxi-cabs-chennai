## Audit: Gemini's 5-point checklist vs current project state

I cross-checked every Gemini recommendation against the live code. Here is the honest verdict before any changes:


| #   | Gemini suggestion                                    | Current state                                                                                                                                                                                                 | Verdict                                                                                                                                                                             |
| --- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Switch `@type` from `OnlineBusiness` → `TaxiService` | `TaxiService` schema **already exists** as a separate node in `src/pages/Index.tsx` (#taxiservice), alongside `LocalBusiness` + `OnlineBusiness` in `index.html`. All three coexist and are linked via `@id`. | **Already done — do NOT replace.** Replacing `OnlineBusiness` would lose the booking/payment signals Google reads for online businesses. Keeping all three is stronger, not weaker. |
| 2   | Add `priceSpecification` to OfferCatalog             | Index.tsx OfferCatalog **already has** `priceSpecification` with INR currency on 4 offers. The `index.html` OnlineBusiness OfferCatalog has 6 offers **without prices**.                                      | **Partial gap — safe to enrich** the index.html catalog with prices. (available in the website or as per the tariff)                                                                |
| 3   | Fix `href="tel:..."` (remove space)                  | Footer.tsx line 211 and index.html line 324 already use `tel:+918428297982` (no space). Gemini's screenshot showed an old `+91 84282 97982` text label, not the href.                                         | **Already correct.** Gemini misread the visible label as the href.                                                                                                                  |
| 4   | `sameAs` → Google Business Profile URL               | Current `sameAs` lists FB, X, Instagram, LinkedIn, YouTube. **GBP URL is missing.**                                                                                                                           | **Genuine gap.** Needs your GBP short URL. ([https://maps.google.com/?cid=15051048667743216335](https://maps.google.com/?cid=15051048667743216335))                                 |
| 5   | FAQPage schema on route landing pages                | `FAQ.tsx` component already emits FAQPage JSON-LD and is used across route pages, locality pages, policy pages.                                                                                               | **Already done.**                                                                                                                                                                   |


Plus from the screenshots:

- `BreadcrumbList` on hub-spoke pages → **already done** (used on 25+ pages).
- `areaServed` with `postalCode` for localities → **partial gap**, could be added on locality pages.
- Reverse "Return Route" internal link → **partial gap**.
- `defer`/`async` on heavy scripts → **already done** (GA4 deferred 3s after load).

---

## Plan — only the genuine gaps, production-safe

### Phase 1 — Schema enrichment (zero risk, additive only)

**1.1 Add prices to `index.html` OnlineBusiness OfferCatalog** (lines 291–302)
Add `price` + `priceCurrency: INR` + `priceSpecification` to each of the 6 offers, matching the values already used in `Index.tsx` and the Tariff page so there is no contradiction:

- Outstation One-Way Drop → ₹15/km (UnitPriceSpecification)
- Outstation Round Trip → ₹14/km
- Chennai Airport Transfers → ₹700 flat
- Local Hourly Rental → ₹2200 (8hr/80km)
- Tempo Traveller → ₹26/km
- Luxury Car Rental → ₹23/km  
Keeps existing offer names + IDs untouched.

**1.2 Add Google Business Profile URL to `sameAs**`
Append the GBP link to `sameAs` arrays in: ([https://maps.google.com/?cid=15051048667743216335)](https://maps.google.com/?cid=15051048667743216335)

- `index.html` Organization, LocalBusiness, OnlineBusiness nodes
- `src/pages/Index.tsx` Organization node
⚠ I need the GBP URL from you — see question below.

### Phase 2 — Locality precision (low risk, additive)

**2.1 Add `postalCode` array inside `areaServed` on `LocalityPage.tsx**`
For each locality page, emit an `AdministrativeArea` entry with the locality's pincode. Pincode data already exists in `src/data/chennaiLocalities.ts`. No layout change — schema only.  
If needed add the locality pincode  for all 11 areas served in the schma)

### Phase 3 — Internal link graph (low risk)

**3.1 "Return Route" reverse link on route pages**
On `RoutePageTemplate.tsx`, add a small "Return Trip" card linking to the reverse route (e.g. Chennai→Kanchipuram page links to Kanchipuram→Chennai). Uses existing `allRoutes.ts` data. One new component slot, no new dependency.

### What I will NOT do (and why)

- ❌ Replace `OnlineBusiness` with `TaxiService` as root type — Gemini's advice is wrong for this site. `TaxiService` already exists as a child node. Replacing the root would drop already-validated rich results.
- ❌ Touch `<a href="tel:...">` — already correct.
- ❌ Add FAQPage to route pages — already present via FAQ component.
- ❌ Defer/async script changes — already implemented.

### Files changed

- `index.html` (Phase 1.1, 1.2)
- `src/pages/Index.tsx` (Phase 1.2)
- `src/pages/LocalityPage.tsx` (Phase 2.1)
- `src/pages/routes/RoutePageTemplate.tsx` (Phase 3.1)

### Validation after build

- `node -e` JSON-LD parse for index.html
- Rich Results Test on `/`, one locality page, one route page
- Confirm schema count stays ≥ 6 (target 7–8 on `/`)

---

### One question before I proceed

What is your **Google Business Profile short URL**? It looks like `https://g.page/CityCabsChennai` or `https://maps.app.goo.gl/XXXX` or `https://www.google.com/maps/place/?cid=NNNN`. Without it, Phase 1.2 cannot complete (the whole point is GBP coordinate matching for local SEO).  
  
[https://maps.google.com/?cid=15051048667743216335](https://maps.google.com/?cid=15051048667743216335)

If you don't have a GBP yet, I'll skip 1.2 and proceed with the rest.