# Corridor Town Search Visibility — Audit + Fix

Goal: make Gummidipoondi, Sri City, Tada, Sullurupeta, Ponneri, Kavaraipettai and Chennai rank for the searches people actually type — "taxi in X", "X to Chennai cab", "X airport taxi", "cab near me in X" — using only facts you have now confirmed.

## What the audit already found

- Your site's hidden data block tells Google you serve Ponneri, Kavaraipettai and Gudur, while your own coverage rules said you do not. That contradiction sits on every page and is the single biggest trust problem. Your answer resolves it: Ponneri and Kavaraipettai are real; Gudur is a drop destination, not a service town.
- The corridor pages that exist (Sri City, Sullurupeta) already rank on page one for distance-type questions but get almost no clicks — those are informational searches, not booking searches.
- The searches you want — "taxi in Gummidipoondi", "Ponneri cab", "Tada airport taxi" — have **no page that owns them**. Gummidipoondi and Tada only have a "to Chennai" route page; Ponneri and Kavaraipettai have nothing at all.
- Nothing on the site says you keep cars stationed in these towns, or that you do local, half-day, full-day and airport work there — only outstation drops. That is why local intent never matches.
- Towns are barely linked to each other, so authority collects on Chennai pages and never flows north.

## The fix, in order

### 1. Correct the coverage truth (must come first)

- Record, in the single coverage-authority file, that Ponneri, Kavaraipettai, Gummidipoondi, Tada, Sri City and Sullurupeta are served corridor towns with vehicles stationed locally, and the services offered in each: one-way, outstation drop, airport transfer, half-day and full-day local.
- Reclassify Gudur, Naidupeta, Nellore, Sri Kalahasthi, Tirupati/Tirumala as **destinations you drive to**, not towns you are based in.
- Remove the blanket "South India" claim and rewrite the service-area shape description to name only the towns you actually serve.
- Make the machine assistant's location list match, so site and assistant give one answer.

### 2. Make the existing pages answer local searches

For Sri City and Sullurupeta (pages exist) and for the Gummidipoondi and Tada route pages:

- Add an answer-first block naming the town, that cars are stationed there, pickup response expectation, and the four service types with fares drawn from existing published data — no new numbers invented.
- Add a local-service section: half-day, full-day, airport drop/pickup, station transfer, plus the town's landmarks/industrial parks already recorded in your knowledge data.
- Add proper local-business and place information for each town, tied to the Wikipedia/Wikidata entries already in the project, so Google connects the page to the real place.
- Add town-specific questions and answers that do not repeat other towns.

### 3. Build the town-to-town link mesh

Create one shared, data-driven block that appears on every corridor page listing that town's connections both ways — for example Gummidipoondi to Sri City, Tada, Sullurupeta, Ponneri, Kavaraipettai, Naidupeta, Gudur, Nellore, Sri Kalahasthi, Tirupati, Tirumala and Chennai, and the reverse.

- Every link points to a page that already exists. Where a town pair has no page, the link goes to the owning hub page so no dead or thin URL is created.
- Distances and times come only from the existing verified leg data; pairs without a verified leg are listed without numbers rather than guessed.

### 4. Only then: the missing pages

Gummidipoondi, Tada, Ponneri and Kavaraipettai have no hub page of their own and cannot rank for "taxi in <town>". After steps 1–3 are live I will come back with a short proposal for four town hub pages built on the Sri City/Sullurupeta pattern. Nothing new is created in this plan.

### 5. Google Business Profile alignment

Your profile is verified and live. I will produce a matching sheet — service areas, services and descriptions worded exactly as the site — so the profile and the site tell one story. Profile edits stay with you; no second profile, no fake addresses.

## Guard rails

A blocking check will fail the build if any town is named in the site's data without a matching entry in the coverage authority, if "South India" blanket wording returns, or if a town-to-town link points at a URL that does not exist.

## Technical notes

- Authority: extend `src/data/regionalAuthority.ts` (new service-area nodes with `stationedFleet` + `serviceTypes`) and `src/data/regionalIntents.ts` (move Ponneri, Kavaraipettai out of `unclaimedIntentCandidates`; add intent rows). `src/lib/mcp/serviceLocations.ts` set to verified for Ponneri, add Kavaraipettai.
- `index.html`: both `areaServed` lists and the `#servicearea` GeoShape description corrected; drop the `AdministrativeArea: South India` entries; Meenambakkam bound to the MAA node; Gudur re-expressed as a destination, not a served city.
- New `src/data/corridorLinkGraph.ts` derived from `regionalAuthority` + `clusterLegFacts`; new `src/components/seo/CorridorLinkMesh.tsx` mounted on `SriCity.tsx`, `Sullurupeta.tsx`, `SriCityHubPage.tsx` and `ReverseRoutePage` corridor slugs.
- Local-intent content added through the existing knowledge-data layer, not hardcoded in components; prerender blocks in `scripts/vite-plugin-prerender.mjs` updated for parity.
- New `scripts/audit-corridor-authority.mjs`, plus registering the existing `scripts/audit-regional-location-authority.mjs` with `--strict`, both in `scripts/audit-all.mjs`.
- Untouched: pricing logic, booking, payments, analytics, auth, database, URLs, slugs, canonicals, robots, hreflang, sitemap structure, MCP transport.
