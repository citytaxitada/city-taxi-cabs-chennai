
## Phase 1 Extended v3 (FINAL — APPROVED) — CabsChennai.in SEO / AEO / GEO Patch

Builds on shipped Phase 1 base. All additions **additive**. No rewrites of booking, pricing, admin, edge functions, or working route templates. Pages without curated data silently fall through.

**Editorial mandate (binding):** Every knowledge block, FAQ, comparison table, and schema node must be factually accurate, destination-specific, and derived from curated data. No repetitive boilerplate. No AI generation. After implementation, all audit scripts must pass before deployment; any page flagged for high similarity, weak entity coverage, canonical drift, or high GSC index risk must be corrected before requesting indexing in GSC.

---

### Section A — Audit reports (Phase 2 gate)

`bun run audit:all` runs after `bun run build`. Each writes a CSV under `audits/`.

| Script | Output |
|---|---|
| `audit-content-uniqueness.mjs` | `content-uniqueness.csv` — word count, unique %, boilerplate %, duplicate-paragraph %, heading/FAQ/title/meta similarity, cluster, index-risk, recommendation |
| `audit-canonical.mjs` | `canonical-report.csv` — declared canonical, self-canonical, redirect chain, status, drift |
| `audit-link-depth.mjs` | `internal-link-depth.csv` — BFS depth, parents, orphan flag, ≥3-clicks flag |
| `audit-ai-readiness.mjs` | `ai-search-readiness.csv` — per-engine scores (ChatGPT, Gemini, Perplexity, Google AI Overview, Claude) + Entity, Citation, Helpful-Content, EEAT |
| `audit-gsc-index-risk.mjs` | `gsc-index-risk.csv` — predicted index probability, exclusion reason, thin/duplicate/helpful-content risk, P0–P3 |
| `audit-sitemap-coverage.mjs` | `sitemap-coverage.csv` — missing, orphan, duplicates, wrong priority/lastmod |
| `audit-entity.mjs` | `entity-audit.csv` — Organization/Service/Place/Person/Review/Image/Offer presence + missing |
| `audit-route-quality.mjs` | `route-quality.csv` — unique paragraphs, FAQ/landmark/hospital/emergency coverage, composite score |
| `audit-helpful-content.mjs` | `helpful-content.csv` — questions answered, travel/safety/accessibility/booking advice, comparison, facts, local-knowledge |
| `audit-intent-matrix.mjs` | `intent-matrix.csv` — drift vs declared intent in `intentMap.ts` |
| **`audit-schema-validation.mjs`** *(new)* | `schema-validation.csv` — invalid schema, missing required fields, duplicate `@id`, broken `@id` references |
| **`audit-snippet-length.mjs`** *(new)* | `snippet-length.csv` — Summary 60–80 words, Quick Facts <120 words, Checklist <12 bullets, Key Takeaways 3–5 bullets — flags out-of-range |
| **`audit-freshness.mjs`** *(new)* | `freshness-report.csv` — `lastReviewed` per page; pages >180 days → "Needs Review" |
| **`audit-search-performance-history.mjs`** *(new)* | `search-performance-history.csv` — append-only daily snapshot: date, indexed count (from sitemap-coverage), impressions/CTR/avg-position (manual GSC paste field), AI citation count (manual field) |

**Phase 2 gate:** avg uniqueness ≥75%; zero P0 GSC-risk; zero canonical drift; ≥95% reachable in 3 clicks; ≥95% sitemap coverage; avg route-quality ≥80; zero intent drift; zero missing-entity on money pages; zero schema-validation errors; zero snippet-length out-of-range on AI Citation Stack.

---

### Section B — Entity intent separation

New `src/data/intentMap.ts`:

```text
/airport-transfers       → Transactional   · AirportTransportationService
/corporate-cab           → Commercial      · CorporateEmployeeTransport
/one-way-taxi            → Transactional   · IntercityOneWayTaxi
/luxury-car-rental       → Transactional   · PremiumChauffeurService
/wedding-car-rental      → Transactional   · WeddingTransportation
/tariff                  → Commercial Investigation
/travel-guide, /blog/*   → Informational
/faq                     → Informational
/routes/*                → Transactional + Informational hybrid
/locality/*, /tn/*       → Local-Informational
```

Per money page: unique H1, unique opening paragraph, unique `schema:description`, unique `Service.serviceType`, distinct FAQ set. Consumed by page components and `vite-plugin-prerender.mjs`. Drift caught by `audit-intent-matrix.mjs`.

---

### Section C — Organization Knowledge Graph (Brand + Authority)

Extend `src/lib/entityGraph.ts` Organization node and `index.html` `@graph`:

```ts
Organization → {
  brand: { @type: "Brand", name, logo, slogan },
  sameAs: [ GBP, LinkedIn, YouTube, Facebook, Instagram, X, official ],
  contactPoint[], address, areaServed[], foundingDate, numberOfEmployees,
  openingHoursSpecification, fleet (numberOfVehicles),
  award[], memberOf[],            // factual only; empty array if none today
  aggregateRating, review[]       // single source of truth
}
```

`sameAs` sourced from `mem://features/social-media-identity`. Awards/memberships ship as empty arrays until verified — `audit-entity.mjs` reports them as "optional gap" not "missing entity".

---

### Section D — Route knowledge expansion + statistics + timeline

Extend `src/data/destinationKnowledge.ts` (15 → 20: add Yelagiri, Yercaud, Hogenakkal, Kolli Hills, Pichavaram) with:

- **Knowledge fields:** seasonality, monsoonAdvice, roadQualityDetail, fuelStationsDetail, evChargingDetail, medicalEmergency, childTravel, elderTravel, womenTravellers, parkingDetail, pickup/dropRestrictions, photographySpots, localCuisine, travelChecklist, returnRouteSuggestions, mobileNetworkCoverage, lastReviewed, lastUpdated, seasonalAdvisory, festivalAdvisory.
- **`stats`:** totalDistance, typicalDuration, nhUsed, stateBorder, tollCount, approxFuelLitres, bestVehicleType — rendered as compact `<dl>` for AI extraction.
- **`timeline`:** `{ time, label, type: depart | breakfast | fuel | lunch | tea | arrive }[]` — vertical chronological list.

`DestinationKnowledgeBlock.tsx` extended with collapsible sub-sections; silently no-op when fields absent.

---

### Section E — AI Citation Reference Stack

New `src/components/seo/AICitationStack.tsx` mounted near top of route/locality/district pages. Order:

1. **Quick Facts** strip (<120 words)
2. **Key Takeaways** (3–5 bullets)
3. **Summary** paragraph (60–80 words)
4. **Travel Checklist** (<12 numbered items)
5. **Comparison Table** (Section F)

Length budgets enforced by `audit-snippet-length.mjs`. `Speakable` schema targets the Key Takeaways block.

---

### Section F — Route Comparison Tables

New `src/data/routeComparisons.ts`:

```text
Chennai → Tirupati · Vellore · Sri City
Chennai → Pondicherry · Mahabalipuram
Chennai → Bangalore · Salem · Coimbatore
```

New `src/components/routes/RouteComparisonTable.tsx` — side-by-side `<Table>` (distance, duration, NH, toll, fare, ideal-for, best season). Each row deep-links to sibling route.

---

### Section G — Top 10 locality pages

Curated `src/data/localityKnowledge.ts` — Adyar, Anna Nagar, Velachery, Tambaram, Porur, Perungudi, Sholinganallur, T Nagar, Guindy, Pallavaram. Area intro, population, residential/commercial, IT parks, hospitals, schools, malls, metro/railway/bus/airport distances, peak hours, pickup points, parking, popular routes.

New `LocalityKnowledgeBlock.tsx` mounted in `LocalityPage.tsx`. Adds FAQPage + Place + GeoCoordinates schema via entity graph.

---

### Section H — 7 district authority pages

Curated `src/data/districtKnowledge.ts` — Madurai, Coimbatore, Kanchipuram, Vellore, Chengalpattu, Thiruvallur, Salem. Geography, economy, industries, tourism, food, temples, airports, railway, NH, bus, nearby districts, popular Chennai routes.

New `DistrictKnowledgeBlock.tsx` mounted in `TNLocationPage.tsx`. Other 31 districts unaffected.

---

### Section I — Internal linking topic graph

New `src/data/topicGraph.ts` + `<TopicGraphBlock />`. Surfaces: Parent, Children, Siblings, Nearby Routes, Nearby Districts, Nearby Airports, Nearby Attractions, Popular Round Trips, Top Booked Routes, Recent Guides. Contextual anchor text only.

---

### Section J — Schema graph deepening

Extend `entityGraph.ts` with builders for Place, GeoCoordinates, OfferCatalog, Offer, ContactPoint, OpeningHoursSpecification, PostalAddress, ImageObject, Review, AggregateRating, Speakable, Brand. All nodes use `@id`; page-level schema references via `@id` only. Validated by `audit-schema-validation.mjs`.

---

### Section K — Image declarations

Each destination/locality entry declares `hero: { src, alt, caption, width, height, loading }`. Explicit dimensions + `loading="lazy"` (hero eager on LCP routes). Filenames `chennai-to-{slug}-taxi.jpg`. JSON-LD `ImageObject` linked via `@id`. **No new image generation** — missing assets logged by `audit-entity.mjs` (real driver/vehicle/pickup/customer photos tracked for future replacement).

---

### Section L — EEAT block

New `src/components/seo/EEATBlock.tsx` rendered once per money page. From new `src/data/eeatFacts.ts`: years in business, fleet size, driver-experience average, verified business reg, GBP link, real review snippets (from reviews table), safety SOP, airport-pickup SOP, commercial-permits.

---

### Section M — Helpful-content question coverage

Per-route FAQ guarantees What/Why/How/When/Where/Who + Distance/Duration/Price/Vehicle/Luggage/Comparison. Curated FAQs win; missing intents auto-filled from structured template using the route's own factual data (zero AI generation). Measured by `audit-helpful-content.mjs`.

---

### Section N — Sitemap & freshness

`scripts/generate-sitemaps.mjs` updated to include new locality/district URLs, pull `lastmod` from `lastReviewed`, emit canonical (non-www, https) only. Validated by `audit-sitemap-coverage.mjs` and `audit-freshness.mjs`.

---

### Files touched (additive)

**New data (8):** `intentMap.ts`, `localityKnowledge.ts`, `districtKnowledge.ts`, `topicGraph.ts`, `eeatFacts.ts`, `routeComparisons.ts` + extensions to `destinationKnowledge.ts`, `entityGraph.ts`.

**New components (7):** `LocalityKnowledgeBlock.tsx`, `DistrictKnowledgeBlock.tsx`, `TopicGraphBlock.tsx`, `AICitationStack.tsx`, `EEATBlock.tsx`, `RouteComparisonTable.tsx` + extensions to `DestinationKnowledgeBlock.tsx`.

**New audit scripts (14 + umbrella):** content-uniqueness, canonical, link-depth, ai-readiness, gsc-index-risk, sitemap-coverage, entity, route-quality, helpful-content, intent-matrix, **schema-validation**, **snippet-length**, **freshness**, **search-performance-history**, plus `audit-all.mjs`.

**Extended (6):** `RoutePageTemplate.tsx`, `LocalityPage.tsx`, `TNLocationPage.tsx`, `vite-plugin-prerender.mjs` (entity-intent overrides for 5 money pages), `index.html` (Brand + sameAs + authority fields), `package.json` (audit scripts + `audit:all`).

**Untouched:** booking flow, pricing engine, admin, edge functions, Supabase migrations, payments, auth, all 60+ existing page files except the three template mounts.

---

### Phase 2 gate (binding)

After ship, `bun run audit:all`. Phase 2 begins only when every threshold in Section A passes. Any failing URL is corrected before GSC re-indexing requests.

### Out of scope (Phase 2)

Remaining 20 Chennai localities, remaining 31 TN districts, ~150 taluks, AI-generated content (cost guardrail stays), real-media photoshoot replacements, VideoObject/TouristAttraction schema, hreflang multi-language.

### Risk & rollback

Every block renders only when its data file has an entry for the current slug. Revert path: delete the new `src/data/*Knowledge.ts` + `routeComparisons.ts` + `intentMap.ts` — patch silently becomes no-op. Audit scripts are read-only.

