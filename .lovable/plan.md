# Canonical Telemetry vs GSC — Read-Only Forensic Reconciliation

## 1. What the CRM telemetry actually measures

Implementation chain: `index.html` inline snapshot → `src/lib/canonicalGuard.ts` → `supabase/functions/log-seo-mismatch` → table `seo_canonical_mismatches` → `src/hooks/useReportDataSources.ts` (last-7-days read).

- **Expected** is computed purely from `window.location.pathname` (`SITE + path`, alias map for `/sullurpet`). It is never read from the page, so it can never disagree with the URL — it is not evidence of anything.
- **Actual** is `document.querySelector('link[rel=canonical]')` (last node) read inside `requestIdleCallback(timeout 2500)`, with up to 6 × 250 ms retries.
- **Initial** is `window.__INITIAL_CANONICAL__`, snapshotted by the inline script in `index.html` before hydration.
- **"—" in the CRM = SQL NULL = the guard found NO canonical link element in the DOM at read time.** It does not mean "a wrong canonical was found".
- The mismatch condition is `!actual || norm(actual) !== norm(expected) || (initial && ...)`. So **a missing canonical is classified identically to a wrong canonical** — that is the single behaviour that produces all eight "—" rows.
- Reports are client-side only, fire once per path per session, and rows persist in the database across deployments — the CRM's "live" list is just the last 7 days of rows, not a re-test of current production.
- The guard compares the **hydrated DOM only** (post-idle), never the raw prerendered HTML directly (it only keeps the `initial` snapshot value for drift).
- The guard's noindex skip reads `meta[name=robots]`. On prerendered pages that meta carries `data-prerender="1"` and is **removed** by `cleanupPrerenderTags()` in `src/main.tsx` at idle — so by the time the guard runs, the noindex exemption can already be gone.

### Why "—" appears on healthy pages
`cleanupPrerenderTags()` deletes every `[data-prerender="1"]` node except `<title>` at `requestIdleCallback(timeout 800)`. The prerendered `<link rel="canonical" data-prerender="1">` is therefore removed. If Helmet's route chunk has not yet committed its own canonical (lazy chunk, throttled/limited crawler JS — every "—" row's user-agent is **bingbot**), the document momentarily has zero canonicals and the guard logs `actual = NULL`. This is a **telemetry race, measured only by non-Google bots**.

## 2. Production evidence (live fetch, this session)

| URL | HTTP | Raw-HTML canonical | Title | Robots | Prerendered | Sitemap |
|---|---|---|---|---|---|---|
| /tamil-nadu/thiruvallur *(the actual CRM row)* | 200 | self | Thiruvallur District Cab Service | index,follow | yes | sitemap-long-tail |
| /tamil-nadu/tiruvallur *(alt spelling)* | 200 | **none** (SPA shell) | homepage title | index,follow | **no** | not present |
| /tamil-nadu/coimbatore | 200 | self | Coimbatore District… | index,follow | yes | yes |
| /tamil-nadu/krishnagiri | 200 | self | Krishnagiri District… | index,follow | yes | yes |
| /tamil-nadu/villupuram | 200 | self | Villupuram District Cab Service · 160 km from ₹2,900 | index,follow | yes | yes |
| /tamil-nadu/viluppuram *(the actual CRM row spelling)* | 200 | **none** (SPA shell) | homepage title | index,follow | **no** | not present |
| /tamil-nadu/chennai | 200 | self | Chennai District Cab Service | **noindex,follow** | yes | not in sitemap (correct) |
| /tamil-nadu/thoothukudi | 200 | self | Thoothukudi District… | index,follow | yes | yes |
| /tamil-nadu/karur | 200 | self | Karur District… | index,follow | yes | yes |
| / | 200 | **none in static head by design** (Helmet owns it; `index.html` deliberately carries no canonical to avoid duplicate-canonical) | correct homepage title + `prerender-h1` | index,follow | injector | yes |
| /chennai/kilpauk | 200 | self | Kilpauk Cab Service · central… | index,follow | yes | sitemap-priority |

Note: the CRM rows are stored under `/tamil-nadu/thiruvallur` and `/tamil-nadu/viluppuram`; the dashboard labels in the request (`tiruvallur`, `villupuram`) are display readings, not the stored URLs.

## 3. /tamil-nadu/tiruvallur — GSC "user-declared canonical = /tamil-nadu"
This spelling is **not a route, not prerendered and not in any sitemap** (GSC itself says "no referring sitemap"). It resolves to the SPA fallback; after hydration the TN location page finds no matching slug and Helmet declares the parent hub `/tamil-nadu`. That is a legacy/external URL being handled by fallback behaviour, not a defect in the current prerender architecture, and Google selecting the inspected URL means it never applied that canonical. The indexable page is the prerendered `/tamil-nadu/thiruvallur`, which is self-canonical.

## 4. /tamil-nadu/villupuram — Soft 404
Current production response is a full prerendered page: 200, self-canonical, unique title/description, real `<h1>` "Chennai to Villupuram Taxi & Cab Service", robots index,follow, present in `sitemap-long-tail.xml`. Nothing in the HTTP/HTML/canonical/robots layer causes a Soft 404. The plausible remaining causes are (a) a stale crawl of the pre-prerender SPA shell, or (b) Google's page-quality classification of a thin district page. Neither is provable from application code, and no current technical defect exists on this URL. The adjacent `/tamil-nadu/viluppuram` spelling *does* serve the bare SPA shell with homepage metadata — if Google crawled that variant it would be a textbook Soft 404, but it is not in any sitemap or internal link.

## 5. /chennai/kilpauk
Last crawl 12 Mar 2026 predates the current prerender/META_MANIFEST architecture. Current response is healthy: 200, prerendered, self-canonical, unique title, real H1, indexable, listed in `sitemap-priority.xml`. Stale-crawl case only.

## 6. /sitemap.txt and /sitemap_index.xml
Both rows show `Actual = https://cabschennai.in/`. These are non-HTML resources; the Lovable SPA fallback served an HTML shell to the crawler (meta-externalagent), whose Helmet canonical resolved to the origin root. Canonical link elements are meaningless for XML/TXT, and the guard has no resource-type exclusion. **Pure instrumentation artifact.** No canonical tags should be added to these resources.

## 7. Reconciliation table

| URL | CRM Expected | CRM Actual | CRM interpretation | Raw canonical | Hydrated canonical | GSC | Sitemap | Route class | Confirmed defect | Root cause | Recommended action |
|---|---|---|---|---|---|---|---|---|---|---|---|
| /tamil-nadu/thiruvallur | self | — | false positive | self | self (after Helmet) | crawled/not indexed on alt spelling | yes | indexable | No | guard read during prerender-tag cleanup window (bingbot) | none |
| /tamil-nadu/coimbatore | self | — | false positive | self | self | — | yes | indexable | No | same | none |
| /tamil-nadu/krishnagiri | self | — | false positive | self | self | — | yes | indexable | No | same | none |
| /tamil-nadu/viluppuram | self | — | not a route | none | /tamil-nadu (hub) | Soft 404 reported on `villupuram` | no | unregistered slug → SPA fallback | No (no linked/sitemapped URL) | alt spelling with no prerender entry | none |
| /tamil-nadu/villupuram | n/a | n/a | n/a | self | self | Soft 404 | yes | indexable | No | stale crawl or Google quality call | none |
| /sitemap.txt | self | https://cabschennai.in/ | instrumentation artifact | n/a | n/a | n/a | n/a | utility resource | No | guard has no resource-type exclusion | none |
| /sitemap_index.xml | self | https://cabschennai.in/ | instrumentation artifact | n/a | n/a | n/a | n/a | utility resource | No | same | none |
| /tamil-nadu/chennai | self | — | false positive | self | self | — | correctly absent | **noindex** | No | noindex meta carries `data-prerender` and is stripped before the guard's noindex skip runs | none |
| /tamil-nadu/thoothukudi | self | — | false positive | self | self | — | yes | indexable | No | cleanup/Helmet race | none |
| /tamil-nadu/karur | self | — | false positive | self | self | — | yes | indexable | No | cleanup/Helmet race | none |
| / | self | — | false positive | none by design | Helmet self-canonical | — | yes | indexable | No | static head intentionally canonical-free; bot read before Helmet committed | none |
| /tamil-nadu/tiruvallur | n/a | n/a | n/a | none | /tamil-nadu | user-declared /tamil-nadu, Google chose inspected URL | no | unregistered slug | No | legacy/external spelling on SPA fallback | none |
| /chennai/kilpauk | n/a | n/a | n/a | self | self | crawled 12 Mar 2026, not indexed | yes | indexable | No | crawl predates current architecture | none |

## 8. Conclusion
Zero of the ten CRM rows corresponds to a wrong canonical in production. Every content URL that is sitemapped and internally linked serves 200 with a correct self-referencing canonical, unique title/description and a real H1. The "—" values are NULL readings produced by the guard's own cleanup/Helmet timing on JS-limited bots, and the two sitemap rows are resource-type instrumentation noise. The GSC items are a stale crawl (`/chennai/kilpauk`), an unregistered alternate spelling (`/tamil-nadu/tiruvallur`), and a quality/stale classification (`/tamil-nadu/villupuram`) — none traceable to current code. `/airport-transfers` is healthy and untouched.

No files, settings, redirects, routing, database rows, metadata, sitemaps or deployment configuration were changed.

**A) NO CURRENT CODE FIX — telemetry/GSC stale-data issue**
