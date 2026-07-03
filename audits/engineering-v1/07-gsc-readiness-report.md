# 07 · Google Search Console Readiness

## Method
Combine `audits/indexation-priority.csv`, `audits/freshness-report.csv`, `audits/search-performance-history.csv`, and the June-2026 duplicate-canonical incident recorded in `mem://seo/sitemap-no-cross-duplicates`.

## Cluster-level Risk Matrix

| Cluster | Index probability | Duplicate risk | Thin risk | Notes |
|---|---|---|---|---|
| Homepage (`/`) | Very High | None | None | Well-linked, unique |
| Route pages (`chennai-to-*-taxi`) | High | Low | Low | Unique fare + FAQ per route |
| Reverse routes (`*-to-chennai-taxi`) | High | Medium | Low | Template-driven; check for content mirroring |
| Locality pages (`/chennai/:locality`) | Medium-High | Low | Low | 30 localities, unique EEAT blocks |
| TN district pages (`/tamil-nadu/:district`) | Medium-High | Low | Low | Batches B1–B4 verified travel-focused |
| Fare cluster pages | Medium | **Medium** | Low | 7 URLs share template; verify per-page unique tables |
| Service pages (`/one-way-cab-chennai`, etc.) | High | Low | Low | Core commercial |
| Sri City hub × 6 aliases | **Medium** | **High** | Low | Six URLs one component — see RT2/S6 |
| Book/Reliable-cab aliases | Low | **High** | Medium | Convert page-aliases to 301 redirects |
| Blog | Medium | Low | Medium | Freshness signals present |
| Policy pages | High | None | Low | Standard |

## Findings

### G1 · Sri City + reliable-cab aliases (High)
Highest duplicate-content probability. Repair before requesting bulk indexing.

### G2 · Crawl-budget waste (Medium)
Admin routes (`/admin*`, `/auth`) present in `App.tsx` but not in sitemap — good. Ensure `robots.txt` also does not disallow them (they should be `noindex` via component instead so admins can be linked internally). Manual verification.

### G3 · Discovered-not-indexed prediction (Low)
Long-tail sitemap contains 115 URLs — reasonable. Any URL not internally linked from Header/Footer/hub is likely to land in this bucket. Cross-check with report 14.

### G4 · Freshness (OK)
`audits/freshness-report.csv` maintained per batch. `lastmod` current.

## Severity Roll-up
Critical 0 · High 1 (G1) · Medium 1 (G2) · Low 1 (G3)
