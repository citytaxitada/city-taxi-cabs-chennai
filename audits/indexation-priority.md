# Indexation Priority Audit (Patch 6)

Generated: 2026-06-20T17:41:00.870Z
Total URLs across sitemaps: **142**

| Tier | Count | Description |
|------|-------|-------------|
| A (Must index)   | 28 | Must index — commercial money page or high-CTR landing |
| B (Nice to have) | 108 | Nice to have — long-tail topical or supporting content |
| C (Low priority) | 6 | Low priority — legal, alias, or thin URL (consider removal) |

## Action items

### 🔼 Promote 3 A-tier URLs to sitemap-priority.xml

- `/sri-city` (currently in `sitemap-long-tail.xml`)
- `/sullurupeta` (currently in `sitemap-long-tail.xml`)
- `/tamil-nadu` (currently in `sitemap-long-tail.xml`)

### 🔽 Move 6 C-tier URLs to sitemap-pages.xml or remove

- `/cancellation-policy` (currently in `sitemap-priority.xml`)
- `/data-deletion` (currently in `sitemap-long-tail.xml`)
- `/delivery-policy` (currently in `sitemap-long-tail.xml`)
- `/privacy-policy` (currently in `sitemap-long-tail.xml`)
- `/refund-policy` (currently in `sitemap-long-tail.xml`)
- `/terms-conditions` (currently in `sitemap-priority.xml`)

## Full breakdown

See `audits/indexation-priority.csv` for the per-URL table.

## How to act on this report

1. **A-tier URLs** must live in `sitemap-priority.xml` (crawled first).
2. **B-tier URLs** belong in `sitemap-long-tail.xml` or category sitemaps.
3. **C-tier URLs** stay in `sitemap-pages.xml` at priority 0.3 (legal) or get removed (legacy aliases).
4. After re-balancing, run `npm run sitemap` (or the existing sitemap-generate script) and re-submit `sitemap-index.xml` in Google Search Console.
