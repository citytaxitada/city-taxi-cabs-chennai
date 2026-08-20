# Live AI Visibility / Citation / Mention Benchmark v1.0 — Execution Summary

Measurement only. No production file, content, URL, schema, metadata, sitemap, MCP or pricing change was made. No optimization recommendations are given here.

## 1. Test date/time
20 August 2026, 11:30–12:05 UTC (17:00–17:35 IST). Per-response UTC timestamps in `01-live-ai-visibility.csv`.

## 2. Platforms successfully tested
- Gemini, web-enabled (Google Search grounding tool), models `gemini-2.5-flash` and `gemini-2.5-flash-lite` — see `06-failures-and-anomalies.md` §2.

## 3. Platforms unavailable
- ChatGPT Search — NOT AVAILABLE FOR AUTOMATED LIVE TEST
- Claude Web Search — NOT AVAILABLE FOR AUTOMATED LIVE TEST
- Perplexity — NOT AVAILABLE FOR AUTOMATED LIVE TEST

No credentials exist in this runtime for those platforms; no results were fabricated. A ready-to-run prompt sheet is in `06-failures-and-anomalies.md`.

## 4. Total prompts
30 validated core prompts (8 primary airport-hub-owned + 22 secondary route/locality), sourced from `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv`. No new prompts or demand figures invented.

## 5. Total valid responses
30 / 30 on Gemini (0 errors). 0 on the three unavailable platforms.

## 6. Total City Cabs citations
3 (AP-03, AP-07, AP-15).

## 7. Total City Cabs mentions
1 answer-body mention (AP-07). Total distinct prompts with any visibility: 3.

## 8. Overall citation rate (Gemini)
10.0 % (3/30).

## 9. Overall mention rate
3.3 % (1/30).

## 10. Overall visibility rate
10.0 % (3/30 CITED or MENTIONED_ONLY).

## 11. Airport-hub citation rate
12.5 % (1/8 — AP-03 only).

## 12. Airport-hub mention rate
0.0 % (0/8).

## 13. Top competitor citation sources
rome2rio.com (16 prompts), alldistancebetween.com (12), uber.com (7), savaari.com (7), gozocabs.com (7), fasttrackcalltaxi.in (6), quora.com (5), clearcarrental.com (5). Full list in `05-competitor-citations.csv`.

## 14. Most frequently cited City Cabs URLs
`cabschennai.in` on 3 prompts. Exact paths are not verifiable: grounded citations are returned as Vertex redirect URIs that reject non-browser resolution (HTTP 403). Recorded as domain-level citations in `04-city-cabs-citation-pages.csv`.

## 15. Most frequently missing City Cabs intents
- Locality ↔ airport distance/time (C06): AP-05, AP-14, AP-16, AP-17, AP-19–AP-26, AP-29, AP-30 — 13 prompts, City Cabs absent from all but AP-15.
- Airport fare/price discovery (AP-04), prepaid comparison (AP-10), midnight pickup (AP-06), booking mechanics (AP-09), accessibility/PRM (AP-12), driver trust/waiting (AP-13), generic airport taxi (AP-01, AP-27) — all NOT cited.

## 16. Most frequently cited competitors
Distance/route data sites (rome2rio, alldistancebetween, distancebetween2, moovit) dominate locality prompts; national aggregators (Savaari, MakeMyTrip, Goibibo, Gozo, CabBazar) and established Chennai operator brands (Fasttrack, RedTaxi, KVK, Chennai Travels) dominate service prompts; Uber/Sixt/Avis appear on comparison and trust prompts.

## 17. AI factual errors involving City Cabs
None observed. The single answer-body description (AP-07: "City Cabs Chennai — offers sedans, SUVs and Innova Crysta options") is CORRECT and consistent with the verified fleet baseline. No AI answer stated a City Cabs review count, rating, terminal mapping, pickup point, fare or 24/7 scope, so no WRONG_FACT / OUTDATED_FACT / UNSUPPORTED_CLAIM instance arose. Remaining rows are NOT_ENOUGH_INFORMATION by definition (City Cabs not described).

## 18. Platform-by-platform summary
| Platform | Status | Valid | Cited | Mentioned | Citation % | Mention % | Visibility % | No-visibility % | Competitor-only % | Hub citation % | Hub mention % |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Gemini (web-enabled) | TESTED LIVE | 30 | 3 | 1 | 10.0 | 3.3 | 10.0 | 0.0 | 90.0 | 12.5 | 0.0 |
| ChatGPT Search | UNAVAILABLE | — | — | — | — | — | — | — | — | — | — |
| Claude Web Search | UNAVAILABLE | — | — | — | — | — | — | — | — | — | — |
| Perplexity | UNAVAILABLE | — | — | — | — | — | — | — | — | — | — |

## 19. MCP / public-web comparison status
NOT PERFORMED — MCP was deliberately not connected or invoked. See `07-mcp-vs-public-web.md`.

## 20. Overall conclusion
On the only platform testable in this runtime, City Cabs Chennai is visible on 3 of 30 validated prompts (10 % citation rate) and on 1 of 8 airport-hub-owned intents (12.5 %). 90 % of responses were COMPETITOR_ONLY; zero responses were NOT_VISIBLE in the sense of returning no sources at all — the sources simply belonged to other domains.

Applying the interpretation rule, the observed absences separate into distinguishable causes rather than a single "site failure":
- **Query-intent mismatch / citation availability (largest bucket, ~13 prompts):** literal "X to Y distance" prompts are answered from structured distance-data sites; the retrieval target is a data table, not a service page.
- **Competitor authority advantage (~9 prompts):** national aggregators and long-established Chennai operator brands hold the service-intent slots.
- **Content-retrieval outcome, not content absence:** the airport hub is prerendered and scored 2/2 answerability in the earlier retrieval audit, yet was surfaced on only AP-03 — indicating a retrieval/selection gap rather than missing content.
- **Entity/reputation gap:** no answer referenced City Cabs' Google Business Profile, rating or review count on any prompt.
- **Platform coverage gap:** three of four target platforms are untested, so this is a single-platform baseline, not a cross-platform verdict.

No success or failure verdict is drawn from any individual citation, and no changes are proposed in this phase.
