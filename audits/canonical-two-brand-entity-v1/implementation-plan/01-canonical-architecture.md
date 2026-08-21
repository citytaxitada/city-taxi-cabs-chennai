# 01 · Canonical Identity Architecture

PLAN ONLY. Conceptual model. No implementation.

---

## 1 · Seven layers that must stay distinct

Collapsing any two of these into one identifier is the root cause of the current confusion. Each layer has its own identifier space.

| # | Layer | Instance(s) | Identifier space | Must never be conflated with |
| --- | --- | --- | --- | --- |
| 1 | **Business entity** | One underlying business | No public legal identifier exists (OI-1). Conceptual only | Brand. There is no registered "City Cabs Chennai Pvt Ltd" evidence |
| 2 | **Brand** | City Cabs Chennai (primary), City Taxi (alternate) | schema.org `Brand` node, `@id` `#brand-citycabs`, `#brand-citytaxi` | Business entity, domain |
| 3 | **Domain** | cabschennai.in (primary), citytaxi.co.in (secondary) | `WebSite` node per domain | Brand — a brand is not a URL |
| 4 | **Google profile** | A, B, C | CID | Operating location — Profile A is a service area, not a place |
| 5 | **Operating location** | Pazhavanthangal, Kannambakkam/Gummidipoondi | `LocalBusiness` with `PostalAddress` | Service-area origin |
| 6 | **Service-area coverage** | Chennai + TN/AP corridors | `areaServed`, `GeoCircle`/`AdministrativeArea` | Physical address |
| 7 | **MCP identity** | City Cabs Chennai | MCP `serverInfo.name` = `cabs-chennai-mcp` | Google entity, ranking asset |

---

## 2 · Required diagram

```text
                              BUSINESS ENTITY
                     (one business · OWNER-DECLARED · no legal id)
                                      |
              +-----------------------+-----------------------+
              |                                               |
        PRIMARY BRAND                                  ALTERNATE BRAND
        City Cabs Chennai                              City Taxi
              |                                               |
        PRIMARY DOMAIN                                 SECONDARY DOMAIN
        https://cabschennai.in                         https://citytaxi.co.in
              |                                               |
        GOOGLE PROFILE A                          GOOGLE PROFILE B      GOOGLE PROFILE C
        service-area business                     Pazhavanthangal       Kannambakkam / Gummidipoondi
        CID 13392160875195607514                  staffed location      staffed location
        address hidden (Anna Nagar origin)        4.9 / 27              5.0 / 47
        4.8 / 76
              |                                               |
              +-----------------------+-----------------------+
                                      |
                    PUBLIC SEARCH  ·  PUBLIC AI SEARCH  ·  MAPS
                                      |
                              MCP AGENT CHANNEL
                        City Cabs Chennai · 18 read-only tools
                        public facts only · provenance-aware
```

---

## 3 · Node model proposed for `cabschennai.in`

One graph, five identity nodes, three of them locations. All `@id` values are stable and page-independent.

| `@id` | `@type` | Represents | Key links |
| --- | --- | --- | --- |
| `https://cabschennai.in/#organization` | `Organization` | The one business | `brand` → both Brand nodes; `alternateName: "City Taxi"`; `department` → B and C; `sameAs` → both domains + socials |
| `https://cabschennai.in/#brand-citycabs` | `Brand` | Primary brand | `name`, `logo`, `url` = cabschennai.in |
| `https://cabschennai.in/#brand-citytaxi` | `Brand` | Alternate brand | `name`, `url` = citytaxi.co.in |
| `https://cabschennai.in/#localbusiness` | `LocalBusiness, TaxiService` | Profile A — service-area business | `hasMap` CID A; **no street-level storefront claim**; `areaServed`; `parentOrganization` → `#organization` |
| `https://cabschennai.in/#location-pazhavanthangal` | `LocalBusiness, TaxiService` | Profile B | full `PostalAddress`; `hasMap` CID B; `brand` → `#brand-citytaxi`; `parentOrganization` → `#organization` |
| `https://cabschennai.in/#location-kannambakkam` | `LocalBusiness, TaxiService` | Profile C | full `PostalAddress`; `hasMap` CID C *(pending capture)*; `brand` → `#brand-citytaxi`; `parentOrganization` → `#organization` |
| `https://cabschennai.in/#website` | `WebSite` | Primary domain | `publisher` → `#organization` |

Existing `SERVICE_IDS` in `src/lib/entityGraph.ts` are unchanged; `Service.provider` continues to reference `#organization`.

---

## 4 · The Anna Nagar rule

Profile A is a **service-area business** whose address Google hides. The site must match that posture.

- **Do not** emit `streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension"` as the address of a currently staffed customer-facing office.
- **Do** describe Profile A with `areaServed` plus an `addressLocality: "Chennai"` / `addressRegion: "Tamil Nadu"` / `postalCode` presentation, consistent with how a service-area business is represented.
- **Do** keep the geo coordinates as the fleet origin if a coordinate is needed — that is a dispatch origin, not a walk-in address claim.
- Any customer-facing "visit us" language belongs to Profile B or C, never Profile A.

Current divergence: `src/lib/gbpLocalBusiness.ts` emits the street address on every airport page. Recorded as conflict `CF-01`.

---

## 5 · What this architecture does not claim

- It does not assert a legal entity name or registration number (OI-1).
- It does not assert that `sameAs`, `hasMap` or a CID reference causes Google to match entities. Those are declarations Google *may* use; they are not ranking or matching guarantees.
- It does not treat MCP as a search-visibility mechanism. MCP is an agent-facing provenance channel only.
