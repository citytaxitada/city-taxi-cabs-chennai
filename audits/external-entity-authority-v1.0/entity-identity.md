# Entity Identity Audit (§5)

Compares City Cabs / City Cabs Chennai / City Taxi / cabschennai.in / citytaxi.co.in across publicly observable identity signals. Extends `audits/entity-brand-ai-audit-v1/01-domain-identity.csv` (PRIOR AUDIT) with this run's live observations (2026-08-27).

## Signal matrix

| Signal | cabschennai.in | citytaxi.co.in | Relationship | Evidence |
|---|---|---|---|---|
| Business name | City Cabs Chennai | City Taxi | AMBIGUOUS (different names, shared signals) | OBSERVED both live homepages |
| Primary phone | +91 84282 97982 | +91 84282 97982 | SAME | VERIFIED (both live pages, this run + prior audit) |
| Secondary phone | none observed | +91 82972 82979 (+91 73763 47975 on home) | City-Taxi-only | OBSERVED live |
| Address | W 303, 20th St, C-Sector, Anna Nagar West Ext., 600101 | Thamarai Illam, 16th St, Pazhavanthangal, 600061 | DIFFERENT | VERIFIED |
| Email | booking@cabschennai.in | citytaxiada@gmail.com (contact); citytaxitada@gmail.com (taxi.in listing) | DIFFERENT | OBSERVED |
| Facebook | facebook.com/www.citytaxi.co.in/ | same URL | SAME account | VERIFIED |
| X (Twitter) | x.com/AirportTaxi_Cab | same | SAME account | VERIFIED |
| Instagram | @citycabsoutstation | @city_taxi_chennai | DIFFERENT accounts | OBSERVED |
| LinkedIn | /in/city-taxi-461053227 (renders publicly as "City Cabs") | not linked from citytaxi home | SHARED id, name drift | OBSERVED (search result renders "City Cabs … 461053227") |
| YouTube | @taxitrends channel | single video ucmRE3bsCxs | NOT DETERMINABLE | OBSERVED |
| WhatsApp | +91 84282 97982 | wa.me/918428297982 (on UENI page) | SAME | VERIFIED |
| GBP / Maps | "City Cabs Chennai" place (service-area, no address/phone shown) | two "City Taxi" places (Pazhavanthangal, Gummidipoondi) with address + landline 044 2794 5579 | THREE distinct Google place entities | VERIFIED (this run; consistent with 2026-08-21 audit) |
| Schema | Full LocalBusiness graph, CID in sameAs | 8 JSON-LD blocks; LocalBusiness `telephone` = literal `!PHONE_NUMBER!` placeholder | citytaxi schema defective | OBSERVED live |
| Cross-domain hyperlinks | Footer/profiles link citytaxi.co.in (3 refs in fetched home HTML); Semrush counts 171 links from cabschennai.in → citytaxi.co.in | none observed pointing to cabschennai.in | ONE-WAY | OBSERVED (Semrush count vs prior audit's "no mutual links" — prior finding superseded: outbound links exist) |

## Classification

**RELATED — almost certainly same operator, two brand fronts.** Shared primary phone, shared Facebook and X accounts, shared WhatsApp, overlapping corridor footprint, and a first-party registry entry ("Sister brand — same operator") support RELATED-same-operator. Different addresses, emails, Instagram accounts, brand names and Google place entities prevent a SAME-entity classification. This matches the owner-declared "one business, two brands" position, but the relationship is **not machine-readable from third-party sources**: no external source observed states that the two brands are one operator.

## Material identity defects observed (recorded, not remediated)

1. All three CIDs in `officialProfiles.ts` differ from the live-resolved Google feature IDs — see `google-maps-business.md`.
2. citytaxi.co.in emits an unsubstituted `!PHONE_NUMBER!` token in LocalBusiness schema.
3. LinkedIn profile id 461053227 is registered first-party as "city-taxi" but renders publicly as "City Cabs" — cross-brand name drift on a shared profile.
