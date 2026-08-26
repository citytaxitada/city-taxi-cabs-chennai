# Reverse-Route Analysis

Scope: §4 REVERSE + §12.

## Observed

| Query | Cited | Mentioned | Sources | Classification |
|---|---|---|---|---|
| Gummidipoondi to Chennai taxi | NO | NO | rome2rio, uber, makemytrip, **citytaxi.co.in**, goibibo, fromto.city, savaari, ssdroptaxi, taxiautofare | COMPETITOR-DOMINANT |
| Tada to Chennai cab | NO | NO | rome2rio, uber, redbus, cabbazar, gozocabs, easemytrip, savaari, taxiautofare | COMPETITOR-DOMINANT |
| Sullurpeta to Chennai taxi | NO | NO | rome2rio, cabbazar, goibibo, easemytrip, makemytrip, blablacar, gozocabs | COMPETITOR-DOMINANT |
| Sri City to Chennai cab | **YES** | NO | cabbazar, gozocabs, rome2rio, **cabschennai.in** (source 4 of 9), sricity.org, savaari, ueniweb, ssdroptaxi | **CITED** |

## Findings

1. The single City Cabs citation in the whole benchmark came from a **reverse** query. Reverse relationships are therefore retrievable independently at least once — the AI did not require a Chennai-origin framing to surface the domain.
2. Citation without attribution: in the Sri City → Chennai answer the `cabschennai.in` URL was used as a grounding source but **City Cabs was never named in the answer body**, and the fare/distance bands quoted (₹1,700 hatchback / ₹1,800–3,000 sedan / ₹2,600 SUV / ₹3,600 Innova; 70.6–106 km) came from aggregator sources, not from the canonical facts layer. The answer's distance range does not match the canonical Chennai ↔ Sri City figure of 90 km, and the fares do not match the canonical Sedan ₹3,000 / SUV ₹4,500 / Crysta ₹5,500 airport-leg band. Recorded as an accuracy observation about the answer, not as a defect in the site's data.
3. The other three reverse corridors returned distance/fare aggregators (`rome2rio`, `taxiautofare`, `fromto.city`) at the top of the source set — the retrieval intent read as *distance/fare lookup*, not *operator selection*.
4. Reverse pages exist and are live (`/gummidipoondi-to-chennai-taxi`, `/sri-city-to-chennai-taxi` both HTTP 200), so page availability is not the differentiator between the cited and non-cited corridors.

## Inference (not confirmed)

Sri City is the corridor with the strongest independent third-party entity anchor in the retrieved set (`sricity.org` appeared alongside the City Cabs domain). A correlation between an authoritative local entity page appearing in the set and the City Cabs domain being retrieved is *possible*; one observation cannot establish it.
