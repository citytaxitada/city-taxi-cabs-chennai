# Chennai Airport Fact Register & Verification Audit v1.0 (audit-only)

Build a dedicated, evidence-classified register of every Chennai Airport (MAA) claim in the project. No production source, copy, page, URL, schema or SEO asset is touched.

## Why a new pass is needed

The existing `audits/fact-register-v1.0/06-airport-facts.md` already surfaces 72 airport claims, but it is keyword-derived and shallow: nearly every operational claim lands as `AMBIGUOUS (LOW)`, it does not separate AAI rules from City Cabs procedure from commercial policy, and it has no per-occurrence register. Repository scanning also shows real conflicts worth pinning down — terminal wording varies between files (for example `reverseRouteContent.ts` describes "Terminal 1 (Domestic), Terminal 2 (Arrivals), Terminal 4 (International Departures)" while `ChennaiAirportDropTaxi.tsx` says "T1 international, T4 domestic, T2 new domestic"), and charge wording ranges from "airport entry fee ₹185 (we handle this)" to "Airport Parking/Toll Plaza fee if any will be charged extra".

## Scope of the scan

`src/`, `public/` (incl. `llms.txt`, sitemaps, `offline.html`), `index.html`, `scripts/`, `supabase/functions/` descriptive strings, and `dist/` HTML if a build output exists. Keyword plus semantic matching over the full airport vocabulary listed in the brief (MAA, Meenambakkam, terminals, pickup point/zone/bay/MLCP, entry & parking fees, waiting, name board, flight tracking, permits, prepaid taxi, arrival/departure procedure, and every airport-to-X route).

Generated tailwind/token JSON and lockfiles are excluded so numeric noise like `#be185d` never enters the register.

## What gets produced

New audit-only script `scripts/audit-airport-facts.mjs` (never wired into the build), emitting into `audits/fact-register-v1.0/`:

- `11-airport-fact-register.csv` — one row per distinct claim with all 20 required columns (Claim ID, Claim, Category, Exact wording, Source file, Line/location, URL, Entity, Fact type, Value, Unit, Effective date, Authority tier, Evidence, Verification status, Confidence, Operational scope, Customer-facing impact, Recommended action, Notes)
- `11-airport-critical-facts.md`
- `11-airport-verified-facts.md`
- `11-airport-ambiguous-facts.md`
- `11-airport-pricing-and-charges.md`
- `11-airport-pickup-and-terminal-facts.md`
- `11-airport-city-cabs-operations.md`
- `11-airport-customer-evidence.md`
- `11-airport-correction-queue.md`
- `11-airport-final-report.md`

## Classification model

Every claim is tagged with one category (`OFFICIAL_AIRPORT_FACT`, `CITY_CABS_OPERATIONAL_FACT`, `CITY_CABS_PRICING_POLICY`, `CUSTOMER_EVIDENCE`, `MARKETING_CLAIM`, `UNSUPPORTED`, `AMBIGUOUS`, `OUTDATED`, `CONTRADICTED`), a confidence level, an authority tier (1–5), and a truth-type letter that is never merged:

```text
A = official airport rule (AAI / MAA notice)
B = City Cabs operating procedure
C = customer-facing commercial policy (inclusion / exclusion / surcharge)
```

Competitor and generic web content is recorded as research input only, never as evidence.

## Verification work

- Terminal numbering, domestic/international allocation and current pickup arrangements are checked against the most recent authoritative AAI/MAA sources reachable this turn. Where sources disagree because of a transition, both statements plus their publication dates are recorded and the apparently current one is marked as such — no silent selection.
- Charges (₹185 entry fee, parking, toll plaza, "we handle this", "charged extra") are each broken down into amount, unit, levying body, applicability, whether City Cabs pays it, whether it is passed through, and whether it is inside the quoted fare. Anything the source does not clearly identify stays `AMBIGUOUS`.
- Flight monitoring is scored against the approved narrow scope ("flight monitoring for applicable airport bookings" via Google/FlightRadar) and any page that implies automatic, guaranteed or universal real-time tracking is flagged.
- "24/7" wording is scored against "pre-booked trips serviced 24/7, subject to booking confirmation".
- Fare claims are cross-checked against the internal pricing engine (`src/lib/pricing.ts`, `src/data/fareDestinations.ts`) and the Tariff page; distinct fare models are kept separate, never merged.
- Customer evidence uses only the genuine GBP baseline (4.8/5, 76 Google reviews) and marks each review topic as airport-specific or general. No AggregateRating, no first-party Review schema is proposed.
- Historical operational evidence reuses the already-audited 2022 figures (2,271 defensible trips, 986 airport-related) strictly as internal evidence, with no extrapolation and no recommendation to publish 43.4% as a standing share.

## Prioritisation and correction queue

Every flagged claim gets P0 (wrong fee, wrong terminal, wrong pickup location, compliance risk, anything that could send a customer to the wrong place), P1 (fare inclusions/exclusions, waiting, parking, flight monitoring, booking promises) or P2 (descriptive content), plus one recommended action from KEEP / VERIFY EXTERNALLY / VERIFY INTERNALLY / REWRITE LATER / REMOVE LATER / SCOPE MORE NARROWLY / MOVE TO A DIFFERENT PAGE / DO NOT USE AS PUBLIC FACT. Nothing is implemented in this phase.

## Final report contents

Totals by category and verification status, top 20 highest-risk airport claims, pages with the highest concentration of risky airport statements, the exact (unimplemented) changes recommended for `/airport-transfers`, facts that must not currently be published, remaining evidence needed from City Cabs, and a readiness verdict for the next GEO/AIO phase.

## Explicitly out of scope

No new pages (a new URL is proposed only if a genuinely distinct intent demands separate ownership, and only as a recommendation), no copy edits, no schema or metadata changes, no changes to `businessFacts` / `eeatFacts` / navigation / internal linking / sitemaps.
