# Semrush Root-Cause Pass — SPA-Shell Duplicate Surface

## What the exports say vs what the live site does

The Semrush crawl is dated **Aug 8**, before the Aug 11–12 prerender fixes. I re-crawled **all 172 live sitemap URLs** just now:

| Semrush error (Aug 8) | Live status today |
|---|---|
| 21 pages without title tags (all `/tamil-nadu/<district>`) | 0 missing — all 172 have unique titles |
| 21 pages without H1 | 0 missing |
| 21 pages duplicate content | 0 duplicate titles/descriptions |
| 86 duplicate meta descriptions | 0 duplicates |
| 273 invalid structured-data items | previously fixed, no regression found |

Those clusters are resolved for indexed URLs. But the underlying defect that produced them is **still live for every URL that is not prerendered**.

## Selected priority — the non-prerendered long tail serves a homepage clone

Evidence (raw HTML, JS disabled — exactly how Semrush crawls):

```text
/tamil-nadu/ariyalur            → title "City Cabs Chennai — Outstation…"  (homepage)
/tamil-nadu/coimbatore/pollachi → homepage title, homepage H1, homepage description
/chennai/anna-nagar-west        → homepage title, homepage H1, homepage description
/some-nonexistent-page          → identical shell, robots: index,follow
```

Every one of these returns **200 OK**, the **homepage title/description/H1**, **no canonical tag at all** (canonical is injected by Helmet after JS runs, which Semrush and first-pass Googlebot never see), and `robots: index, follow`.

Scope: 96 live TN district/taluk slugs of which only 25 are prerendered, plus localities and other routes outside the sitemap — roughly **70–200 URLs**, matching the "400+ URLs vs 100-page crawl" gap. Semrush's 21/86 counts were only the slice its 100-page budget reached.

Impact: duplicate content, duplicate title, duplicate meta description, missing canonical, and soft-404 risk — one defect producing four Semrush error classes.

## Root cause

`scripts/vite-plugin-prerender.mjs` resolves metadata only for sitemap URLs. Anything else hits `if (!meta) { skipped++; continue; }`, so no file is written and Lovable's SPA fallback serves `dist/index.html` — which legitimately carries the homepage's title, description and H1 — verbatim on every unmatched path.

## Fix (one shared change, build layer only)

1. **Extend the prerender input set** beyond the sitemap: feed it the full routable inventory (`KEEP_TN_SLUGS` districts + taluks, all `chennaiLocalities` slugs, and any other registered static route not already covered).
2. **Emit real head + body for each**, generated from existing data — unique title, unique description, self-referencing canonical, correct H1 — using the generators that already exist for districts and localities.
3. **Respect the existing indexing policy**: URLs outside the sitemap (non-indexable districts/taluks per `TN_INDEXABLE_DISTRICTS`) get `<meta name="robots" content="noindex,follow">` in the prerendered HTML. They stay live, stay noindex, stay out of the sitemap — no change to indexing strategy, just no more homepage clone.
4. **Reuse the existing duplicate guard**: the build already fails on repeated titles/descriptions; the expanded set runs through the same check, so future routes are covered automatically.
5. **Trim the 15 over-length titles** (>60 chars) flagged by the "too much text in title tags" export, at the generator/data level, not per URL: `/`, `/service-network` (73), `/hotel-comparison`, `/chennai/ecr`, `/chennai/omr`, `/chennai/nungambakkam`, `/chennai/sholinganallur`, `/night-taxi-chennai`, `/sri-city-employee-transport`, and the six `/fare-from-chennai-to-*` pages. Same slug, same intent, shorter title.

Nothing in routing, canonical strategy, pricing, copy, design, schema or knowledge assets changes. No new pages, no redirects, no content padding.

## Not in this pass (with reasons)

- **89 low text/HTML ratio** — a consequence of inlined critical CSS and the prerender shell, kept deliberately for LCP. Fixing it means either removing performance work or padding content. Reported, not changed.
- **29 slow pages** — origin TTFB, already documented as the Phase 9 blocker; not fixable in this pass.
- **90 nofollow outgoing links** — a Semrush notice, not an error; the nofollow attributes are intentional on third-party references.

## Validation

1. `bun run build` (must print the no-duplicate-title/description confirmation)
2. `node scripts/audit-schema-validation.mjs`
3. `node scripts/audit-pricing-consistency.mjs`
4. `node scripts/validate-prerender.mjs`
5. `node scripts/validate-sitemap.mjs`
6. `bun run audit:all`
7. Full-dist scan across **every** generated HTML file plus a re-crawl of the expanded URL set: zero missing titles, zero missing H1s, zero duplicate titles/descriptions, zero pages inheriting the homepage head, every page self-canonical, noindex intact where intended, sitemap count unchanged at 172.

## Report delivered afterwards

Priority selected, Semrush evidence vs live evidence, root cause, files changed, affected URLs before→after, related errors auto-resolved, full-site validation, audits passed/failed, next highest-priority issue, and explicit confirmation that URLs, canonicals, pricing, design, schema and knowledge assets are untouched.
