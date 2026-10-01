# Indexation Priority Audit (Patch 6)

Generated: 2026-10-01T00:47:36.193Z
Total URLs across sitemaps: **173**

| Tier | Count | Description |
|------|-------|-------------|
| A (Must index)   | 43 | Must index — commercial money page or high-CTR landing |
| B (Nice to have) | 121 | Nice to have — long-tail topical or supporting content |
| C (Low priority) | 9 | Low priority — legal, alias, or thin URL (consider removal) |

## Action items

### 🔼 Promote 18 A-tier URLs to sitemap-priority.xml

- `/chennai-airport-drop-taxi` (currently in `sitemap-long-tail.xml`)
- `/chennai-airport-to-sri-city` (currently in `sitemap-long-tail.xml`)
- `/drop-taxi-chennai` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-bangalore` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-coimbatore` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-madurai` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-pondicherry` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-tirupati` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-trichy` (currently in `sitemap-long-tail.xml`)
- `/fare-from-chennai-to-vellore` (currently in `sitemap-long-tail.xml`)
- `/sri-city` (currently in `sitemap-long-tail.xml`)
- `/sri-city-airport-transfer` (currently in `sitemap-long-tail.xml`)
- `/sri-city-employee-transport` (currently in `sitemap-long-tail.xml`)
- `/sri-city-executive-cab` (currently in `sitemap-long-tail.xml`)
- `/sri-city-factory-visit-taxi` (currently in `sitemap-long-tail.xml`)
- `/sri-city-vendor-transport` (currently in `sitemap-long-tail.xml`)
- `/sullurupeta` (currently in `sitemap-long-tail.xml`)
- `/tamil-nadu` (currently in `sitemap-long-tail.xml`)

### 🔽 Move 9 C-tier URLs to sitemap-pages.xml or remove

- `/book-reliable-cabs-in-chennai` (currently in `sitemap-priority.xml`)
- `/cancellation-policy` (currently in `sitemap-priority.xml`)
- `/data-deletion` (currently in `sitemap-long-tail.xml`)
- `/delivery-policy` (currently in `sitemap-long-tail.xml`)
- `/privacy-policy` (currently in `sitemap-long-tail.xml`)
- `/refund-policy` (currently in `sitemap-long-tail.xml`)
- `/reliable-cab-booking-service-in-chennai` (currently in `sitemap-priority.xml`)
- `/shop` (currently in `sitemap-priority.xml`)
- `/terms-conditions` (currently in `sitemap-priority.xml`)

## Full breakdown

See `audits/indexation-priority.csv` for the per-URL table.

## How to act on this report

1. **A-tier URLs** must live in `sitemap-priority.xml` (crawled first).
2. **B-tier URLs** belong in `sitemap-long-tail.xml` or category sitemaps.
3. **C-tier URLs** stay in `sitemap-pages.xml` at priority 0.3 (legal) or get removed (legacy aliases).
4. After re-balancing, run `npm run sitemap` (or the existing sitemap-generate script) and re-submit `sitemap-index.xml` in Google Search Console.
