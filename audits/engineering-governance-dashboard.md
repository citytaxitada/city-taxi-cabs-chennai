# Engineering Governance Dashboard

_Generated: 2026-12-16T05:37:29.274Z_

| Area | Status |
|---|:---:|
| Performance | 🟡 DRIFT |
| SEO | 🟢 OK |
| Schema | 🟢 OK |
| Entity Integrity | 🟢 OK |
| Content Freshness | 🟢 OK |
| Accessibility & Security | ⚪ MANUAL |
| Production Readiness | 🟢 BUILD OK |

## Performance — 🟡 DRIFT

- Budget report: `audits/perf-budget-report.md` (age: 0h ago)
- Rows FAIL: 0, WARN: 0, DRIFT: 1
- Baseline: `audits/perf-budget-baseline.json` (age: 22h ago)
- Baseline updates require `APPROVE_BASELINE=1` (manual governance gate).

## SEO — 🟢 OK

- Uniqueness: `audits/seo-uniqueness.csv` (age: —, rows: 0)
- Snippet lengths: `audits/snippet-length.csv` (age: 22h ago)
- Sitemap canonicals: `audits/sitemap-canonicals.csv` (age: —)

## Schema — 🟢 OK

- Validation: `audits/schema-validation.csv` (age: 22h ago)
- Rating de-duplication: `audits/schema-rating-duplication.csv` (age: —)

## Entity Integrity — 🟢 OK

- Entity audit: `audits/entity-audit.csv` (age: 22h ago, rows: 247)
- Entity budget rules (Organization=1, WebSite=1, no duplicate @id) enforced by audit-entity.mjs.

## Content Freshness — 🟢 OK

- Registry report: `audits/content-freshness-report.csv` (age: 22h ago, rows: 17)
- Legacy freshness: `audits/freshness-report.csv` (age: 22h ago)

## Accessibility & Security — ⚪ MANUAL

- Accessibility gated on min touch targets (48px) + semantic landmarks — reviewed manually per release.
- Security memory: `.lovable/security-memory` (RLS + role-based access documented).

## Production Readiness — 🟢 BUILD OK

- Last build artifact: `dist/index.html` (age: 0h ago, size: 44.7 KB)
- Prerender manifest: `dist/prerender-manifest.js` (age: 0h ago, size: 277.0 KB)
- Bundle visualizer: `dist/stats.html` (age: 0h ago)

---

## Governance rules

1. **Regression-aware budgets** — perf-budget fails only when both the absolute ceiling and the +5% baseline tolerance are breached (never on Chrome/Lighthouse scoring drift alone).
2. **Manual baseline approval** — perf-budget baseline never auto-updates. Set `APPROVE_BASELINE=1` to accept new numbers after review.
3. **Consolidated reporting** — this dashboard is the single pane of glass. Individual CSVs remain the source of truth.
4. **Additive-only** — every new phase must ship with an entry in `mem://performance/budgets` if it introduces a new bundle or JSON payload.