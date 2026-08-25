# Validation — Public AI/GEO/AEO Content Consistency Repair v1.1

| Check | Result |
|---|---|
| `audit-commercial-facts.mjs` | 41/41 blocking passed, **0 reported** (was 1: llms.txt Sri City drift) |
| `audit-regional-authority.mjs` | 48/48 passed |
| `audit-mcp-fact-consistency.mjs` | 76/76 passed |
| `audit-sri-city-content.mjs` | OK — 6 surfaces, 6 required blocks, 14 route rows |
| `audit-pricing-consistency.mjs` | no new findings (pre-existing reported-only items unchanged) |
| vitest | 103/103 passed (includes SEOHead snapshots) |
| production build | ✓ built, 244 static HTML files, 0 duplicate titles/descriptions, all titles ≤ 60 chars |
| `validate-prerender.mjs` | OK — 1 `<title>`, 1 `<h1>`, 171 internal links, 0 orphans |
| `audit-perf-budget.mjs` | OK — all budgets within tolerance |

## Before / after performance

| Bundle | Before | After |
|---|---|---|
| index.html | 44.4 KB | 44.4 KB (unchanged; pre-existing drift flag, under 45.0 KB ceiling) |
| initial-js | 103.9 KB | 103.9 KB |
| react-vendor | 57.5 KB | 57.5 KB |
| initial-css | 18.2 KB | 18.2 KB |
| route-html p95 | 0.7 KB | 0.7 KB |

Content-only edits; zero bundle growth, no regression in commercial, booking, route, MCP or performance surfaces.
