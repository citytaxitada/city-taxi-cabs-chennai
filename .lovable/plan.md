## Phase 5 — Sri City Authority Enhancement (GSC-Driven, Additive Only)

### Guardrails

- No new pages, no new routes, no URL/canonical/schema redesign.
- All work is **additive edits** to existing Sri City surfaces.
- Remove Foxconn as an active employer everywhere it currently appears.
- No keyword stuffing — enrich with operational facts only.

### Existing surfaces to enhance (only these)

1. `src/pages/SriCity.tsx` — Sri City hub landing
2. `src/pages/SriCityCorporateCab.tsx` — corporate/employee/vendor
3. `src/pages/SriCityHubPage.tsx` — dynamic renderer for 6 spoke pages
4. `src/pages/Sullurupeta.tsx` — regional gateway
5. `src/data/sriCityHubPages.ts` — 6 spoke entries (airport, transfer, employee, vendor, factory-visit, executive)
6. `src/data/clusterQueryIntent.ts` — `sriCityIntent`, `sullurupetaIntent`
7. `src/data/reverseRouteContent.ts` — Sri City → Chennai reverse content
8. `src/data/routeContent.ts` / `routeComparisons.ts` — Chennai↔Sri City, Chennai↔Tada, Chennai↔Sullurupeta entries
9. Internal links map in `src/data/internalLinksMap.ts` + `src/data/topicGraph.ts`

### GSC intelligence applied (top demand extracted from upload)

High-impression clusters that current pages under-serve:

- **Companies / industries list** (`sri city companies list` 3.3k impr, `companies in sri city`, `sri city manufacturing companies list`, `sri city sez companies list`, `sri city new companies list 2025`, `sri city pharma companies list`) — currently thin.
- **Reverse direction** (`sri city to chennai distance` 3.8k impr, `sri city to chennai`, `sri city to chennai airport distance` 566, `sullurupeta to sri city` 409, `tada to sricity distance`) — pages exist but weak.
- **Nearest airport / Krea** (`sri city nearest airport`, `krea university nearest airport`, `krea university to chennai`, `krea university pin code`).
- **Regional** (`gummidipoondi to chennai airport`, `gummidipoondi to sri city`, `nellore sri city companies`, `tada industrial area`, `tada company list`).
- **Fare/taxi** (`sri city cab service`, `sri city taxi`, `chennai airport to sri city taxi fare`, `hotels in sri city`).

### Enhancement blocks to add per surface

**A. Currently-Active Industries block** (replaces/removes Foxconn mentions)
Add to `SriCity.tsx` and `SriCityCorporateCab.tsx` a factual "Sri City Employers We Serve" section listing **only currently operational** anchors: Kimberly-Clark, Daikin, Daikin Aluminium, PG Technoplast, Solum India Hightech, LG Electronics, PepsiCo, Kellogg's, Panasonic, Havells, Blue Star, Thermax, Alstom, Isuzu, Mondelez, Cadbury, Hero MotoCorp, Colgate, KREA University, MMA. For each: nearest gate, nearest pickup landmark, recommended vehicle, typical shift/visitor pattern — 1-2 sentences each, no per-company page.
Sweep all files and delete/rewrite Foxconn references (`sriCityHubPages.ts` intros, `SriCity.tsx`, `clusterQueryIntent.ts` FAQ answer, `Sullurupeta.tsx`).

**B. Reverse-Intent Matrix** (highest GSC opportunity)
Extend `reverseRouteContent.ts` + inject a "Sri City → Chennai destinations" table into `SriCity.tsx` covering: MGR Central, Egmore, Tambaram, Kilambakkam BT, Koyambedu, Madhavaram, Perambur, Anna Nagar, Alandur Metro, Wimco Nagar Metro, Chennai Airport. Columns: km, drive time, recommended vehicle, ideal pickup timing, 1-line tip. Also expand `sriCityIntent.distanceRows` in `clusterQueryIntent.ts` with these reverse rows and add 4-5 FAQs answering `sri city to chennai distance`, `sri city nearest airport`, `krea university nearest airport`.

**C. Tirupati / Renigunta Airport option**
Add a "Second Airport Option — Tirupati (TIR/Renigunta)" subsection to `SriCity.tsx` and the `sri-city-airport-transfer` hub entry: 80 km via new Naidupeta–Tirupati NH (grade-separated, uninterrupted, minimal signals), realistic drive time, domestic connectivity note, when to pick TIR vs MAA. No exaggerated claims.

**D. Port & Logistics block**
New section in `SriCityCorporateCab.tsx` + logistics FAQ rows: Sri City → Kattupalli Port, Krishnapatnam Port, Chennai Port — distance, drive time, use case (export/import runs, supplier visits, expat vendor).

**E. Regional Connectivity block**
Expand `sullurupetaIntent` and add rows in `sriCityIntent`: Tada, Tada Kandriga, Sullurupeta, Naidupeta, Gudur, Nellore, Gummidipoondi — km, time, rail alternative, cab availability note. Update `Sullurupeta.tsx` FAQ with `gummidipoondi to chennai airport distance` and `gummidipoondi to sri city`.

**F. Company / Industries answer block (AEO)**
Add to `SriCity.tsx` a compact "How many companies operate in Sri City?" AI-citable block: total count band, sector breakdown (electronics, auto, FMCG, pharma, building materials, paper), and a note that the authoritative live list is maintained by Sri City Pvt Ltd — link out. This captures the massive "companies list" impression cluster without duplicating a directory page.

**G. Krea University micro-block**
Extend existing Krea references with: nearest airport (MAA 95 km / TIR 80 km), Chennai distance, PIN 517646, parent/student pickup guidance, weekend Chennai runs.

**H. Internal linking + CTAs**

- `internalLinksMap.ts` / `topicGraph.ts`: add descriptive-anchor edges between Sri City hub, Sullurupeta, Tada, Nellore, Tirupati, Chennai Airport, Industrial Transport, Corporate Cab, KREA.
- Diversify anchors (avoid repeated "Book Now"): "Sri City airport transfer", "Krea University pickup from MAA", "Kattupalli port run from Sri City", etc.
- Contextual CTAs only: Book Corporate Cab, Airport Pickup, Employee Transport, Visitor Pickup, Factory Visit Taxi, Industrial Travel.

**I. Foxconn removal sweep**
Grep-driven pass across `src/data/*` and `src/pages/SriCity*`, `Sullurupeta.tsx`, `clusterQueryIntent.ts`; replace with currently active employers in the same sentence context.

**J. Governance**

- Add `scripts/audit-sri-city-content.mjs`: verifies (a) zero "Foxconn" strings in Sri City surfaces, (b) presence of reverse-direction rows, Tirupati block, port block, active-industries list, (c) distances/times match a single fact table.
- Emit `audits/sri-city-authority-map.csv` (surface, block, GSC query it serves, impressions covered).
- Wire into `scripts/audit-all.mjs`.

### Out of scope (explicit)

- No new routes/pages, no schema redesign, no canonical changes.
- No Foxconn references reintroduced.
- No per-company landing pages.
- No pricing engine changes (Phase A remains source of truth for any fare shown).

### Deliverables

- Edited: `SriCity.tsx`, `SriCityCorporateCab.tsx`, `SriCityHubPage.tsx` (if needed for new block render), `Sullurupeta.tsx`, `sriCityHubPages.ts`, `clusterQueryIntent.ts`, `reverseRouteContent.ts`, `internalLinksMap.ts`, `topicGraph.ts`.
- New: `scripts/audit-sri-city-content.mjs`, `audits/sri-city-authority-map.csv`.
- Zero regression to existing SEO/AEO/GEO/AI-recommendation architecture (verified by existing audit scripts + new one).

Add few more important Educational Institute information that is IIIT Sri City Chittoor. Indian Institute of Information Technology Sri City,  Accord  School, Chinmaya Vidyalaya Sri City, IFMR , Institute for Financial Management and Research,  also make a connection KREA University Sri City to their Admin or Head Office in Chennai Alwarpet.