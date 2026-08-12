# Next Semrush Fix — Root-Cause Pass

Waiting on your current Semrush Site Audit export (Errors + Warnings). Attach it and I execute the pass below against that evidence. No code changes happen before the export is read.

## Constraint locked in
Alias URLs stay live. No routing, redirect, canonical-strategy, pricing, design, schema-architecture or knowledge-asset changes. If the top issue can only be fixed by touching a protected area, I stop and report the blocker instead.

## Step 1 — Evidence intake
- Parse the export into an issue table: issue name, severity, affected URL count.
- Drop the already-closed items (LocalBusiness duplication, FAQPage reference, duplicate descriptions, reverse-route prerender, sitemap `.xml`, duplicate-title guard) unless the export proves regression.
- Rank remaining issues by affected URLs x severity x crawl/index impact x whether one systemic fix clears several.

## Step 2 — Verify against the real project (not the 100-page sample)
- Run `bun run build`, then scan every generated HTML file in `dist/` for the reported defect pattern.
- Cross-check the 172 sitemap URLs and the prerender manifest so the true sitewide scope is measured, not Semrush's sample.
- Confirm or reject Semrush's stated cause before writing any fix.

## Step 3 — One systemic fix
Fix in exactly one shared layer, chosen by what the evidence points at:
- `scripts/vite-plugin-prerender.mjs` (head/JSON-LD/HTML emitted per route)
- a shared component (`SEOHead.tsx`, layout, breadcrumb, internal-link block)
- a data source (`src/data/*`) feeding many routes
- sitemap/robots generation

No per-URL patches. The fix must apply automatically to future routes.

## Step 4 — Validation on the full generated site
1. `bun run build`
2. `node scripts/audit-schema-validation.mjs`
3. `node scripts/audit-pricing-consistency.mjs`
4. `node scripts/validate-prerender.mjs`
5. `node scripts/validate-sitemap.mjs`
6. `bun run audit:all`
7. Full-dist re-scan of the specific defect (before → after count)

Explicit confirmations: zero duplicate titles/descriptions, zero canonical conflicts, zero broken schema `@id` refs, single LocalBusiness/FAQPage/AggregateRating architecture, unchanged fares, unchanged routes, unchanged knowledge assets, perf budgets within tolerance.

## Step 5 — Report
Priority selected · Semrush evidence · actual root cause · files changed · affected URLs before→after · related errors auto-resolved · full-site validation · audits passed/failed · next highest-priority issue · preservation confirmation.

## Known candidates (only if the export ranks them top)
- Alias/fan-out URLs sharing intent — handled by differentiating head metadata and self-canonicals in the prerender layer, since redirects are off the table.
- Breadcrumb JSON-LD coverage gaps on locality/route templates.
- Internal-link depth and duplicate anchor text emitted by shared list components.
