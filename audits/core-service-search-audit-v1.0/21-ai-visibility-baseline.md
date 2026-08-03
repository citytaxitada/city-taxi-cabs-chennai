# 21 · AI Visibility Baseline

Where we appear **today** — distinct from readiness. This is the before-picture that Phase 14 is measured against.

## Method

For each audited page, its highest-impression query is run against each assistant and the outcome recorded as `cited` / `partial` / `not cited` / `competitor cited`, together with the passage that was retrieved. Google AI Overview, Gemini, Bing Copilot, ChatGPT Search and Perplexity expose no programmatic citation API that can be read from this environment, so every cell below is seeded as **Requires Manual Verification** with the exact prompt to run. Nothing here is guessed.

| Path | Head query (GSC) | Impr | AI Overview | Gemini | Copilot | ChatGPT Search | Perplexity |
|---|---|---|---|---|---|---|---|
| `/tariff` | cab fre | 16719 | RMV | RMV | RMV | RMV | RMV |
| `/` | outstation cabs chennai | 13190 | RMV | RMV | RMV | RMV | RMV |
| `/sri-city` | chennai to sri city distance | 4873 | RMV | RMV | RMV | RMV | RMV |
| `/chennai-to-pondicherry-taxi` | chennai to pondicherry cab | 3034 | RMV | RMV | RMV | RMV | RMV |
| `/airport-transfers` | chennai airport taxi | 2702 | RMV | RMV | RMV | RMV | RMV |
| `/chennai-to-bangalore-taxi` | chennai to bangalore cab | 2091 | RMV | RMV | RMV | RMV | RMV |
| `/sullurupeta` | sullurupeta to sricity distance | 1448 | RMV | RMV | RMV | RMV | RMV |
| `/chennai/velachery` | velachery to airport distance | 1368 | RMV | RMV | RMV | RMV | RMV |
| `/contact` | city cabs chennai | 1248 | RMV | RMV | RMV | RMV | RMV |
| `/chennai-to-tirupati-taxi` | chennai to tirupati taxi | 1181 | RMV | RMV | RMV | RMV | RMV |
| `/chennai/thiruvanmiyur` | thiruvanmiyur to chennai airport distance | 1153 | RMV | RMV | RMV | RMV | RMV |
| `/chennai/porur` | porur to chennai airport distance | 1114 | RMV | RMV | RMV | RMV | RMV |
| `/chennai/pallikaranai` | pallikaranai to airport distance | 1065 | RMV | RMV | RMV | RMV | RMV |
| `/chennai-to-vellore-taxi` | chennai to vellore cabs | 1030 | RMV | RMV | RMV | RMV | RMV |
| `/one-way-cab-chennai` | one way taxi to chennai | 458 | RMV | RMV | RMV | RMV | RMV |
| `/corporate-cab-chennai` | corporate cab services in chennai | 281 | RMV | RMV | RMV | RMV | RMV |
| `/chennai-to-nellore-taxi` | chennai to nellore distance by car | 84 | RMV | RMV | RMV | RMV | RMV |
| `/outstation-taxi-chennai` | outstation cabs chennai | 57 | RMV | RMV | RMV | RMV | RMV |
| `/nellore-to-chennai-taxi` | nellore to chennai airport distance | 5 | RMV | RMV | RMV | RMV | RMV |
| `/sricity-to-chennai-taxi` | — | 0 | RMV | RMV | RMV | RMV | RMV |

RMV = Requires Manual Verification. Record one of: `cited` · `partial` · `not cited` · `competitor cited`, plus the retrieved passage and the competing source.

## Retrieval-capability proxy (measurable now)

Until the citation cells are filled, the strongest programmatic proxy is whether the page even offers a quotable, answer-first, evidence-backed passage:

| Path | Answer-first | Quotable passages | Evidence-backed | Retrieval-capable |
|---|---|---|---|---|
| `/tariff` | no | 2 | partial | no |
| `/` | no | 0 | partial | no |
| `/sri-city` | no | 2 | partial | no |
| `/chennai-to-pondicherry-taxi` | no | 3 | partial | no |
| `/airport-transfers` | no | 2 | partial | no |
| `/chennai-to-bangalore-taxi` | no | 2 | partial | no |
| `/sullurupeta` | no | 4 | partial | no |
| `/chennai/velachery` | no | 2 | partial | no |
| `/contact` | no | 2 | partial | no |
| `/chennai-to-tirupati-taxi` | no | 3 | partial | no |
| `/chennai/thiruvanmiyur` | no | 2 | partial | no |
| `/chennai/porur` | no | 2 | partial | no |
| `/chennai/pallikaranai` | no | 2 | partial | no |
| `/chennai-to-vellore-taxi` | no | 2 | partial | no |
| `/one-way-cab-chennai` | no | 2 | partial | no |
| `/corporate-cab-chennai` | no | 2 | partial | no |
| `/chennai-to-nellore-taxi` | no | 2 | partial | no |
| `/outstation-taxi-chennai` | no | 2 | partial | no |
| `/nellore-to-chennai-taxi` | no | 0 | partial | no |
| `/sricity-to-chennai-taxi` | no | 0 | partial | no |

Only 0 of the top 20 pages are retrieval-capable by this proxy. Pages that fail it cannot be cited regardless of how the manual check comes back.
