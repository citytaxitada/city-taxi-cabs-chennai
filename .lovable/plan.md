# AI Recommendation & Trust Audit v2026 — Final

## North-star framing

> This audit is no longer intended to improve rankings alone. Its primary objective is to increase the probability that AI assistants recommend City Cabs Chennai when users seek transportation solutions. Every finding is evaluated in terms of its impact on **recommendation confidence, business trust, operational credibility, and conversion potential** — not merely search visibility. Findings prioritize measurable business outcomes over technical perfection.

Pure audit + reporting engagement. No code, schema, or content changes. Additive, evidence-based repair plan only. Intended to be the **last** broad audit — subsequent work becomes continuous governance driven by AI referral data and operational change.

---

## Methodology pipeline

The audit follows the same reasoning pipeline an AI assistant uses when deciding whether to recommend a site:

```text
Inventory
   ↓
Technical Health
   ↓
Entity Graph
   ↓
Knowledge Graph
   ↓
Evidence Audit
   ↓
Trust Audit
   ↓
Conversation Audit
   ↓
Prompt Simulation (~500 prompts)
   ↓
Recommendation Simulation (6 AI assistants)
   ↓
Business Reality Audit
   ↓
Competitor + Official-Authority Benchmark
   ↓
Repair Plan (Top-100 ROI + Top-25 Business Growth)
```

Tooling: `rg`, existing `scripts/audit-*.mjs`, Playwright for competitor / authority snapshots, `websearch--web_search`, `semrush--*` (competitor discovery only). All static — parses `dist/**/index.html` and TypeScript registries; no runtime probes to production.

---

## Extended scoring rubric (per URL)


| Dimension                                                                                | Levels / measure                                                      |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **AI Recommendation Confidence**                                                         | Very High / High / Medium / Low / Very Low                            |
| **AI Trust**                                                                             | 0–100                                                                 |
| **Citation Readiness** — ChatGPT / Gemini / Perplexity / AI Overviews / Claude / Copilot | quotable Y/N per surface                                              |
| **Answer Extraction Quality** — 50w / 100w / 200w                                        | Excellent / Good / Average / Poor                                     |
| **AI Hallucination Risk**                                                                | Low / Medium / High + reason codes                                    |
| **Evidence Density**                                                                     | count of operational facts                                            |
| **Knowledge Freshness**                                                                  | topic-specific staleness (airport, temple, corporate, tourism, roads) |
| **Booking Intent Confidence**                                                            | 12 intents × per-URL                                                  |
| **Operational Authority**                                                                | 9 SOPs                                                                |
| **Entity Strength**                                                                      | 18 entity classes × Weak/Med/Strong/Authority                         |
| **Real Business Evidence**                                                               | reviews, corporate, repeat, years, fleet                              |
| **Commercial Trust**                                                                     | 12 signals                                                            |
| **Conversation Readiness**                                                               | multi-constraint natural prompts                                      |
| **Business Reality**                                                                     | promise vs operational evidence                                       |
| **Composite**                                                                            | Overall /100                                                          |


### North-star: **AI Business Impact Score** (replaces AI Authority Score)

```text
30% Recommendation Confidence
20% Trust
15% Citation Readiness
15% Conversion
10% Operational Authority
10% Real AI Referrals
```

---

## Deliverables (audits/ai-recommendation-trust-v2026/)

### Core scorecards


| #   | File                          | Content                                                                            |
| --- | ----------------------------- | ---------------------------------------------------------------------------------- |
| 01  | executive-summary.md          | Stage thesis, top wins, top gaps, current AI Business Impact Score with sub-scores |
| 02  | ai-scorecard.csv              | Per-URL full rubric                                                                |
| 03  | recommendation-confidence.csv | Very High → Very Low with reason codes                                             |
| 04  | booking-intent-confidence.csv | URL × 12 booking intents                                                           |
| 05  | evidence-density.csv          | Operational fact counts + missing categories                                       |
| 06  | operational-authority.csv     | 9 SOPs × URL coverage                                                              |
| 07  | hallucination-risk.csv        | High / Med / Low + reason codes                                                    |
| 08  | citation-readiness.csv        | 6-surface quotability matrix                                                       |
| 09  | knowledge-gaps.csv            | Specific unanswered questions per cluster                                          |


### Prompt & conversation

| 10 | prompt-coverage.csv | ~500 prompts × best URL × answer quality × gap |
| 11 | conversation-readiness.md | Multi-constraint natural prompts + best-answer audit |

### Structure

| 12 | entity-strength.csv | 18 entity classes × strength tier |
| 13 | commercial-trust.csv | 12 commercial-trust signals × visibility |
| 14 | real-business-evidence.md | Reviews, corporate, repeat, fleet, years (privacy-safe) |

### Content classification

| 15 | weak-pages.csv | Composite <60 |
| 16 | authority-pages.csv | Composite ≥85, likely-cited pages + WHY analysis |
| 17 | future-authority-candidates.csv | Should become hubs + what to add |
| 18 | never-authority.csv | Must remain supporting / thin / redirect |
| 19 | thin-and-duplicate.csv | <400 words or shingle ≥0.75 |

### Coverage gaps

| 20 | service-gaps.csv | Missing service coverage |
| 21 | geographic-gaps.csv | Districts × localities × industrial × SEZ × universities × pilgrimage × hospitals |
| 22 | entity-gaps.csv | Orphan @id, missing sameAs, missing Brand/Offer/Route |
| 23 | schema-enhancements.csv | Additive schema per URL |
| 24 | internal-link-gaps.csv | Hub↔spoke matrix |
| 25 | conversion-gaps.csv | CTA / WhatsApp / call / corporate enquiry per template |

### Benchmark & attribution

| 26 | competitor-vs-authority-gap.md | 7 competitors + 5 official authority sites (Chennai Airport, TN Tourism, Puducherry Tourism, IRCTC, TN Transport Dept) × 5 anchor intents |
| 27 | ai-referral-attribution-plan.md | CRM fields, lead-source tracking, monthly AI report, AI conversion rate, revenue-from-AI |

### Roadmaps

| 28 | top-100-roi-backlog.md | Ranked by business impact × effort × recommendation lift |
| 29 | phase4-plan.md | Batched execution, gates, success metrics |
| 30 | final-ai-business-impact-score.md | Composite /100 with all sub-scores; before/after target |

### Six new sections (per your additions)

| 31 | business-reality.csv | URL × Promise × Operational Evidence × Confidence × Risk |
| 32 | knowledge-freshness.csv | Topic-specific staleness (airport terminals/parking/pickup, temple timings/dress, SEZ, tourism, NH roads) |
| 33 | answer-extraction.csv | 50w / 100w / 200w extraction quality per URL: Excellent / Good / Average / Poor |
| 34 | trust-graph.md | Org → GST → Official Profiles → Reviews → Editorial → Booking → Driver → Airport SOP → Privacy → Corporate — can AI follow it? |
| 35 | recommendation-simulation.md | 6 AI assistants (ChatGPT, Gemini, Claude, Perplexity, Copilot, Google AI Overviews) × anchor prompts × "would this site be recommended? why / why not?" |
| 36 | business-growth-roadmap.md | Top-25 improvements that actually generate bookings (corporate, airport, industrial, pilgrimage, reviews, pricing, support, tracking) |

---

## Prompt bank (~500)

Buckets: booking intents (150), conversational multi-constraint (100), airport edge cases (50), corporate/industrial (50), pilgrimage/tourism (50), medical/wedding/senior/women/foreign-tourist (50), pricing & policy (50). Each prompt → best URL → answer quality → recommendation-confidence delta if fixed.

Samples:

- *"I'm landing at MAA T4 at 01:30 with two adults, one infant, four 23kg bags — best cab and price?"*
- *"Monthly employee transport Guduvancheri ↔ Sri City, 20 seats, 6 days a week."*
- *"Innova Crysta Chennai Airport → Tirumala darshan same day, senior citizens, wheelchair pickup."*

## Recommendation simulation (file 35)

For each of 20 anchor prompts, produce a matrix: assistant × recommend Y/N × primary reason × missing evidence. Grounded in the observable page corpus, not speculative — every "no" cites the specific gap.

## Competitor + authority benchmark (file 26)


| Competitors                                                                       | Official authority sources                                                                   |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Savaari, Gozo, Bharat Taxi, TaxiBazaar, Macro Taxi, Cabs Chennai, MakeMyTrip Cabs | Chennai Airport (aai.aero), Tamil Nadu Tourism, Puducherry Tourism, IRCTC, TN Transport Dept |


Diff on evidence density, operational depth, structured data, citation-readiness for 5 anchor intents.

---

## Mandatory analyst tasks

- Identify pages already likely generating AI recommendations (file 16) with evidence markers **and** explain **why** those pages perform.
- Nominate future authority hubs (file 17) and pages that must never become hubs (file 18).
- Estimate current AI Business Impact Score with each weighted sub-score (file 30).
- Deliver Top-100 ROI backlog (file 28) and Top-25 Business Growth roadmap (file 36).

## Constraints

- **Zero code / schema / content changes.**
- **Additive bias** — removals require explicit evidence.
- **Evidence-based** — every finding cites URL + snippet + registry ref.
- **Privacy-safe** — real-business-evidence never exposes customer PII; aggregates only.

---

## What I still need from you before I start

1. **AI-referral signal** — any confirmed ChatGPT / Gemini booking references, dates, or landing URLs? Even 3–5 cases sharpen file 16 ("why these pages get cited") and calibrate the 10% Real AI Referrals sub-score.
2. **Depth vs breadth** — full audit across all ~450 URLs (thorough, longer) OR Tier-1 money pages + statistically sampled localities/districts (faster, still defensible)? Default recommendation: sampled.
3. **Confidential data policy** — may I reference real GST/permit numbers and named corporate clients in the reports, or keep everything anonymized?  
  
**AI referral signal**
  - Confirmed ChatGPT referral resulting in an ongoing corporate customer (15+ completed trips and continuing).
  - Confirmed Gemini referral resulting in a booking.
  - Additional repeat bookings from the same AI-discovered customer (Pondicherry return trip and 2-day local rental).
  - These should be documented as **anonymized business evidence** (no customer names or identifying information).
4. **Depth vs breadth**
  - **Choose the full audit across all ~450 URLs.**
  - At this stage of your project, you've invested heavily in locality, district, and route coverage. Sampling could miss systemic issues or outstanding authority opportunities.
5. **Confidential data policy**
  - Use real GST, registrations, and licences where they are already public and intended for customer trust.
  - Keep corporate client identities anonymized unless you have explicit permission to publish their names or logos.

### One final recommendation

When this audit is complete, **do not immediately implement all 100 recommendations**.

Instead:

1. Complete the audit.
2. Review the findings manually.
3. Prioritize the top 20–30 highest-impact, lowest-risk improvements.
4. Implement them in controlled batches with validation between each batch.

That approach minimizes regressions and lets you measure the business impact of each set of changes.