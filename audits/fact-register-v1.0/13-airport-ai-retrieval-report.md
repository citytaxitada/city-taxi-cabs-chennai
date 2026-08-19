# Chennai Airport AI/AIO Retrieval Audit — Existing Hub Only

Generated: 2026-08-19 · Audit-only. No production source, URL, schema or navigation changes were made.

Factual baseline: `src/data/airportFacts.ts` (AAI current allocation — T1 and T4 Domestic, T2 Anna International; West MLCP pickup with PRM/senior kerb exception; flight monitoring scoped to applicable pre-booked bookings; 24/7 scoped to confirmed pre-booked trips; no ₹185 entry fee; neutral airport-charge disclosure).
Customer-evidence baseline: 4.8 / 5 from 76 Google reviews — sitewide, **not** airport-specific. No airport-specific rating or review claim exists or may be asserted.

## 1 · Prompt-universe reconciliation

| Source | Report | Airport-relevant prompts harvested |
|---|---|---|
| GSC | `ai-citation-ctr-v1.0/gsc-page-query.json` | 566 |
| AI recommendation audit | `ai-recommendation-trust-v2026/10-prompt-coverage.csv` | 5 |
| AI recommendation simulation | `ai-recommendation-trust-v2026/35-recommendation-simulation.md` | 5 |
| Competitive-gap audit | `ai-recommendation-trust-v2026/26-competitor-vs-authority-gap.md` | 2 |
| Competitive-gap audit | `core-service-search-audit-v1.0/12-competitor-gap-analysis.md` | 6 |
| Competitive-gap audit | `reverse-route-ai-search-engineering-v1.0/11-competitive-gap.md` | 2 |
| Ubersuggest | `NOT AVAILABLE in repository` | 0 |

Ubersuggest: no Ubersuggest export exists anywhere in this repository, so that source is recorded as NOT AVAILABLE rather than fabricated. If an export is added under `audits/`, re-running this script picks it up automatically.

Normalisation was limited to case, whitespace, trailing punctuation and obvious spelling variants (Puducherry→Pondicherry, "air port"→airport, MAA→Chennai Airport, plural cab/taxi). No intent was rewritten.

Deduplication used an intent fingerprint of `direction × time-band × topic × scope × locality`, which by construction never merges the forbidden pairs:

- reliability vs punctuality (distinct `topic`)
- airport fare vs avoiding overcharging (distinct `topic`)
- airport pickup vs airport drop (distinct `direction`)
- early-morning vs late-night airport (distinct `time-band`)
- booking vs comparison (distinct `topic`)
- local vs outstation taxi (distinct `scope`)

## 2 · Coverage proof

| Metric | Count |
|---|---|
| Total source prompts harvested | 586 |
| Exact duplicates removed (after normalisation) | 136 |
| Semantic duplicates removed (identical intent fingerprint) | 335 |
| Unique prompts | 115 |
| Core 30 | 30 |
| Additional prompts (mapped to a core prompt) | 85 |
| Additional prompts (ADDITIONAL-AUDIT, no core equivalent) | 0 |
| Competitor-only prompts | 0 |
| Unmapped / unexplained prompts | 0 |

Every harvested prompt appears in `13-airport-prompt-coverage.csv` with a coverage type. Unexplained competitor prompts: **0**.

## 3 · Intent clusters

| ID | Cluster | Unique prompts | Core prompt |
|---|---|---|---|
| C01 | Airport pickup (arrival) logistics | 21 | AP-01 — airport taxi chennai |
| C02 | Airport drop (departure) logistics | 15 | AP-02 — tambaram railway station to airport |
| C03 | Terminal identification & wayfinding | 2 | AP-03 — chennai airport cab pickup point |
| C04 | Airport fare / price discovery | 8 | AP-04 — airport taxi chennai charges |
| C05 | Overcharging avoidance & fare fairness | 0 | — none harvested |
| C06 | Locality ↔ airport distance & travel time | 53 | AP-05 — velachery to airport distance |
| C07 | Late-night / midnight airport travel | 2 | AP-06 — airport pickup midnight chennai |
| C08 | Early-morning / pre-dawn airport travel | 1 | AP-07 — sullurpeta to chennai airport cab for a 6 am flight |
| C09 | Reliability (will the cab actually come) | 1 | AP-08 — reliable cab chennai airport to pondicherry, arriving 22:00, 3 pax |
| C10 | Punctuality (will it be on time) | 0 | — none harvested |
| C11 | Flight delay handling & monitoring | 0 | — none harvested |
| C12 | Vehicle choice, capacity & luggage | 0 | — none harvested |
| C13 | Booking & payment mechanics | 3 | AP-09 — book airport transfer taxi in chennai |
| C14 | Comparison & alternatives (app cabs, prepaid, metro, bus) | 2 | AP-10 — airport prepaid taxi chennai |
| C15 | Airport → outstation long-distance transfer | 5 | AP-11 — taxi service from chennai airport to pondicherry |
| C16 | Corporate / business airport travel & GST invoicing | 0 | — none harvested |
| C17 | Accessibility, PRM, senior citizens, family & medical | 1 | AP-12 — wheelchair pickup chennai airport |
| C18 | Safety, driver quality & trust signals | 1 | AP-13 — airport pickup driver chennai chennai airport international arrivals with waiting |

Clusters represented in the core 30: **13 / 18**. Clusters with zero harvested prompts are themselves a finding — no in-repo source, including GSC, currently shows demand captured for them, which means the site is not yet visible for those intents at all.

## 4 · The core 30

| ID | Prompt | Cluster | Owning URL | Ans | Ev | Gap | Priority |
|---|---|---|---|---|---|---|---|
| AP-01 | airport taxi chennai | C01 | `/airport-transfers` | 0 | 2 | A — content gap | P0 |
| AP-02 | tambaram railway station to airport | C02 | `/chennai/tambaram` | 0 | 2 | A — content gap | P0 |
| AP-03 | chennai airport cab pickup point | C03 | `/airport-transfers` | 0 | 0 | A — content gap | P0 |
| AP-04 | airport taxi chennai charges | C04 | `/airport-transfers` | 2 | 2 | E — no gap | P2 |
| AP-05 | velachery to airport distance | C06 | `/chennai/velachery` | 0 | 0 | A — content gap | P0 |
| AP-06 | airport pickup midnight chennai | C07 | `/airport-transfers` | 1 | 2 | D — retrieval/extractability gap | P1 |
| AP-07 | sullurpeta to chennai airport cab for a 6 am flight | C08 | `/chennai-airport-drop-taxi` | 0 | 0 | A — content gap | P0 |
| AP-08 | reliable cab chennai airport to pondicherry, arriving 22:00, 3 pax | C09 | `/chennai-airport-to-pondicherry-taxi` | 1 | 2 | D — retrieval/extractability gap | P1 |
| AP-09 | book airport transfer taxi in chennai | C13 | `/airport-transfers` | 1 | 2 | D — retrieval/extractability gap | P1 |
| AP-10 | airport prepaid taxi chennai | C14 | `/airport-transfers` | 1 | 2 | D — retrieval/extractability gap | P1 |
| AP-11 | taxi service from chennai airport to pondicherry | C15 | `/chennai-airport-to-pondicherry-taxi` | 2 | 2 | E — no gap | P2 |
| AP-12 | wheelchair pickup chennai airport | C17 | `/airport-transfers` | 0 | 0 | A — content gap | P0 |
| AP-13 | airport pickup driver chennai chennai airport international arrivals with waiting | C18 | `/airport-transfers` | 0 | 0 | A — content gap | P0 |
| AP-14 | pallikaranai to airport distance | C06 | `/chennai/pallikaranai` | 0 | 0 | A — content gap | P0 |
| AP-15 | porur to airport distance | C06 | `/chennai/porur` | 1 | 2 | D — retrieval/extractability gap | P1 |
| AP-16 | chromepet to airport distance | C06 | `/chennai/chromepet` | 0 | 0 | A — content gap | P0 |
| AP-17 | chennai airport to pondicherry distance | C06 | `/travel-guide` | 0 | 0 | A — content gap | P0 |
| AP-18 | sholinganallur to airport | C02 | `/chennai/sholinganallur` | 0 | 2 | A — content gap | P0 |
| AP-19 | thiruvanmiyur to airport distance | C06 | `/chennai/thiruvanmiyur` | 0 | 0 | A — content gap | P0 |
| AP-20 | chennai airport to thiruvanmiyur distance | C06 | `/chennai/thiruvanmiyur` | 0 | 0 | A — content gap | P0 |
| AP-21 | perungudi to airport distance | C06 | `/chennai/perungudi` | 0 | 0 | A — content gap | P0 |
| AP-22 | kk nagar to airport distance | C06 | `/chennai/kk-nagar` | 0 | 0 | A — content gap | P0 |
| AP-23 | chennai airport to velachery distance | C06 | `/chennai/velachery` | 0 | 0 | A — content gap | P0 |
| AP-24 | adyar to airport distance | C06 | `/chennai/adyar` | 0 | 0 | A — content gap | P0 |
| AP-25 | airport to velachery distance | C06 | `/chennai/velachery` | 0 | 0 | A — content gap | P0 |
| AP-26 | chennai airport to perungudi distance | C06 | `/chennai/perungudi` | 0 | 0 | A — content gap | P0 |
| AP-27 | cab at chennai airport | C01 | `/sri-city` | 1 | 2 | E — no gap | P1 |
| AP-28 | chennai airport to sri city taxi fare | C15 | `/chennai-to-vellore-taxi` | 2 | 2 | E — no gap | P2 |
| AP-29 | chennai airport to pallikaranai distance | C06 | `/chennai/pallikaranai` | 0 | 0 | A — content gap | P0 |
| AP-30 | chennai airport to ecr distance | C06 | `/chennai/ecr` | 0 | 0 | A — content gap | P0 |

## 5 · Answerability

Mean answerability across the core 30: **0.40 / 2**. Mean evidence: **0.80 / 2**.

- Score 2 (answer-first, in a heading, with the required entity/number): 3
- Score 1 (answer present but buried in prose): 6
- Score 0 (not answerable from the owning page): 21

Scoring ran against the current prerendered `dist/` output.

### What surface was scored — read the scores with this in mind

This audit scores the **crawler-visible prerendered surface**: the static HTML each URL serves before React hydrates. That is deliberately the surface an AI crawler or a non-JS retrieval pass actually sees, and it is materially smaller than the hydrated page a human sees. Measured prerendered text length of the owning URLs:

| URL | Prerendered text (chars) | H2/H3 headings |
|---|---|---|
| `/airport-transfers` | 7490 | 14 |
| `/chennai/tambaram` | 6274 | 11 |
| `/chennai/velachery` | 6282 | 11 |
| `/chennai-airport-drop-taxi` | 5495 | 7 |
| `/chennai-airport-to-pondicherry-taxi` | 6490 | 11 |
| `/chennai/pallikaranai` | 6116 | 11 |
| `/chennai/porur` | 6191 | 11 |
| `/chennai/chromepet` | 6115 | 11 |
| `/travel-guide` | 5479 | 7 |
| `/chennai/sholinganallur` | 6135 | 11 |
| `/chennai/thiruvanmiyur` | 6194 | 11 |
| `/chennai/perungudi` | 6167 | 11 |
| `/chennai/kk-nagar` | 6165 | 11 |
| `/chennai/adyar` | 6244 | 11 |
| `/sri-city` | 7762 | 14 |
| `/chennai-to-vellore-taxi` | 7435 | 13 |
| `/chennai/ecr` | 6224 | 11 |

A score of 0 or 1 therefore means "not answerable from the prerendered surface", **not** "absent from the site". Several of these answers do exist in the hydrated React page. Confirming which is a separate exercise and is deliberately not attempted here.

## 6 · Evidence assessment

Three evidence layers were scored separately, and never blended:

1. **Factual (Type A)** — AAI facts, sourced only from `airportFacts.ts`. Strong: terminal allocation, West MLCP pickup, PRM exception. These are now consistent across the corpus after the P0/P1 correction sprint.
2. **Operational (Type B)** — first-party City Cabs procedure: driver contact before pickup, name-board on request, scoped flight monitoring, scoped 24/7 availability, neutral airport-charge disclosure. Present but thin as *extractable* passages.
3. **Customer (Type C)** — 4.8 / 5 across 76 Google reviews, sitewide only. There is no airport-specific review evidence, and none may be manufactured. This is the single largest structural evidence gap for AI recommendation and cannot be closed by content work alone.

## 7 · Entity and authority

`/airport-transfers` participates in the shared LocalBusiness/TaxiService graph via `src/lib/gbpLocalBusiness.ts` with a canonical `@id`, and the airport entity itself is referenced factually. The authority weakness is not schema — it is that the page cites its airport facts implicitly rather than attributing them to the airport authority, so an assistant answering a terminal question has no reason to prefer this page over the airport authority page it is paraphrasing.

## 8 · Retrieval and extractability

5 of the core 30 fail on extractability alone: the correct answer exists in the page text but is not carried by a heading and does not open the relevant section. For AI retrieval this is functionally identical to not having the answer, and it is the cheapest class of fix in the whole audit because no new facts are needed.

## 9 · Gap classification

| Gap type | Core prompts |
|---|---|
| A · content gap | 21 |
| B · evidence gap | 0 |
| C · entity/authority gap | 0 |
| D · retrieval/extractability gap | 5 |
| E · no gap | 4 |

Gap C is recorded once at corpus level (section 7) rather than per prompt, because it is a property of how the hub attributes airport facts, not of any individual question.

## 10 · Competitor retrieval advantages

Drawn only from competitor observations already captured in `audits/ai-recommendation-trust-v2026/26-competitor-vs-authority-gap.md`, `audits/core-service-search-audit-v1.0/12-competitor-gap-analysis.md` and `audits/reverse-route-ai-search-engineering-v1.0/11-competitive-gap.md`. No competitor content is reproduced.

| Competitor | Specific retrieval advantage | Where it beats us |
|---|---|---|
| AAI Chennai Airport | Recognised authority for terminal and pickup facts; assistants default to it for wayfinding | C03 terminal identification |
| MakeMyTrip / Goibibo Cabs | Machine-readable vehicle-wise price tables in Product markup | C04 fare discovery, C12 vehicle choice |
| Savaari / Gozo | Inline fare calculator plus explicit cancellation window text that extracts cleanly | C13 booking mechanics, C09 reliability |
| QuickRide / forum threads | First-person accounts of overcharging and what a fair fare looks like | C05 overcharging avoidance |
| Uber / Ola | Brand-level default answer for "app cab from the airport" comparisons | C14 comparison |
| JustDial / Google Maps | Volume of local reviews attached to the airport entity | C18 trust, C06 distance |

The pattern is consistent: competitors do not have better airport knowledge, they have more extractable presentation of ordinary facts, plus review volume attached to the right entity.

## 11 · Priority backlog

P0 (not answerable today): 21 · P1 (buried answer): 6 · P2 (answerable, refine): 3

- **P0 AP-01** — airport taxi chennai → /airport-transfers. A — content gap. Missing: west mlcp, driver.
- **P0 AP-02** — tambaram railway station to airport → /chennai/tambaram. A — content gap. Missing: departure, terminal.
- **P0 AP-03** — chennai airport cab pickup point → /airport-transfers. A — content gap. Missing: terminal 1, terminal 2, terminal 4.
- **P0 AP-05** — velachery to airport distance → /chennai/velachery. A — content gap. Missing: km, minutes.
- **P0 AP-07** — sullurpeta to chennai airport cab for a 6 am flight → /chennai-airport-drop-taxi. A — content gap. Missing: early morning, advance.
- **P0 AP-12** — wheelchair pickup chennai airport → /airport-transfers. A — content gap. Missing: prm, senior, kerb.
- **P0 AP-13** — airport pickup driver chennai chennai airport international arrivals with waiting → /airport-transfers. A — content gap. Missing: verified driver, driver, safe.
- **P0 AP-14** — pallikaranai to airport distance → /chennai/pallikaranai. A — content gap. Missing: km, minutes.
- **P0 AP-16** — chromepet to airport distance → /chennai/chromepet. A — content gap. Missing: km, minutes.
- **P0 AP-17** — chennai airport to pondicherry distance → /travel-guide. A — content gap. Missing: km, minutes.
- **P0 AP-18** — sholinganallur to airport → /chennai/sholinganallur. A — content gap. Missing: departure, terminal.
- **P0 AP-19** — thiruvanmiyur to airport distance → /chennai/thiruvanmiyur. A — content gap. Missing: km, minutes.
- **P0 AP-20** — chennai airport to thiruvanmiyur distance → /chennai/thiruvanmiyur. A — content gap. Missing: km, minutes.
- **P0 AP-21** — perungudi to airport distance → /chennai/perungudi. A — content gap. Missing: km, minutes.
- **P0 AP-22** — kk nagar to airport distance → /chennai/kk-nagar. A — content gap. Missing: km, minutes.

## 12 · Verdict

`/airport-transfers` **is** the correct primary airport authority page and is factually ready to be one: after the P0/P1 correction sprint its terminal, pickup, charge and monitoring statements are consistent with `airportFacts.ts`. It is **not yet** retrieval-ready, because 27 of the core 30 intents cannot be answered from it in an extractable form. The remedy is presentation and evidence attribution on the existing URL, not new pages.

### URLs that should NOT be created

- No per-terminal URLs (`/chennai-airport-terminal-1-taxi` and equivalents) — terminal disambiguation belongs in one passage on `/airport-transfers`.
- No per-time-band URLs (`/midnight-airport-taxi-chennai`, `/early-morning-airport-cab-chennai`) — these are sections, not pages, and would cannibalise the hub.
- No `/chennai-airport-taxi-fare` split from `/airport-transfers` or `/tariff` — the cannibalisation map already shows those two competing.
- No airport-specific review or testimonial page — there is no airport-specific customer evidence to publish.
- No locality × airport matrix pages beyond the existing `/chennai/<locality>` set, which already own the distance intent.

## 13 · Unrelated runtime issue

A preview runtime error was reported during this audit window: `Uncaught TypeError: Failed to fetch dynamically imported module: .../src/components/HeroBookingPanel.tsx`.

Classification: **stale dev-server chunk, not a build or code fault.** The production build completed successfully, the prerender coverage guard passed, and `HeroBookingPanel` is emitted as a normal lazy chunk in `dist/`. The error is the Vite dev server serving a module URL that no longer exists after a rebuild, which resolves on reload. `HeroBookingPanel.tsx` was not modified; any change there requires its own approved task.

No production file was modified by this audit.
