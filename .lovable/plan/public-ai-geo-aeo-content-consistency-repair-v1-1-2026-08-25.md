# Public AI/GEO/AEO Content Consistency Repair v1.1

Audit-first, then repair only factual contradictions against `canonicalFacts.ts` and `regionalAuthority.ts`. No new SEO architecture, no design changes.

## What the pre-plan audit found

Verified by reading the current sources:

- **Hosur — already correct.** `llms.txt`, MCP edge function and the SEOHead snapshot all carry 305 km / ₹5,200. No 45 km remains for the Chennai→Hosur fact (the only "45 km" left in the MCP file belongs to a different route record). Nothing to change; this will be recorded as verified.
- **Kerala — already correct.** `index.html` intro, `llms.txt`, `serviceNetworkContent.ts`, `businessFacts.ts` and the MCP mirror all state drop-off-only from TN/AP/KA. Remaining Kerala mentions in `districtKnowledge.ts` / `localityKnowledge.ts` are geographic descriptions (borders, airports, neighbouring districts), not service claims — left untouched.
- **Sri City distance — the real open conflict.** Public surfaces disagree: 80 km (`routeContent.ts` description + FAQ, `routeDetails.ts`), 90 km (`SriCity.tsx` title/meta/OG), 96 km (Krea shuttle line), 100 km (`llms.txt`), and a "70–95 km from MAA" FAQ answer. Owner has confirmed **90 km** as canonical for the Chennai→Sri City city-origin route.
- **MAA→Sri City 90 km / ₹3,000 / ₹4,500 / ₹5,500** is intact in `canonicalFacts.ts` and passes the commercial audit.
- **Pondicherry 150 km / ₹3,200 / ₹4,800 / ₹5,500** is intact.
- **₹2,800 occurrences** are mostly legitimate and unrelated: a 12 hr/120 km local package rate, a hotel price band, Vellore and Mahabalipuram fares. Only Sri City-attached ₹2,800 fare claims (if any survive after the distance repair) are in scope.

## Changes to make

### 1. Sri City distance normalisation to 90 km
- `src/data/routeContent.ts`: route description "80 km north on NH16" → 90 km; `baseFaqs('Sri City', '80 km', …)` → `'90 km'`. Travel-time wording adjusted only where the stated time is tied to the wrong distance.
- `src/data/routeDetails.ts`: Sri City record `distance: "80 km"` and its nested duplicates → 90 km (only the Sri City entries; the Nellore 180 km and unrelated 80 km values stay).
- `public/llms.txt`: Chennai→Sri City line 100 km → 90 km.
- `src/pages/SriCity.tsx`: the "70–95 km from Chennai International Airport" FAQ answer → the canonical 90 km airport figure; the Krea "96 km" shuttle line → 90 km. Existing 90 km meta/OG stays as is.
- `src/data/clusterQueryIntent.ts`: the Sri City ↔ MAA "95 km" line → 90 km. The Sri City→Tirupati 80 km entry is a different leg and stays.
- Local package wording (4 hr/40 km, 8 hr/80 km, 12 hr/120 km) is a rental product, not a route distance — untouched everywhere.

### 2. Fare hygiene
No fare is invented or recalculated. Fares only change where a fare is printed as belonging to a corrected route and contradicts `canonicalFacts.ts`; each such edit is listed in the audit with its canonical source. Pondicherry and MAA→Sri City values are asserted unchanged by the validator.

### 3. Geographic / presence wording
- Re-read homepage, Services, Locations, About and Contact copy for blanket state claims or physical-branch wording not backed by `businessFacts.branches`. Repair only lines the authority layer contradicts. Sri City physical presence and CORE_CORRIDOR classification are preserved verbatim.
- Route pages: confirm origin/destination are explicit in H1/intro; no reverse-route capability is asserted where no record exists.

### 4. Audit artefacts
New `audits/public-content-repair-v1.1/` containing:
- `changed-sources.csv` — file, line, old value, canonical value, authority source, reason.
- `verified-unchanged.md` — Hosur 305 km, Kerala drop-off semantics, Pondicherry, MAA→Sri City, CORE = Chennai + MAA, CORE_CORRIDOR = 4.
- `unresolved.md` — anything not resolvable from existing evidence (reported, never guessed).
- `validation.md` — full validator output plus before/after bundle and heading/perf figures.

## Validation (all must pass; any regression is a hard blocker)

`audit-commercial-facts.mjs`, `audit-regional-authority.mjs`, `audit-mcp-fact-consistency.mjs`, `audit-pricing-consistency.mjs`, `audit-sri-city-content.mjs`, `audit-sitemap-canonicals.mjs`, `audit-schema-validation.mjs`, `validate-prerender.mjs`, `audit-perf-budget.mjs`, the full vitest suite (103 tests, includes the SEOHead snapshots) and a production build.

## Untouched

MCP tool set and transport, WebMCP, booking flow, `pricing.ts`, slugs, routing, JSON-LD architecture, hydration/prerender architecture, dependencies, page design.
