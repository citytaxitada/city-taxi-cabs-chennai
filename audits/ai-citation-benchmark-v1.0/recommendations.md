# Recommendations

Nothing below was implemented. This task is audit-only (§19, §22).

## A. Evidence-supported next action

1. **Re-run this exact benchmark 2–3 more times over separate days before acting on any single result.** Evidence: 1 citation in 24 here vs 3 in 30 in `ai-visibility-v1` on a different prompt set — the variance between runs is larger than any effect an optimisation would produce, so a single run cannot be a decision basis.
2. **Investigate the two-brand retrieval asymmetry.** Evidence: `citytaxi.co.in` was retrieved 3× and `cabschennai.in` 1× across the same corridor queries. Understanding *why the secondary domain retrieves better on corridor terms* is an evidence-backed question, and the answer is observable from public surfaces (page inventory, third-party references) without changing anything.
3. **Record the fare/distance mismatch in the one cited answer as a monitoring item.** Evidence: the Sri City → Chennai answer quoted 70.6–106 km and ₹1,700–3,600 from aggregator sources while the canonical layer holds 90 km and Sedan ₹3,000 / SUV ₹4,500 / Crysta ₹5,500. The site's own data is correct; the gap is that the aggregator numbers, not the canonical ones, were the ones the model used.

## B. Requires external verification

1. Third-party reference / backlink and citation-profile comparison against `hjcabs.com` and `fasttrackcalltaxi.in` — the strongest observable correlate in this run is external reference mass, and measuring it needs external tooling (Semrush or equivalent), not this benchmark.
2. Cross-platform confirmation on ChatGPT Search, Claude Web Search and Perplexity — none were testable here (no credentials/connections). Until then, every conclusion is Gemini-only.
3. Google Business Profile / local-pack visibility for Ponneri, Kavaraipettai, Karanodai and the four corridor towns — the grounded API surface does not expose local-pack behaviour, so this must be verified outside this harness.
4. Whether Google associates `cabschennai.in` and `citytaxi.co.in` with one operator — not observable from grounding metadata.

## C. Insufficient evidence — do nothing

1. Do not change homepage or locality content, headings, schema, metadata or internal links in response to this run. No evidence links any of those to the observed outcome, and every tested page is live, correct and crawlable.
2. Do not add or restructure pages for Kavaraipettai / Karanodai. The retrieval corpus at that granularity is thin for every provider; there is no evidence that additional pages would be retrieved.
3. Do not alter MCP, `canonicalFacts.ts`, `regionalAuthority.ts` or `businessFacts.ts`. Nothing in this benchmark implicates them; the one cited answer's inaccuracy came from third-party sources, not from City Cabs data.
4. Do not change wording strategy around "near me" / "cab service in" / "taxi service in". Measured: no material retrieval difference.

## Final decision (§21)

**E. Mixed / undetermined — with the weight of observable evidence on C (external-authority) and B (entity/discovery).**

Supporting evidence: all first-party surfaces are live, correct and crawlable (A ruled out for now); the same aggregator-dominant retrieval shape appears in unrelated control regions, so the behaviour is partly ordinary retrieval variability (D is a real contributor); City Cabs was never named in 24 answers, pointing at an entity/discovery gap (B); and the sources that do get retrieved are those with the largest third-party reference mass (C). No single cause is established by one single-platform run, and no proprietary ranking or citation factor is claimed.
