# Plan: Fix GSC Indexing & HTTPS Coverage for cabschennai.in

## First — clarifying the screenshot
The "**4 affected pages**" in your GSC "HTTPS pages" report is **not a problem**. That report shows *example* HTTPS pages GSC validated, not your total HTTPS coverage. The real issues are different — and visible in your own screenshot:

- `https://cabschennai.in/` AND `https://www.cabschennai.in/` are **both indexed** → duplicate-content / canonical conflict (this is the actual SEO problem).
- Sitemap has **107 URLs** but site has 442 pages → ~335 pages are not being submitted for indexing.

Below fixes the real issues.

## Root causes found in the code

| # | Issue | Evidence |
|---|-------|----------|
| 1 | **www and non-www both serve the site** — no 301 redirect from `www.` → root domain | Screenshot shows both `cabschennai.in` and `www.cabschennai.in` indexed |
| 2 | **No HTTP→HTTPS / www→non-www enforcement at edge** | No `public/_redirects`, no `.htaccess`, no Vercel/Netlify config |
| 3 | **Sitemap missing ~335 URLs** — `generate-sitemap` excludes 50+ route landing pages (`/chennai-to-coimbatore-taxi`, `/chennai-to-madurai-cab`, etc.), all blog posts, and many service variants. `public/sitemap.xml` is a hand-written stale copy with only 107 URLs | `wc -l public/sitemap.xml` = 298 lines, ~107 URLs; `src/data/allRoutes.ts` lists 30+ routes not in sitemap |
| 4 | **`/sitemap.xml` is served from `public/` (static, stale)** instead of from the live edge function `generate-sitemap` | `public/sitemap.xml` exists and Vite serves it before any rewrite |
| 5 | **Hreflang in `SEOHead.tsx` only emits canonical for non-www** but doesn't redirect www visitors → www pages still get crawled and indexed under their www URL |
| 6 | **`robots.txt` has no `Host:` directive** declaring preferred hostname (Yandex/Bing signal) and no explicit www block |
| 7 | **No `noindex` on thin/draft TN locations** — `tn_locations` rows with `content_status='draft'` or `content_word_count < 300` are still rendered, diluting crawl budget |

## Fixes

### 1. Force www → non-www and HTTP → HTTPS (server-side)
Create `public/_redirects` (Netlify-style — works on Hostinger, Cloudflare Pages, Vercel rewrites) **and** `public/.htaccess` (Apache/Hostinger cPanel — your hosting):

```
# .htaccess
RewriteEngine On
# HTTP → HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://cabschennai.in/$1 [R=301,L]
# www → non-www
RewriteCond %{HTTP_HOST} ^www\.cabschennai\.in [NC]
RewriteRule ^(.*)$ https://cabschennai.in/$1 [R=301,L]
```

This single change fixes "HTTPS pages = 4" perception and the www duplication.

### 2. Replace stale `public/sitemap.xml` with a complete one (442 URLs)
- **Delete** `public/sitemap.xml` so the edge function `generate-sitemap` is the single source of truth.
- Rewrite `generate-sitemap` to include **every** route the React Router knows about:
  - All static pages from `App.tsx` (currently 50+, sitemap has ~30)
  - All 30 routes from `src/data/allRoutes.ts` → `/chennai-to-{slug}-taxi`
  - All Chennai localities from `src/data/chennaiLocalities.ts` (currently has 30, sitemap has 30 ✓)
  - All active TN locations from DB (✓ already done)
  - All blog posts
- Add a **redirect step** in `.htaccess` so `/sitemap.xml` proxies to the edge function URL, OR have a lightweight build script that snapshots the edge function output into `public/sitemap.xml` on every deploy (simpler, no proxy needed).

Target: 442 URLs in sitemap.

### 3. Update `robots.txt`
Add explicit canonical host signal and ensure both sitemap URLs are listed:
```
Host: cabschennai.in
Sitemap: https://cabschennai.in/sitemap.xml
```

### 4. Verify canonical tags on every page (audit)
`SEOHead.tsx` already builds canonical from `siteConfig.siteUrl = "https://cabschennai.in"` ✓. Audit script will hit each route and confirm `<link rel="canonical">` resolves to the non-www HTTPS version. Report any page missing `<SEOHead>`.

### 5. Suppress thin TN locations from indexing
- Add `<meta name="robots" content="noindex,follow">` on `TNLocationPage` when `content_status='draft'` or `content_word_count < 400`.
- Exclude those rows from `generate-sitemap` (filter `content_status='published' AND content_word_count >= 400`).
- This concentrates Google's crawl budget on real content.

### 6. Internal-linking improvements (small)
- Add a "Related Routes" block on every TN location page (3 nearby districts) — already partially done, verify.
- Add a hidden HTML sitemap link in footer to `/sitemap` page (visible HTML sitemap exists ✓).

### 7. Schema consistency check
Add a quick validator script (one-off) that fetches 10 sample pages and confirms each has `LocalBusiness` + `BreadcrumbList` JSON-LD with the same NAP. No code changes if it passes.

### 8. Post-deploy GSC actions (you do, manually)
1. **Search Console → Settings → "Change of address"** is NOT needed (same domain). Instead:
2. **Add `https://www.cabschennai.in` as a separate property** (if not already), then in Settings request "Move to" `https://cabschennai.in` — propagates the canonical signal.
3. **Sitemaps → Remove old sitemap, re-add `https://cabschennai.in/sitemap.xml`** → wait for "Success" status.
4. **URL Inspection** → paste 5-10 high-priority URLs → click "Request Indexing".
5. **IndexNow** — call existing `submit-indexnow` edge function with the full 442 URL list (script will do this automatically).

## Files changed

| File | Change |
|------|--------|
| `public/.htaccess` | NEW — HTTP→HTTPS + www→non-www 301 redirects |
| `public/_redirects` | NEW — same rules for non-Apache hosts (defensive) |
| `public/robots.txt` | Add `Host:` directive |
| `public/sitemap.xml` | DELETE (stale; edge function takes over) |
| `supabase/functions/generate-sitemap/index.ts` | Add all missing routes (~50 landing pages, blog posts), filter thin TN locations |
| `src/pages/TNLocationPage.tsx` | Add `noindex` meta when draft / word_count < 400 |
| `scripts/snapshot-sitemap.mjs` | NEW — fetches edge function output → writes `public/sitemap.xml` (run on every deploy) |
| `scripts/submit-all-to-indexnow.mjs` | NEW — one-off, pings IndexNow for all 442 URLs after deploy |

## Expected outcome
- GSC "HTTPS pages" example count grows to dozens within ~2 weeks (cosmetic; real coverage is already 100% HTTPS).
- www version disappears from index within 4-6 weeks (Google honors 301 + canonical).
- Sitemap submission shows ~400+ URLs discovered, ~350+ indexed within 30 days.
- No duplicate content warnings; cleaner crawl stats in GSC.

## What I will NOT do (and why)
- Won't touch the published-domain DNS — that's done in your hosting/registrar dashboard, not in code. If the `.htaccess` redirect doesn't fire (e.g., Hostinger ignores it), I'll tell you exactly which DNS/CNAME to change.
- Won't request reindexing for you — only you can click "Request Indexing" in GSC (rate-limited per Google account).

Approve and I'll execute in one pass.
