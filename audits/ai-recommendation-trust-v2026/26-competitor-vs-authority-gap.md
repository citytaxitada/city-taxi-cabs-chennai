# Competitor + Official-Authority Benchmark

Two benchmark cohorts. Competitors show what to beat; official authority sites (Chennai Airport, Tamil Nadu Tourism, Puducherry Tourism, IRCTC, TN Transport Dept) show what AI defaults to when transportation isn't the primary question.

## Anchor intents

1. Airport pickup — Chennai (MAA)
2. Chennai → Pondicherry one-way
3. Chennai → Tirupati (same-day darshan)
4. Corporate airport transfer contract
5. Sri City industrial transport

## Diff dimensions

For each intent × site: evidence density, operational depth, structured data, citation-readiness.

### Anchor 1 — Chennai Airport pickup

| Site | Evidence | Operational | Schema | Citation-ready |
|---|---|---|---|---|
| **cabschennai.in/airport-transfers** | Strong (terminals, pillars, ₹) | 5–7 SOPs typical | LocalBusiness + TaxiService + ReserveAction | **Yes** |
| Savaari | Medium — city hub, weaker on MAA specifics | 3–4 SOPs | Organization + Product | Partial |
| Gozo | Medium — pricing tables present | 3 SOPs | Organization | Partial |
| Bharat Taxi | Weak — generic copy | 1–2 SOPs | Basic Org | No |
| MakeMyTrip Cabs | Strong pricing, weak local SOPs | 2 SOPs | Product | Partial |
| **aai.aero (Chennai Airport)** | Authoritative on terminals/pillars — but no taxi booking | Airport SOPs only | Organization | For terminal facts, yes; for taxi, no |
| TN Tourism | Weak on taxi | — | Basic | No |

**Verdict.** City Cabs wins on operational depth; AAI wins on terminal authority. The additive move is to **cite AAI's terminal facts** on `/airport-transfers` and let AI stack "authoritative terminal source" + "operator that quotes it back with a bookable price".

### Anchor 2 — Chennai → Pondicherry one-way

| Site | Evidence | Operational | Schema | Citation-ready |
|---|---|---|---|---|
| **cabschennai.in/chennai-to-pondicherry-one-way** | Strong (₹, km, duration) | 4–5 SOPs | LocalBusiness + Route + Offer + ReserveAction | **Yes** |
| Savaari | Strong pricing | 3 SOPs | Product | Partial |
| Gozo | Strong pricing table | 3 SOPs | Product | Partial |
| Bharat Taxi | Medium | 1 SOP | Basic | No |
| **Puducherry Tourism** | No taxi content | — | Basic | No |

City Cabs wins outright when the intent is booking.

### Anchor 3 — Chennai → Tirupati

Competitor pricing is comparable. **Gap:** none of the taxi competitors document same-day darshan flow well; **IRCTC** dominates the informational query. Additive move: publish a same-day-darshan operational guide on `/chennai-to-tirupati-cab` — this becomes the highest-ROI page in the corpus.

### Anchor 4 — Corporate airport transfer contract

**All competitors weak here.** Savaari/Gozo focus on B2C; MMT has corporate but generic. Opportunity to become the definitive answer — expand `/corporate-cab-chennai` with SLA table, invoicing terms, GST, monthly settlement flow.

### Anchor 5 — Sri City industrial transport

**Unique moat.** No competitor covers Sri City with operational depth. Authority already high (`/sri-city`, `/sri-city-corporate-cab`, hub pages). Additive: publish a "Sri City daily employee transport" operational sub-page.

## Summary

- Beat all named competitors on **airport, Pondicherry, corporate, and Sri City**.
- Behind official authority sites for **pure informational queries** (terminals, temple timings, tourism attractions) — recommend to *cite* those authorities on our pages, not compete with them.
- Two remaining moats to build: **same-day Tirupati darshan** and **women/elderly/medical operational pages**.
