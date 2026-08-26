# Local-Intent Analysis

Scope: §4 LOCAL + §13 wording test.

## Observed

| Query | Cited | Sources | Classification |
|---|---|---|---|
| cabs in Ponneri | NO | hjcabs, fasttrackcalltaxi, wticabs, hurryupcabs, goibibo, uber | COMPETITOR-DOMINANT |
| taxi near me Ponneri | NO | wticabs, hjcabs, easemytrip, uber, goibibo, 24cabservice | COMPETITOR-DOMINANT |
| cab service in Ponneri (variant) | NO | uber, hjcabs, wticabs, hurryupcabs, fasttrackcalltaxi, goibibo, makemytrip | COMPETITOR-DOMINANT |
| taxi service in Ponneri (variant) | NO | wticabs, hjcabs, fasttrackcalltaxi, hurryupcabs, goibibo, uber | COMPETITOR-DOMINANT |
| cabs in Kavaraipettai | NO | gozocabs, justdial, magicpin | NO-RELEVANT-RESULT |
| cabs in Karanodai | NO | gsquarehousing, justdial | NO-RELEVANT-RESULT |

## Wording test (§13)

Across the four Ponneri phrasings — `cabs in` / `cab service in` / `taxi service in` / `near me` — the retrieved source sets were **near-identical** (same 4–5 operator/aggregator domains, minor reordering). Observed conclusion: for this locality the four intent phrasings do **not** produce materially different retrieval. "near me" added no local-pack-style differentiation in the grounded API surface.

## Village-level terms

`Kavaraipettai` and `Karanodai` returned only 2–3 sources, one of them a housing project and one a directory listing. Observed: at this granularity there is very little indexed, retrievable cab-service content from *anyone* — this is a thin-corpus condition, not a City Cabs-specific exclusion.

## First-party state

`/chennai/ponneri` returns HTTP 200 and is crawlable. Locality pages exist for the tested localities in the Chennai locality template.
