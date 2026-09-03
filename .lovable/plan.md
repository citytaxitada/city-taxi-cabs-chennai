# Fare Authority Reconciliation Matrix v1.0 — Decision Deliverable

**Implementation is frozen. No implementation until fare authority is approved.**
Nothing in `pricing.ts`, `allRoutes.ts`, `canonicalFacts.ts` or the prerender layer will be
touched until you sign off the Final decision column below. No number is published, changed
or "silently chosen" here.

## How to read the table

- **Advertised** = `src/data/allRoutes.ts` `sedanFare.min` — the number customers see today on
  the route grid, route pages and prerendered titles/descriptions.
- **Engine** = what `src/lib/pricing.ts` computes for that distance
  (one-way sedan: `max(km, 130) × ₹15 + ₹500 bata + ₹150 margin`).
- **Status** = current label in `src/data/canonicalFacts.ts`. `PUBLISHED` = owner-pinned.
  `ESTIMATED` = derived from the engine.
- **Δ** = Advertised − Engine.
- **Decision** = yours. One of `PUBLISHED` (advertised number is the truth → pin it),
  `ENGINE` (engine number becomes the published truth → advertised copy is retired), or
  `ESTIMATED` (keep the engine number but label it "from ₹X, calculated" everywhere).

Distances need no decision: canonical and advertised agree on all 49 routes (0 drift).

## Section 1 — Owner-locked (no action, already consistent)

| Route | Distance | Advertised | Engine | Status | Decision |
|---|---|---|---|---|---|
| Chennai → Pondicherry | 150 km | ₹3,200 | ₹2,600 | **PUBLISHED** (23 Aug 2026, all-inclusive) | LOCKED |
| MAA Airport → Sri City | 90 km | — | — | **PUBLISHED** ₹3,000 / ₹4,500 / ₹5,500 | LOCKED |

## Section 2 — The 47 open routes

Group A — advertised is **below** the engine (advertising a loss-making fare, or the engine's
130 km minimum is wrong for short hops). These are the highest-risk rows.

| Route | km | Advertised | Engine | Δ | Decision |
|---|---|---|---|---|---|
| Sriperumbudur | 45 | ₹1,500 | ₹2,600 | −1,100 | ☐ |
| Gummidipoondi | 60 | ₹1,800 | ₹2,600 | −800 | ☐ |
| Mahabalipuram | 60 | ₹1,800 | ₹2,600 | −800 | ☐ |
| Arakkonam | 70 | ₹1,800 | ₹2,600 | −800 | ☐ |
| Tiruttani | 85 | ₹2,000 | ₹2,600 | −600 | ☐ |
| Kanchipuram | 75 | ₹2,200 | ₹2,600 | −400 | ☐ |
| Tindivanam | 130 | ₹2,400 | ₹2,600 | −200 | ☐ |
| Vellore | 140 | ₹2,500 | ₹2,750 | −250 | ☐ |
| Cuddalore | 190 | ₹3,400 | ₹3,500 | −100 | ☐ |
| Thiruvannamalai | 200 | ₹3,600 | ₹3,650 | −50 | ☐ |
| Villupuram | 160 | ₹2,900 | ₹3,050 | −150 | ☐ |
| Hosur | 305 | ₹5,200 | ₹5,225 | −25 | ☐ |

Everything at or under 130 km hits the engine's ₹2,600 floor
(`minBillableKm: 130`). If the short-hop advertised fares are correct, the real fix is the
minimum-billable rule, not the route fares — that is a `pricing.ts` change and stays frozen
until you say so.

Group B — advertised is **above** the engine (engine under-prices; advertised likely the real
rate card).

| Route | km | Advertised | Engine | Δ | Decision |
|---|---|---|---|---|---|
| Sullurupeta | 80 | ₹3,200 | ₹2,600 | +600 | ☐ |
| Tada | 85 | ₹3,000 | ₹2,600 | +400 | ☐ |
| Sri City (city origin) | 90 | ₹3,000 | ₹2,600 | +400 | ☐ |
| Tirupati | 135 | ₹3,500 | ₹2,675 | +825 | ☐ |
| Auroville | 160 | ₹3,200 | ₹3,050 | +150 | ☐ |
| Nellore | 180 | ₹4,000 | ₹3,350 | +650 | ☐ |
| Yelagiri | 230 | ₹4,200 | ₹4,100 | +100 | ☐ |
| Chidambaram | 245 | ₹4,400 | ₹4,325 | +75 | ☐ |
| Krishnagiri | 270 | ₹4,900 | ₹4,700 | +200 | ☐ |
| Kumbakonam | 290 | ₹5,200 | ₹5,000 | +200 | ☐ |
| Karaikal | 290 | ₹5,200 | ₹5,000 | +200 | ☐ |
| Dharmapuri | 300 | ₹5,400 | ₹5,150 | +250 | ☐ |
| Nagapattinam | 320 | ₹5,600 | ₹5,450 | +150 | ☐ |
| Trichy | 330 | ₹5,800 | ₹5,600 | +200 | ☐ |
| Thanjavur | 340 | ₹6,000 | ₹5,750 | +250 | ☐ |
| Salem | 340 | ₹6,000 | ₹5,750 | +250 | ☐ |
| Bangalore | 350 | ₹6,500 | ₹5,900 | +600 | ☐ |
| Yercaud | 365 | ₹6,500 | ₹6,125 | +375 | ☐ |
| Pudukkottai | 365 | ₹6,500 | ₹6,125 | +375 | ☐ |
| Karur | 380 | ₹6,800 | ₹6,350 | +450 | ☐ |
| Namakkal | 380 | ₹6,800 | ₹6,350 | +450 | ☐ |
| Dindigul | 395 | ₹7,100 | ₹6,575 | +525 | ☐ |
| Vijayawada | 400 | ₹7,200 | ₹6,650 | +550 | ☐ |
| Erode | 405 | ₹7,300 | ₹6,725 | +575 | ☐ |
| Sivagangai | 430 | ₹7,800 | ₹7,100 | +700 | ☐ |
| Madurai | 460 | ₹8,500 | ₹7,550 | +950 | ☐ |
| Kodaikanal | 465 | ₹8,500 | ₹7,625 | +875 | ☐ |
| Mysore | 480 | ₹8,800 | ₹7,850 | +950 | ☐ |
| Coimbatore | 510 | ₹9,000 | ₹8,300 | +700 | ☐ |
| Theni | 510 | ₹9,200 | ₹8,300 | +900 | ☐ |
| Ooty | 560 | ₹10,000 | ₹9,050 | +950 | ☐ |
| Rameswaram | 580 | ₹10,500 | ₹9,350 | +1,150 | ☐ |
| Tuticorin | 600 | ₹11,000 | ₹9,650 | +1,350 | ☐ |
| Tirunelveli | 620 | ₹11,500 | ₹9,950 | +1,550 | ☐ |
| Hyderabad | 630 | ₹11,500 | ₹10,100 | +1,400 | ☐ |
| Kanyakumari | 700 | ₹12,500 | ₹11,150 | +1,350 | ☐ |

Group B has a clean pattern: the advertised fares track roughly the engine plus an
inter-state/long-distance uplift. A single decision — "advertised is the published rate card
for all Group B routes" — would resolve 35 rows at once.

## Section 3 — The 7 fare-from-* pages (three-way conflict)

Prerendered meta uses a **retired ₹14/km card** that exists nowhere in `pricing.ts`. The
hydrated page derives correctly from the engine. Distances also differ.

| Page | Prerender (stale) | Hydrated (engine) | Canonical km | Decision |
|---|---|---|---|---|
| /fare-from-chennai-to-bangalore | ₹4,900 / 6,300 / 7,000 | ₹5,900 / 8,520 / 10,520 | 350 | ☐ |
| /fare-from-chennai-to-pondicherry | ₹2,240 / 2,880 / 3,200 · 160 km | ₹2,900 / 4,120 / 5,120 · 150 km | 150 (pinned ₹3,200) | ☐ |
| /fare-from-chennai-to-tirupati | ₹1,960 / 2,520 / 2,800 · 140 km | ₹2,750 / 3,900 / 4,850 | 135 | ☐ |
| /fare-from-chennai-to-vellore | ₹2,030 / 2,610 / 2,900 · 145 km | ₹2,830 / 4,010 / 4,990 | 140 | ☐ |
| /fare-from-chennai-to-coimbatore | ₹7,140 / 9,180 / 10,200 | ₹8,300 / 12,040 / 14,840 | 510 | ☐ |
| /fare-from-chennai-to-madurai | ₹6,440 / 8,280 / 9,200 | ₹7,550 / 10,940 / 13,490 | 460 | ☐ |
| /fare-from-chennai-to-trichy | ₹4,620 / 5,940 / 6,600 | ₹5,600 / 8,080 / 9,980 | 330 | ☐ |

Recommended (subject to your approval): mark all 7 prerender blocks **REMOVE/REPAIR** — they
are demonstrably a retired rate card, and the hydrated page already contradicts them on every
line. Note the Pondicherry fare page also contradicts the owner-pinned ₹3,200.

## Section 4 — Kanchipuram (four-way)

| Surface | Value |
|---|---|
| Prerender title/meta/intro | ₹1,400 sedan · ₹2,100 SUV · ₹2,400 Innova · 75 km · airport leg 65 km / ₹1,800 |
| `allRoutes.ts` (site + grid) | ₹2,200 sedan · ₹2,700 SUV |
| Engine / canonical | ₹2,600 (ESTIMATED) |
| Hydrated title | "Chennai Airport to Kanchipuram Cab \| One-Way Taxi Service" (no fare) |

Three separate decisions: ☐ the sedan fare, ☐ the temple-day package ₹3,500 / ₹5,200,
☐ whether the airport→Kanchipuram leg (65 km / ₹1,800) becomes a canonical airport record.

## Section 5 — Two defects that need no commercial decision

1. `CHENNAI_AIRPORT_PONDICHERRY` derives **₹2,300** because `AIRPORT_SLABS` stops at a
   120 km band, so a 150 km airport leg falls into the top slab and prices below the
   ₹3,200 city route. This is a slab-coverage gap, not a pricing decision. Flagged, untouched.
2. Reverse routes and destination→airport legs have **no canonical record at all**
   (e.g. Sri City ₹3,000 to Chennai vs ₹3,200 to MAA lives only in
   `reverseRouteContent.ts`). They must not be auto-derived from the forward direction.

## What happens after you approve

1. Owner-locked rows stay untouched.
2. Every `PUBLISHED` decision is written into `canonicalFacts.ts` `PUBLISHED_PINS` with your
   confirmation date and evidence note.
3. Every `ESTIMATED` route is labelled as a calculated estimate on all public surfaces.
4. Every `REMOVE/REPAIR` value is deleted from the prerender layer.
5. Only then the architecture lands:
   `pricing.ts → canonicalFacts.ts → commercialCopy.ts → prerender / FAQ / JSON-LD`,
   removing the prerender layer's independent commercial authority.
6. Validation: 103/103 tests, `audit-commercial-facts.mjs` (incl. `STRICT=1`),
   pricing/regional/schema audits, prerender-vs-hydrated parity, FAQ ↔ JSON-LD parity,
   production build, perf budget before/after, zero unexpected drift.

`roadmap.md` gets two entries at implementation time: "Fare authority decision (blocked on
owner)" and "commercialCopy consolidation (blocked on the former)".

## Answer to your question

Yes — the matrix first is the right sequence, and no, I will not pick between ₹2,600 and
₹1,800. The fastest path is three ticks: **Group A short hops** (one rule), **Group B**
(one rule: advertised = published rate card), **the 7 fare pages + Kanchipuram** (retire).
