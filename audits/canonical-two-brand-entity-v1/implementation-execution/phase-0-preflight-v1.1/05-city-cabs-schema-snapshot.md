# 05 · City Cabs Chennai — Current State Schema Snapshot (read-only)

Snapshot of identity-bearing fields as of 2026-08-21. Nothing modified. CID values shown are the *current* (pre-correction) values; the correct values are in 04/10.

## 1 · src/data/businessFacts.ts (source of truth)

| Field | Current value |
| --- | --- |
| legalName | City Cabs Chennai |
| brandName | City Cabs Chennai |
| alternateName | (absent) |
| brand / parentOrganization | (absent — City Taxi not expressed) |
| founded | 2015 |
| founder | Reddyvaari Suresh Ganapathy Reddy (Founder & CEO) |
| phone / phoneE164 | +91 84282 97982 / +918428297982 |
| whatsapp | +91 84282 97982 |
| email | booking@cabschennai.in |
| website | https://cabschennai.in |
| headquarters | City Cabs Chennai — Anna Nagar HQ · #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, TN 600101 · lat 13.0850 lon 80.2101 · role hq |
| branches | Anna Nagar HQ + City Cabs — Sri City operations (Sri City Business Park, Tada, AP 517646) |
| serviceAreas | Chennai (all zones), Chennai Airport (MAA), Sri City, Sullurupeta, Tirupati, Nellore, Pondicherry, Vellore, Bangalore, Coimbatore, Madurai, Trichy, Kanyakumari |
| primaryStates | Tamil Nadu, Andhra Pradesh, Karnataka, Puducherry, Kerala |
| gstin / aitpNumber / rtoRegistration / msmeUdyam | (omitted — none published) |
| sameAs | facebook.com/www.citytaxi.co.in · x.com/AirportTaxi_Cab · instagram.com/citycabsoutstation · linkedin.com/in/city-taxi-461053227 · youtube.com/@taxitrends · **maps.google.com/?cid=15051048667743216335 (SUPERSEDED)** · citytaxi.co.in |
| lastVerified | 2026-07-05 |

## 2 · src/data/officialProfiles.ts

Map profile (verified): Google Business Profile → `https://maps.google.com/?cid=15051048667743216335` (SUPERSEDED). Note: "Primary NAP source — Anna Nagar HQ". Directory entry: citytaxi.co.in, verified, "Sister brand — same operator, same fleet, alternate booking channel."

## 3 · src/data/eeatFacts.ts

`googleBusinessProfile: "https://maps.google.com/?cid=15051048667743216335"` (SUPERSEDED). GST shown only as masked "33AAGFC..." in prose; awards/memberships empty.

## 4 · src/config/ratingConfig.ts

GOOGLE_RATING = ratingValue "4.8", bestRating "5", reviewCount 76, lastVerified 2026-08-18. Display only, never structured data. Docstring references `?cid=15051048667743216335` (SUPERSEDED).

## 5 · src/config/seoConfig.ts

`sameAs` array includes `maps.google.com/?cid=15051048667743216335` (SUPERSEDED). Author identity set for BlogPosting.

## 6 · src/lib/gbpLocalBusiness.ts

`GBP_CID_URL = "https://maps.google.com/?cid=15051048667743216335"` (SUPERSEDED). `buildGbpLocalBusiness()` emits `@type [LocalBusiness, TaxiService]`, `@id https://cabschennai.in/#localbusiness`, name, logo/image `city-cabs-logo-new.webp`, url, telephone, email, priceRange ₹₹, Anna Nagar street address, geo 13.0850/80.2101, hours 00:00–23:59, hasMap = GBP_CID_URL, sameAs (with CID), areaServed. **This is the node applied to every airport page** — its Anna Nagar street address is published in schema while Profile A's Google listing hides the address.

## 7 · src/lib/entityGraph.ts

Stable `@id` URIs: `#organization`, `#localbusiness`, `#website`, `#brand`, `#servicearea`, `#onlinebusiness`, `#reserveaction`, plus 12 sub-service `@id`s. No literal CID in this file (CIDs enter via index.html + gbpLocalBusiness).

## 8 · index.html JSON-LD

- Organization node: sameAs array includes `maps.google.com/?cid=15051048667743216335` (lines 247, 361, 438).
- LocalBusiness node: `hasMap: "https://maps.google.com/?cid=15051048667743216335"` (line 275).
- Anna Nagar street address published in schema; no alternateName/brand node expressing City Taxi; no profile B/C LocalBusiness nodes.

## 9 · src/pages/About.tsx

sameAs includes `maps.google.com/?cid=15051048667743216335` (line 111, SUPERSEDED).

## 10 · src/lib/mcp/provenance.ts

GBP source URL list includes `maps.google.com/?cid=15051048667743216335` (line 46, SUPERSEDED) — feeds MCP provenance.

## 11 · scripts/audit-fact-register.mjs

Validation baseline `cid: "15051048667743216335"` (line 37, SUPERSEDED). Any CID-replacing change must update this baseline or the fact-register audit fails.

## 12 · supabase/functions/mcp/index.ts (deployed MCP)

SameAs (lines 94–98) includes the SUPERSEDED CID; GBP source URL (line 116) SUPERSEDED. Live tool `get_business_reputation` returns `canonicalUrl = https://maps.google.com/?cid=15051048667743216335`.

## Identity gap summary (informational, for Phase 1)

- No `alternateName`/`brand` for City Taxi; no parentOrganization relationship.
- Only one branch pair (Anna Nagar HQ, Sri City ops) — no Pazhavanthangal, no Kannambakkam/Gummidipoondi in the registry.
- Anna Nagar street address published in schema vs hidden on Profile A — Phase 3 service-area correction.
- Rating values present for Profile A only; profiles B and C (4.9/27, 5.0/47) are not represented.
