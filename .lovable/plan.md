## Plan: Live SEO uniqueness audit for key routes

The repo already has `scripts/audit-seo-uniqueness.mjs` which does exactly this — fetches each URL from the sitemaps with no JS execution, parses raw HTML, and reports per-URL + duplicate `<title>`, `<link rel="canonical">`, and `<meta name="description">`. No new code is required; we just need to run it against the live site and review the output.

### Steps

1. **Run the audit against production**
   ```bash
   node scripts/audit-seo-uniqueness.mjs --base=https://cabschennai.in --concurrency=6
   ```
   This crawls every URL listed in `sitemap-pages.xml`, `sitemap-routes.xml`, and `sitemap-locations.xml` (~126 URLs).

2. **Also run the lighter audit** (titles only, faster sanity check):
   ```bash
   node scripts/audit-live-titles.mjs
   ```

3. **Review the generated reports**
   - `seo-audit-report.md` — human-readable failures table
   - `seo-audit-report.json` — machine-readable, includes duplicate canonical/title/description groups
   - `live-title-audit.md` — title-only summary

4. **Triage findings into three buckets**
   - **Generic title leak** (`City Cabs Chennai` returned for a route URL) → prerender plugin not injecting that path; add to `META_MANIFEST` in `scripts/vite-plugin-prerender.mjs`.
   - **Canonical mismatch / duplicate** → fix in `SEOHead.tsx` per-route or in the prerender manifest.
   - **Duplicate description** → update `routeContent.ts` / page-level Helmet to make the meta unique.

5. **Re-run the audit** after any fixes to confirm 0 failures, then commit the updated reports.

### Optional add-on (only if requested)
Wire `node scripts/audit-seo-uniqueness.mjs` into `.github/workflows/build.yml` so every deploy fails fast on duplicate/missing SEO tags.

### Notes
- No source code changes needed for the audit itself — both scripts already exist and target the exact three fields (title, canonical, meta description) you asked about.
- Script exits non-zero on any failure, so it's CI-ready as-is.
- Step 1 will hit the live site with 6 concurrent requests for ~20–30 seconds; no risk to production.
