## Goal

Add 3 new branch offices to the Contact page (Sullurupeta, Ponneri, MAA Chennai International Airport) with embedded maps, plus add a new SEO/AEO content block highlighting service coverage, trust signals, and airport transfer leadership — fully Rich Results compliant.

## Changes — `src/pages/Contact.tsx`

### 1. Extend `branchOffices` array (3 new entries)

Append to the existing array (after Sri City):

| Branch | Address | Coordinates |
|---|---|---|
| City Cabs Sullurupeta Branch | NH-16 Chennai-Kolkata Highway, Near Bus Stand, Sullurupeta, Tirupati District, Andhra Pradesh 524121 | 13.7009° N, 80.0209° E |
| City Cabs Ponneri Branch | GNT Road, Near Railway Station, Ponneri, Thiruvallur, Tamil Nadu 601204 | 13.3340° N, 80.1944° E |
| City Cabs MAA Airport Counter | Chennai International Airport (MAA), Meenambakkam, Chennai, Tamil Nadu 600027 | 12.9817° N, 80.1667° E |

Each entry uses the same `{name, address, mapEmbed}` shape with a `https://www.google.com/maps/embed?pb=...` iframe URL centred on the lat/lng. The existing `.map()` renderer will pick them up automatically — grid stays `md:grid-cols-3` (6 cards = 2 rows of 3).

### 2. Extend JSON-LD `schemaData["@graph"]`

Add 3 new `LocalBusiness` nodes (mirroring the Gummidipoondi/Sri City pattern) with `@id` `#localbusiness-sullurupeta`, `#localbusiness-ponneri`, `#localbusiness-maa-airport`, each including `geo`, `telephone`, `email`, full `PostalAddress`, and `areaServed`.

Add 3 new `GeoCircle` entries to the existing `TaxiService.areaServed` array for the new branches (radii 25 km / 20 km / 40 km).

Update the existing `Place` node (`#airport`) coordinates to the user-supplied `12.9817 / 80.1667`.

### 3. New SEO/AEO content block ("Service Coverage & Why Choose Us")

Insert a new `<section>` between Branch Offices and FAQ. Structure:

- **H2**: "Reliable, Safe & Affordable Cab Service Across Chennai, Tamil Nadu & Andhra Pradesh"
- **Intro paragraph** (~80 words): coverage across all 6 branches, 24/7 availability, NRI/intercity focus.
- **Featured highlight card** — "MAA Airport Transfers — Our Most-Booked Service" with bullets covering meet & greet, flight tracking, fixed fares, T1/T3 coverage, and intercity drops from MAA to Tirupati / Sullurupeta / Ponneri / Sri City / Pondicherry / Bangalore.
- **3-column trust grid**:
  1. Safety First — verified drivers, GPS-tracked vehicles, 24/7 helpline
  2. Transparent Pricing — no hidden charges, fixed airport fares, instant quotes
  3. Wide Coverage — 6 branches, 350+ Tamil Nadu locations, intercity routes
- **Coverage list** (visible to crawlers): named locations served — Chennai metro, Anna Nagar, Gummidipoondi, Ponneri, Sullurupeta, Sri City, MAA Airport, plus outstation hubs.

### 4. Rich Results SEO additions to `schemaData["@graph"]`

- New `Service` node (`@id` `#service-airport-transfer`) with `serviceType: "Airport Transfer"`, `provider`, `areaServed`, and an `offers` `AggregateOffer` (priceCurrency INR, lowPrice 700, highPrice 5500) — qualifies for Service rich result.
- New `ItemList` node (`@id` `#branch-list`) listing all 6 branches as `ListItem` → enables Sitelinks/branch-list rich enhancement.
- Update existing `LocalBusiness` HQ `areaServed` to an array including all 6 cities.

### 5. Meta updates

- Update `seo.description` to mention Sullurupeta, Ponneri, and MAA airport counter.
- Update `seo.keywords` to add: `Sullurupeta cab, Ponneri taxi, MAA airport cab counter, Chennai airport drop taxi`.

## Validation

After implementation:
- Schema will be validated mentally against schema.org `LocalBusiness`, `Service`, `ItemList`, `GeoCircle` requirements (all required fields: `name`, `address`, `telephone`, `geo`).
- All 6 branch cards render in a responsive grid (3 cols desktop, 2 tablet, 1 mobile — already handled).
- No duplicate `@id` values in the graph.
- Google Search Console requirements met: valid JSON-LD, no missing required fields, all geo coords numeric, ContactPoint present.

## Out of Scope

- No database changes
- No edge-function changes
- No new components — all changes confined to `src/pages/Contact.tsx`