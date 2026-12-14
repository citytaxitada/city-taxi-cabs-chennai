# Performance Budget Report

_Generated: 2026-12-14T07:10:33.858Z_

| Artifact | Current | Baseline | Ceiling | Mode | Status |
|---|---:|---:|---:|:---:|:---:|
| index.html | 44.7 KB | 31.0 KB | 45.0 KB | raw | **DRIFT** |
| initial-js | 109.4 KB | 141.5 KB | 170.0 KB | gzip | **OK** |
| react-vendor | 57.8 KB | 57.5 KB | 120.0 KB | gzip | **OK** |
| initial-css | 18.3 KB | 17.8 KB | 40.0 KB | gzip | **OK** |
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

Top 5 largest per-route HTML files (of 514):
- `airport-transfers/index.html` — 58.9 KB
- `sri-city-employee-transport/index.html` — 57.9 KB
- `gummidipoondi/index.html` — 50.6 KB
- `sricity-to-chennai-taxi/index.html` — 44.5 KB
- `chennai-to-tada-taxi/index.html` — 42.9 KB