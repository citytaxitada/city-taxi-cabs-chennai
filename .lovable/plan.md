## Goal

Three independent SEO verification tools to detect and prevent the duplicate-canonical regression that just collapsed 116 URLs into the homepage.

---

## 1. Crawl audit script — `scripts/audit-seo-uniqueness.mjs`

A Node script that fetches the **raw HTML** (no JS execution) of every URL in the three sitemaps and verifies uniqueness of SEO-critical tags.

For each URL it extracts from raw HTML:
- `<title>`
- `<link rel="canonical" href="...">`
- `<meta name="description" content="...">`
- `<meta property="og:title">`, `og:url`
- `<h1>` (first occurrence)

Then checks:
- **Canonical matches the URL fetched** (catches the "all canonicals point to `/`" bug).
- **Title, description, canonical are unique** across the crawl (flags duplicates with a count).
- **HTTP 200** returned (flags 3xx/4xx/5xx).
- **JSON-LD blocks present** when expected.

Outputs:
- Console summary table (PASS/FAIL counts, top duplicate groups).
- `seo-audit-report.json` written to repo root with per-URL details.
- Markdown report `seo-audit-report.md` with a failures-first section ready to paste into GSC notes.
- Non-zero exit code on any failure (so it can later be wired into CI).

CLI:
```
node scripts/audit-seo-uniqueness.mjs               # crawls https://cabschennai.in
node scripts/audit-seo-uniqueness.mjs --base=https://id-preview--...lovable.app
node scripts/audit-seo-uniqueness.mjs --concurrency=8 --limit=20
```

Uses native `fetch` with `User-Agent: Googlebot-compatible audit`, a small concurrency pool (default 5), and a 15s timeout per URL.

---

## 2. Sitemap resubmission automation — edge function `resubmit-sitemap`

New Supabase edge function `supabase/functions/resubmit-sitemap/index.ts` that:

1. **Pings sitemap-index.xml** to Google and Bing:
   - `GET https://www.google.com/ping?sitemap=https://cabschennai.in/sitemap-index.xml`
   - `GET https://www.bing.com/ping?sitemap=https://cabschennai.in/sitemap-index.xml`
2. **Submits sitemap via Search Console API** using the existing `GOOGLE_SERVICE_ACCOUNT_JSON` secret (scope `https://www.googleapis.com/auth/webmasters`):
   - `PUT https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}`
3. **Captures index-coverage status** via Search Console URL Inspection API for a sample of URLs (homepage + 5 routes + 5 localities), recording per-URL:
   - `coverageState`, `indexingState`, `userCanonical`, `googleCanonical`, `lastCrawlTime`, `pageFetchState`.
   - Specifically flags any URL where `googleCanonical !== userCanonical` (the duplicate-canonical signal we are watching for).
4. **Persists results** to a new table `sitemap_resubmission_log` (migration included):
   - `id`, `submitted_at`, `sitemap_url`, `google_ping_status`, `bing_ping_status`, `gsc_api_status`, `inspected_urls jsonb`, `duplicate_canonical_count`, `notes`.
   - RLS: only admins (via `has_role(auth.uid(),'admin')`) can read/insert; service role used by the function.

Trigger surfaces:
- **Manual button** in `src/pages/AdminSettings.tsx` → "Resubmit Sitemap & Check Indexing" calling `supabase.functions.invoke('resubmit-sitemap')`.
- **Post-deploy hook** documented in README: a curl one-liner the user can run from their deploy pipeline.
- **Optional pg_cron** weekly run (commented SQL in migration; user can enable later) — left disabled by default to avoid unexpected API quota usage.

A small admin UI card shows the latest run, the duplicate-canonical count, and a table of the 11 inspected URLs with their GSC verdicts.

---

## 3. Runtime canonical mismatch detector

In production the prerendered HTML and Helmet's runtime-injected canonical must match. Add a tiny client-side check that runs once per route after Helmet hydrates.

New file `src/lib/canonicalGuard.ts` that:
- On each route change (subscribed via a `useEffect` in `App.tsx`):
  1. Reads the canonical that arrived in the initial HTML (captured once at boot from `document.querySelector('link[rel="canonical"]')` before React hydrates, stored on `window.__INITIAL_CANONICAL__`).
  2. After a `requestIdleCallback`, reads the current canonical (Helmet-managed).
  3. If they differ — or if the current canonical does not equal `window.location.origin + window.location.pathname` — logs a `console.error` with both values, AND POSTs a structured event to a new lightweight edge function `log-seo-mismatch` that inserts into `seo_canonical_mismatches` (url, expected, actual, user_agent, occurred_at).
- Throttles per-session (one log per route per session) using `sessionStorage`.
- Disabled on `localhost` and Lovable preview hosts.

Admin surface:
- New section in `AdminSettings.tsx` → "Canonical Mismatches (last 7 days)" reading from `seo_canonical_mismatches` (RLS admin-only) so the user can spot regressions without leaving the app.

---

## Technical details

### Files created
- `scripts/audit-seo-uniqueness.mjs`
- `supabase/functions/resubmit-sitemap/index.ts`
- `supabase/functions/log-seo-mismatch/index.ts`
- `src/lib/canonicalGuard.ts`
- `src/components/admin/SitemapResubmissionCard.tsx`
- `src/components/admin/CanonicalMismatchCard.tsx`
- Migration: tables `sitemap_resubmission_log`, `seo_canonical_mismatches` (admin-only RLS).

### Files edited
- `src/App.tsx` — wire `canonicalGuard` route subscriber.
- `index.html` — small inline `<script>` at top of `<head>` to snapshot the prerendered canonical into `window.__INITIAL_CANONICAL__` before Helmet runs.
- `src/pages/AdminSettings.tsx` — mount the two new admin cards.
- `README.md` — short "Post-deploy SEO checks" section with the script and curl commands.

### Secrets
- Reuses existing `GOOGLE_SERVICE_ACCOUNT_JSON`. The Search Console API requires the service account email to be added as an Owner of `https://cabschennai.in` in Search Console — README will note this as a one-time manual step.

### Out of scope
- No changes to existing sitemap files, prerender plugin, or routes.
- No automatic deployment trigger — user still clicks Publish; the resubmission function is invoked after.

---

## After approval, expected verification flow

1. Publish.
2. Run `node scripts/audit-seo-uniqueness.mjs` — expect 116/116 unique canonicals matching their URL.
3. Click "Resubmit Sitemap" in Admin Settings — captures GSC verdicts; duplicate-canonical count should trend to 0 over 1–2 weeks.
4. Browse the live site; the canonical guard silently logs to the new table if any route ever drifts.
