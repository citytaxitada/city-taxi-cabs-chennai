## Deep Audit — AI Citation, AI Overview, SEO Impressions & CTR (Top 10 + All URLs)

### Objective
Produce a forensic, data-grounded audit of every indexable URL on cabschennai.in — ranking them by GSC impressions/CTR, scoring each for AI Overview + AI Citation eligibility, and emitting a prioritized, additive-only fix plan. Zero source-file mutations during audit phase.

### Scope
- **All URLs**: full sitemap crawl (sitemap-index.xml → 6 child sitemaps → every `<loc>`).
- **Top 10**: ranked by live GSC 90-day impressions (via connector `google_search_console`) with click, CTR, avg-position, and country/device breakdowns.
- **Signals audited**: AI Overview readiness, AI citation probability, snippet extractability, CTR loss vs. position, cannibalization, freshness, schema completeness.

---

### Deliverables (all under `audits/ai-citation-ctr-v1.0/`)

```text
01-executive-summary.md
02-top10-scorecard.csv         ← impressions, clicks, CTR, position, AI-cite score, AIO score
03-all-urls-scorecard.csv      ← every sitemap URL scored on 12 dimensions
04-gsc-90day-raw.csv           ← pulled live from GSC connector
05-ctr-gap-analysis.csv        ← actual CTR vs. expected CTR at position → lost-clicks estimate
06-ai-overview-readiness.md    ← per-URL: TLDR, entity, passage, schema, speakable
07-ai-citation-probability.md  ← quotable snippet density, source-attributable facts
08-title-desc-rewrite-queue.csv ← for URLs with high impressions + low CTR
09-cannibalization-map.csv     ← URLs competing for the same query
10-schema-coverage.csv         ← Offer/FAQ/Speakable/BreadcrumbList presence per URL
11-freshness-audit.csv         ← dateModified drift vs. sitemap lastmod
12-passage-ranking.csv         ← 400-800 word chunk score per URL
13-entity-strength.csv         ← knowsAbout/mentions/sameAs density
14-internal-link-equity.csv    ← inbound links per URL (from internalLinksMap)
15-fix-roadmap.md              ← P0/P1/P2 prioritized, additive, reversible
16-fix-backlog.csv             ← one row per action, effort, impact, target URL(s)
```

### Automation
New script `scripts/audit-ai-citation-ctr.mjs`:
1. Parses `public/sitemap*.xml` → URL universe.
2. Pulls `searchAnalytics/query` from GSC connector (page dimension, 90 days) → merges impressions/clicks/CTR/position.
3. For each URL, opens the prerendered HTML (`dist/` or via prerender plugin output) and scores:
   - H1 uniqueness · TLDR present · FAQ ≥ 4 · Offer schema price parity · Speakable selector · Entity `@id` · dateModified freshness · quotable passage (40-80 word standalone) · title/desc length + keyword-in-title · CTR gap vs. Sistrix curve.
4. Emits all 16 deliverables. Wires into `scripts/audit-all.mjs`.

### Data source for GSC
Uses existing `google_search_console` connector via curl inside the audit script. `siteUrl` selected from `/webmasters/v3/sites` (must be verified — `sc-domain:cabschennai.in` or `https://cabschennai.in/`).

### Fix Plan Shape (16-fix-roadmap.md)
Only three fix categories — all additive, all reversible:

**P0 — CTR Recovery (highest ROI, fastest)**
- Title/meta rewrites for URLs with position ≤ 15 AND CTR < 40% of expected. Locked H1 preserved.
- Add missing Speakable + FAQ JSON-LD on top-10 URLs that lack them.

**P1 — AI Overview Readiness**
- Insert 40-80 word TLDR passage at the top of URLs missing one.
- Add `dateModified` to schema where absent; sync with sitemap lastmod.
- Fill schema gaps flagged in `10-schema-coverage.csv`.

**P2 — Citation Depth**
- Quick-Facts + Key-Takeaways block (AICitationStack) on top-30 URLs that lack it.
- Entity graph enrichment: `knowsAbout` / `mentions` additions from `entityGraph.ts`.
- Resolve cannibalization from `09` by canonical or content differentiation — no deletions.

### Guarantees
- Audit phase = read-only, zero source edits.
- Fix phase = additive components + JSON-LD only; **no** changes to pricing engine, route generation, canonical logic, or LCP-critical Hero.
- Every fix ties to a measurable KPI row in `audits/search-performance-history.csv` for post-deploy tracking.

### Approval Gate
After audit deliverables land, present the P0/P1/P2 backlog counts and ask which tiers to execute before any source mutation.
