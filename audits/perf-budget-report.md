# Performance Budget Report

_Generated: 2026-09-23T15:11:45.769Z_

| Artifact | Current | Baseline | Ceiling | Mode | Status |
|---|---:|---:|---:|:---:|:---:|
| index.html | 44.4 KB | 31.0 KB | 45.0 KB | raw | **DRIFT** |
| initial-js | 103.9 KB | 141.5 KB | 170.0 KB | gzip | **OK** |
| react-vendor | 57.5 KB | 57.5 KB | 120.0 KB | gzip | **OK** |
| initial-css | 18.2 KB | 17.8 KB | 40.0 KB | gzip | **OK** |
| route-html-p95 | 0.7 KB | 40.2 KB | 60.0 KB | raw | **OK** |

## Rules
- **OK** — within ceiling & baseline.
- **DRIFT** — over baseline by >5% but still under absolute ceiling (informational; watch this).
- **WARN** — over ceiling but not over baseline+5% (grandfathered until baseline is re-approved).
- **FAIL** — over ceiling AND regressed >5% vs baseline, or no baseline & over ceiling.

## Baseline governance
Baseline updates require manual approval:
```bash
APPROVE_BASELINE=1 node scripts/audit-perf-budget.mjs
```

Top 5 largest per-route HTML files (of 509):
- `airport-transfers/index.html` — 55.4 KB
- `gummidipoondi-to-chennai-taxi/index.html` — 50.4 KB
- `sricity-to-chennai-taxi/index.html` — 50.1 KB
- `sri-city/index.html` — 50.1 KB
- `chennai-to-tirupati-taxi/index.html` — 49.9 KB