## Diagnosis

The Site Audit PDF (`SystemReportGenerator.tsx`, ~1200 lines) is the single source of every mismatch you listed. It does **not** read from any of the live dashboards or backend tables — instead it builds the entire report from hardcoded constants:

- `staticWordCounts` (line 201) — fixed numbers per page → that's why pages like `/locations` (500), `/blog` (400), `/tamil-nadu` (300), `/sitemap` (200) show "low word count" in the PDF even though the Word Count Analysis dashboard reads real DOM and reports 100%.
- `staticPageHeadings` (line 170) — hardcoded `H1 → H2 ✓` strings, never re-checked against the live components → H1/H2/H3 mismatch.
- `routePages` and `localityPages` blocks (line 255, 280) — every route hardcoded to `wordCount: 850`, every locality computed from `description + faqs*60`, ignoring template body content → false thin-content flags conflict with the Content Uniqueness Scanner.
- No queries to `seo_canonical_mismatches`, `seo_redirects`, TN indexing health snapshot, `url_audit_*`, IndexNow / GSC submission logs, or Semrush.
- HSTS / Cloudflare section is a static note, not a live check against response headers.

Everything else (the dashboards themselves) is fine — only the PDF generator is stale.

## Goal

Make the PDF a faithful snapshot of what the admin dashboards already show, plus the data sources we already pay for (Supabase, Semrush, GSC). No new dashboards. No design changes. Backend-only data wiring inside the report generator + a couple of small data hooks.

## Scope (single pass, additive only)

### A. Replace hardcoded page audit with live extraction
Build a new `useLivePageAudit()` hook that, on "Generate Report":
1. Fetches each indexable URL from `siteConfig.siteUrl` using `fetch()` against the prerendered HTML (same source the prerender plugin writes to `dist/`).
2. Parses with `DOMParser` to extract real `<title>`, meta description, canonical, H1/H2/H3 counts + hierarchy, JSON-LD `@type` list, visible word count (strip `<script>/<style>/<nav>/<footer>`), and internal-link targets.
3. Returns one `PageAuditData` per URL with **measured** values.
4. Falls back to current hardcoded values only if a fetch fails (clearly labelled "estimated" in the PDF).

This single change fixes:
- Word count mismatch with Word Count Analysis dashboard.
- H1/H2/H3 hierarchy mismatch.
- Thin-content false positives that contradict the Content Uniqueness Scanner.
- Schema-type drift (no more maintaining a hand-rolled map per page).

### B. Wire dashboard tables into the PDF
Add new PDF sections that query Supabase directly (read-only) at generation time:

| New PDF section | Source table / hook |
|---|---|
| Canonical Mismatches (7d) — live vs historical | `seo_canonical_mismatches` (same query as `CanonicalMismatchCard`) |
| Redirect Manager Status — total / active / last-hit / broken | `seo_redirects` (same query as `RedirectManager`) |
| Tamil Nadu Hub Indexing Health | same hook as `TNIndexingHealthCard` |
| URL Audit Summary — by status / by issue type | same query as `URLAuditDashboard` |
| Content Uniqueness — per-page uniqueness % | same query as `ContentUniquenessScanner` |
| Sitemap / IndexNow Submission Log — last submitted, response, next scheduled | `seo_indexing_submissions` (used by `SitemapResubmissionCard`) |

Each section renders the same numbers the admin already sees on screen — guaranteeing the PDF and dashboards agree.

### C. Live HTTPS / HSTS / Cloudflare check
Run a single `HEAD` request against `https://cabschennai.in/` at report time and read:
- `strict-transport-security` → present + `max-age` value + `includeSubDomains` + `preload`.
- `server` / `cf-ray` → Cloudflare presence.
- `content-security-policy`, `x-content-type-options`, `x-frame-options`, `referrer-policy`.

Replace the static "Requires Cloudflare dashboard config" note with the measured header values + pass/fail.

### D. Semrush + GSC sections (uses existing connectors)
Add two new PDF sections using tools already wired into the project:
- **Keyword Tracking & Position** — call `semrush--domain_analysis` + `semrush--top_pages` (database `in`) at generation time and render: tracked keywords, position, monthly volume, top 10 traffic pages with rank.
- **Google Search Console** — call the GSC connector (`/webmasters/v3/sites/{encoded}/searchAnalytics/query`) for last 28 days: total clicks, impressions, CTR, average position, indexed-page count, top queries, top pages.

Both calls are gated by a "Include external data (Semrush + GSC)" toggle on the report generator so offline PDF generation still works.

### E. Sitemap freshness + auto-submit schedule
- Read `last_submitted_at`, `response_code`, and `frequency_days` from `seo_indexing_submissions` for `sitemap-index.xml`, `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml`.
- Compute "needs resubmission" = `lastmod` in any child sitemap is newer than `last_submitted_at`, OR `now - last_submitted_at > frequency_days`.
- Render a clear "Action required" row with the recommended cadence (weekly for routes/locations, monthly for pages, on-change for index) per Google Search Central best practice.

This also unblocks the auto-update cadence question: surface a small "Auto-submit cadence" config row in `SitemapResubmissionCard` (read from the same table) so admins can set it once and the PDF reports it.

### F. Redirect Manager — last-redirected + repair hints
Small additive UI change to `RedirectManager.tsx`:
- Add `last_hit_at` and `hit_count_7d` columns (already in `seo_redirects` from the click-tracking trigger).
- Add a "Repair" button per row that runs against a redirect-checker edge function (HEAD request, follows ≤5 hops, reports final status). Inline result: ✓ 200 / ✗ 404 / ↪ chain.

## Technical Notes

- **No schema changes** are strictly required for A, C, D. Sections B / E / F use tables that already exist (`seo_canonical_mismatches`, `seo_redirects`, `seo_indexing_submissions`, `url_audit_*`); verify columns during implementation, add only missing ones via migration.
- **No design changes** — PDF layout/branding stays as-is; sections are inserted in the existing flow.
- **Performance:** live page-audit fetch is sequential with a small concurrency pool (4) and a 5s per-URL timeout; for ~117 URLs total time is ~30s. Show a progress bar in `SystemReportGenerator`.
- **Caching:** cache the live audit result in `sessionStorage` keyed by build hash so repeat downloads in the same session are instant.
- **Failure mode:** any data source that fails renders an explicit "⚠ Data source unavailable — falling back to last known snapshot" row, never silently hardcoded.

## Files Touched

- `src/components/admin/SystemReportGenerator.tsx` (major refactor — replace hardcoded blocks with live data, add new sections)
- `src/hooks/useLivePageAudit.ts` (NEW — fetch + parse pipeline)
- `src/hooks/useReportDataSources.ts` (NEW — wraps the 6 Supabase queries from section B)
- `src/components/admin/RedirectManager.tsx` (add last-hit columns + Repair button)
- `src/components/admin/SitemapResubmissionCard.tsx` (surface auto-submit cadence row)
- `supabase/functions/check-redirect/index.ts` (NEW — small edge function for the Repair button; JWT + admin-role gated per existing security memory)
- `supabase/migrations/*` (only if `seo_indexing_submissions.frequency_days` or `seo_redirects.last_hit_at` are missing — verify first)

## Out of Scope

- Visual redesign of the PDF.
- New admin pages or dashboards.
- Changes to sitemap structure, prerender plugin, RLS, schema, hreflang, canonical guard, edge functions other than the new `check-redirect`.
- Any frontend route or marketing copy changes.

## Expected Outcome

After this pass:
- PDF word counts, H1/H2/H3, schema types match the live dashboards (and the actual DOM).
- Canonical mismatches, redirect status, TN indexing, URL audit, content uniqueness, sitemap/IndexNow submissions all appear in the PDF with the same numbers as their dashboards.
- HSTS / Cloudflare / security headers show measured values, not a static note.
- Semrush keyword tracking + GSC clicks/impressions/position appear as live sections.
- Redirect Manager shows last-redirected timestamp + repair tool.

**Approve to proceed?** I can also split this: A+B (parity with dashboards) first, then C+D+E+F as a second pass — say the word.