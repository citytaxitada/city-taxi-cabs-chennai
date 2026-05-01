## Audit: Why Only ~10 Pages Are Indexed

I crawled the live site (`https://cabschennai.in`) and compared it to what we believed was deployed. The results are alarming.

### What Google Sees Today


| URL tested                      | Raw HTML title returned                                   | Raw canonical                 |
| ------------------------------- | --------------------------------------------------------- | ----------------------------- |
| `/`                             | "City Cabs Chennai – Airport Taxi & Outstation Cabs 24/7" | `https://cabschennai.in/`     |
| `/outstation-taxi-chennai`      | **same homepage title**                                   | `**https://cabschennai.in/**` |
| `/chennai-to-pondicherry-taxi`  | **same homepage title**                                   | `**https://cabschennai.in/**` |
| `/routes`                       | **same homepage title**                                   | `**https://cabschennai.in/**` |
| `/chennai/kilpauk`              | **same homepage title**                                   | `**https://cabschennai.in/**` |
| `/this-page-does-not-exist-xyz` | **same homepage title** (HTTP 200, not 404)               | `https://cabschennai.in/`     |


Headers also show `server: cloudflare`, `x-deployment-id: ...`, and `cache-control: no-cache` for every URL — the site is being served by the Lovable/Cloudflare edge, **not Hostinger Apache**. That means:

1. The `public/.htaccess` 301 rules **are not running**.
2. The `vite-plugin-prerender.mjs` static-HTML output **is not being deployed**.
3. Every URL returns the same homepage `index.html` until React hydrates.

### Why This Causes The Indexing Collapse

- **Duplicate content at scale**: Googlebot fetches 116 sitemap URLs and finds the same `<title>`, `<description>`, `<link rel="canonical" href="https://cabschennai.in/">` on all of them. It collapses every URL into the homepage and reports the rest as "Duplicate, Google chose different canonical" or "Crawled — currently not indexed". Only the homepage + a handful of pages where Google bothered to render JS survive.
- **Self-pointing canonical to `/**`: The fallback `index.html` hard-codes `<link rel="canonical" href="https://cabschennai.in/">`. This is the strongest possible signal that every URL **is** the homepage. The "route-agnostic" comment in the file is wrong — there are real `<title>` and canonical tags inside it (lines after the comment).
- **No 404s**: Bogus URLs return 200 OK with homepage HTML. Google sees infinite "soft 404" duplicates.
- **JS-render dependency**: GSC's "Crawled — currently not indexed" backlog grew because Google is rate-limiting JS rendering for low-PageRank URLs and never sees the React-Helmet rewritten `<head>`.

### Why Past Fixes Didn't Land

- The Vite prerender plugin was added Apr 30 but the deployment target on Lovable Cloudflare publish does not run a custom build that emits per-route `dist/<slug>/index.html` files. Even if it did, Cloudflare wouldn't serve them — it serves the SPA shell for any unknown path.
- The sitemap pruning (205 → 116 URLs) made things worse short-term because Google honored the "removed" pages while the surviving 116 still all looked like the homepage.

### Indexed-pages estimate


| Bucket                                                              | URLs                                       |
| ------------------------------------------------------------------- | ------------------------------------------ |
| In sitemap                                                          | 116 (23 pages + 48 routes + 45 localities) |
| Currently indexed (per your message)                                | ~10                                        |
| At risk of further drop unless we fix the duplicate-canonical issue | the remaining ~106                         |


---

## Recovery Plan

The single highest-impact fix is **removing the homepage title/description/canonical from `index.html**` so the SPA shell stops impersonating the homepage on every URL. Combined with a real prerender step that actually runs on the deploy used here, indexed pages should recover within 2–4 weeks.

### Step 1 — Make `index.html` Truly Route-Agnostic (immediate, biggest impact)

Strip these lines from `index.html`:

```
<title>City Cabs Chennai – Airport Taxi & Outstation Cabs 24/7</title>
<meta name="description" content="Book reliable cabs in Chennai…" />
<link rel="canonical" href="https://cabschennai.in/" />
<meta property="og:title" …>
<meta property="og:description" …>
<meta property="og:url" content="https://cabschennai.in/" />
<meta name="twitter:title" …>
<meta name="twitter:description" …>
<script type="application/ld+json">{LocalBusiness for homepage}</script>
```

Replace with a neutral placeholder title only ("City Cabs Chennai") and **no canonical, no description, no OG, no JSON-LD in the static shell**. React Helmet then writes the correct values for every route, including `/`. This single change stops Google from collapsing every URL into the homepage.

### Step 2 — Build-Time Static Pre-render (proper fix)

The current `scripts/vite-plugin-prerender.mjs` only writes `dist/<slug>/index.html`. That's correct for Apache but **Cloudflare-style hosting** needs either:

- (a) `_routes.json` / `_redirects` mapping each slug to its prerendered file, or
- (b) `<slug>.html` at the root of `dist/` (Cloudflare Pages serves `/foo` from `dist/foo.html` automatically).

We will switch the plugin to write **both**: `dist/<slug>.html` AND `dist/<slug>/index.html`, plus a `public/_redirects` file that maps `/foo → /foo.html  200` so the static file is served before the SPA fallback. That guarantees Googlebot gets full HTML on first byte regardless of host.

### Step 3 — Real 404 Page

Add `dist/404.html` (with `<meta name="robots" content="noindex">` and an HTTP 404 status hint) and a `_redirects` rule `/* /404.html 404` for unknown paths. Today every unknown URL returns 200 + homepage, polluting Google's index with infinite phantom URLs.

### Step 4 — Reduce Duplicate-Canonical Risk Further

- Remove the homepage `LocalBusiness` JSON-LD from `index.html` static fallback. Only the per-page Helmet-injected version should exist (otherwise Googlebot sees two LocalBusiness schemas on `/` and one on every other URL).
- Confirm `SEOHead.tsx` always emits a unique `<link rel="canonical">` per route and that `og:url` matches.

### Step 5 — Re-prime Indexing

After deployment:

- Resubmit `sitemap-index.xml` in GSC.
- Use the existing `submit-google-indexing` and `submit-indexnow` edge functions to push the 23 tier-1/2 pages and top 20 routes for priority recrawl.
- In GSC → Pages → "Duplicate without user-selected canonical" → click **Validate Fix** on the affected URLs.

### Files Touched


| File                                | Change                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------- |
| `index.html`                        | Strip homepage-specific title/desc/canonical/OG/JSON-LD; keep neutral shell only |
| `scripts/vite-plugin-prerender.mjs` | Emit `dist/<slug>.html` in addition to `dist/<slug>/index.html`                  |
| `public/_redirects` (new)           | Map prerendered slugs to `.html` files; SPA fallback last; 404 catch-all         |
| `public/404.html` (new)             | Real 404 with `noindex`                                                          |
| `vite.config.ts`                    | Confirm prerender plugin is in production build chain                            |


### Expected Recovery


| Metric                                        | Today   | +14 days | +30 days |
| --------------------------------------------- | ------- | -------- | -------- |
| Indexed pages                                 | ~10     | 40-60    | 90-110   |
| "Duplicate, Google chose different canonical" | high    | falling  | minimal  |
| Soft 404s                                     | growing | 0        | 0        |
| Avg position                                  | ~14.9   | 12-13    | 10-11    |


### What I Need From You To Proceed

Approve this plan and I'll switch to build mode and execute Steps 1-5 in one pass. No content changes to your routes/localities are required — this is purely a delivery-layer fix.  
Make a double check before implementing.