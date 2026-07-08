---
name: Performance Budgets
description: Absolute ceilings + regression-aware baselines for HTML, JS, CSS, and route HTML sizes.
type: constraint
---
Ceilings (fail build when both breached):
- dist/index.html ≤ 45 KB raw
- Initial JS (modulepreload set + entry) ≤ 170 KB gzip
- react-vendor chunk ≤ 120 KB gzip
- Initial CSS ≤ 40 KB gzip
- Per-route HTML p95 ≤ 60 KB raw

Regression rule: audit-perf-budget.mjs fails ONLY when current > absolute ceiling AND current > baseline * 1.05.
Baseline lives in audits/perf-budget-baseline.json.
Baseline updates require `APPROVE_BASELINE=1 node scripts/audit-perf-budget.mjs` — never auto-approved.
Runs in `postbuild` alongside validate-prerender + governance dashboard.

**Why:** protects against silent day-by-day drift (45→92 recovery in Jul 2026) and Chrome/Lighthouse scoring noise.
