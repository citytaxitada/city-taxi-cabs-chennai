# Core-Service Analysis

Scope: §4 CORE + §11 core-area test (Chennai, MAA Airport, Gummidipoondi, Sri City, Tada, Sullurpeta).

## Observed

| Query | Cited | Mentioned | Retrieved sources (domains) | Classification |
|---|---|---|---|---|
| cab service in Gummidipoondi | NO | NO | hjcabs, taxi.in, fasttrackcalltaxi, uber, easemytrip, makemytrip | COMPETITOR-DOMINANT |
| cab service in Tada | NO | NO | uber, taxi.in, **citytaxi.co.in**, savaari, easemytrip | COMPETITOR-DOMINANT |
| cab service in Sullurpeta | NO | NO | hjcabs, uber, goibibo, savaari, makemytrip, wticabs, cabbazar, justdial | COMPETITOR-DOMINANT |
| cab service in Sri City | NO | NO | taxi.in, ueniweb, **citytaxi.co.in**, getmecab, gozocabs, ssdroptaxi | COMPETITOR-DOMINANT |
| cabs in Chennai | NO | NO | uber, google, quora, redtaxi, savaari, wticabs, makemytrip, hjcabs, justdial, poolit | COMPETITOR-DOMINANT |
| chennai airport taxi service (entity probe, MAA) | NO | NO | savaari, wticabs, quickride, sixt, justdial | COMPETITOR-DOMINANT |

Core-area recognition, observed: **Chennai NO · MAA Airport NO · Gummidipoondi NO · Sri City NO (own domain) · Tada NO (own domain) · Sullurpeta NO**. In this run, `cabschennai.in` was recognised for none of the six core areas on core-service phrasing.

## Notable observation — sibling brand retrieved instead

For **Tada** and **Sri City** the grounding set contained `citytaxi.co.in` (the secondary City Taxi brand registered in `src/data/officialProfiles.ts`), while `cabschennai.in` was absent. `citytaxi.co.in` also appeared for the Gummidipoondi → Chennai reverse query. Observed fact: the sibling brand is retrievable for corridor terms where the primary domain is not.

## Verified first-party state (read-only)

All relevant canonical surfaces return HTTP 200 on the live site: `/`, `/chennai-to-gummidipoondi-taxi`, `/gummidipoondi-to-chennai-taxi`, `/sri-city`, `/sri-city-to-chennai-taxi`, `/chennai/ponneri`, `/airport-transfers`. `robots.txt` permits search and AI crawlers on these paths. Absence from the answers is therefore **not** explained by a missing or blocked page.

## Inference (clearly separated from observation)

Plausible, not confirmed: for generic "cab service in X" intents Gemini's retrieval set is saturated by national aggregators and ride-hailing brands that hold far more third-party reference mass. Nothing in the returned metadata states why any source was chosen; no proprietary ranking factor is claimed here.
