
# GSC + Bing Indexing Compliance Audit

## 1. HTTPS — Status: COMPLIANT (with one caveat)

| Check | Status | Evidence |
|---|---|---|
| HTTP → HTTPS 301 | PASS | `.htaccess` rule 1 forces HTTPS on every request |
| www → non-www 301 | PASS | `.htaccess` rule 2 |
| Single canonical host (`https://cabschennai.in`) | PASS | All sitemap URLs validated, robots.txt advertises only the non-www HTTPS sitemap |
| Trailing-slash 301 | PASS | `.htaccess` rule 3 |
| Legacy `/sitemap.xml` 301 → `/sitemap-index.xml` | PASS | `.htaccess` rule 5a |
| HSTS header | **MISSING** | No `Strict-Transport-Security` header in `.htaccess` |
| Mixed content on pages | NEEDS LIVE CHECK | All in-code links use `https://` or relative; third-party (Google Maps, fonts, Supabase) are HTTPS |

**Action:** Add `Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"` to `public/.htaccess`. This is the only remaining HTTPS-hygiene item Google/Bing penalize you for.

---

## 2. GSC Compliance Matrix

| Requirement | Status | Notes |
|---|---|---|
| Verified property | PASS | `google-site-verification` meta in `index.html` |
| Single canonical sitemap submitted | PASS | `sitemap-index.xml` only; legacy stub deleted |
| `robots.txt` allows crawl, blocks admin | PASS | |
| Canonical tags on every page | PASS | `SEOHead.tsx` per route + index.html fallback |
| Non-duplicate titles | **PARTIAL** | Routes/locality/TN now hash-rotate, but only 4–8 templates spread across 450+ URLs. Bing still flags. |
| Non-duplicate descriptions | **PARTIAL** | Same root cause |
| Mobile-friendly viewport | PASS | |
| Hreflang | PASS | `SEOHead` emits via Helmet |
| Structured data (LocalBusiness, FAQ, Breadcrumb) | PASS | |
| Indexing API hookup | PASS | `submit-google-indexing` edge function exists |
| Sitemap freshness `lastmod` | PASS | Updated 2026-05-06 |
| Prerender for SPA crawlability | **PARTIAL** | `vite-plugin-prerender.mjs` runs, but TN hub links + several internal nav blocks are still lazy-loaded → not in first-byte HTML |
| Crawled-not-indexed cleanup | PASS | 5 React `<Navigate>` routes removed; real 301s now |
| HSTS / security headers | **MISSING** | See HTTPS section |

---

## 3. Bing Webmaster Compliance Matrix

| Requirement | Status | Notes |
|---|---|---|
| Verified (`msvalidate.01`) | PASS | |
| IndexNow key + endpoint | PASS | `submit-indexnow` function + `/dd6a039fe78d4a1e9ac833c53719014a.txt` key file |
| Sitemap submitted | PASS | |
| Unique titles | **FAIL** | Bing's "Top Recommendations" actively flags this |
| Unique meta descriptions | **FAIL** | Same |
| Inbound links from high-quality domains | OFF-SITE | Out of scope for code |
| HTTPS | PASS | |
| Crawl errors | PASS | |

---

## 4. Root Causes Behind the Two Remaining FAILs

1. **Duplicate titles/descriptions** — `RoutePageTemplate` rotates 8 title templates and `LocalityPage`/`TNLocationPage` rotate 4. With 200+ routes and 30+ localities, hash collisions guarantee multiple URLs share the exact same string. Bing & GSC both treat near-identical strings as duplicates.

2. **Lazy hub links not in prerendered HTML** — `TamilNaduDistrictHubs` and parts of `PopularRoutes` are dynamic-imported; Googlebot's first parse misses them, which feeds back into "Discovered – currently not indexed" for hub pages.

---

## 5. Plan to Reach 100% Compliance

### Phase 1 — HTTPS hardening (15 min)
- Add HSTS, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` headers in `public/.htaccess`.
- Verify with `curl -I https://cabschennai.in` after deploy.

### Phase 2 — Eliminate duplicate metadata permanently (core fix)
- Build a deterministic **per-slug** generator (not template rotation) for titles & descriptions:
  - Title formula: `{from} to {to} Taxi | {distance} km · ₹{fare} · {USP}` where USP is sourced from each route's content (toll, scenic, pilgrimage, beach, hill, business). One unique string per URL guaranteed.
  - Description formula: 150–160 chars assembled from `{routeDescription.slice}` + `{bestTimeToTravel}` + dynamic price.
- Same approach for `LocalityPage` (use `chennaiLocalities.ts` landmark data) and `TNLocationPage` (district landmark).
- Add a build-time guard in `scripts/validate-sitemap.mjs`: collect every prerendered `<title>`/`<meta description>` and **fail the build if any string repeats**. This stops regression forever.

### Phase 3 — Force-render hub links into first-byte HTML
- Convert `TamilNaduDistrictHubs` from `React.lazy` to a static import in `Index.tsx` (already partially done — verify).
- In `scripts/vite-plugin-prerender.mjs`, inject the 15 TN-district `<a>` tags + top 30 route `<a>` tags into the `<noscript>` block of every prerendered page so Googlebot/Bingbot pick them up regardless of JS execution.
- Add the same hub block to `Footer.tsx` so every page ships them.

### Phase 4 — Plug remaining indexing leaks
- Run `scripts/audit-seo-uniqueness.mjs` and `scripts/audit-tn-hub-linkgraph.mjs` post-build; surface results in the admin SEO dashboard.
- Trigger `submit-google-indexing` + `submit-indexnow` for any URL whose title or description was regenerated in Phase 2 (one-off).
- Re-submit `sitemap-index.xml` in both GSC & Bing; click "Validate fix" on every open report.

### Phase 5 — Verification (after deploy)
1. `curl -I https://cabschennai.in` → expect `Strict-Transport-Security` header.
2. `curl -sL https://cabschennai.in/chennai-to-pondicherry-taxi | grep -E '<title>|description'` → unique vs `/chennai-to-vellore-taxi`.
3. View-source of `/` → confirm 15 TN district anchors visible without JS.
4. GSC → Pages → Validate fix on all open issues.
5. Bing Webmaster → SEO Reports → re-scan; "identical titles/descriptions" should drop to 0.

---

## 6. Files to Change

- `public/.htaccess` — add HSTS + security headers
- `src/pages/routes/RoutePageTemplate.tsx` — per-slug title/description generator
- `src/pages/LocalityPage.tsx` — same
- `src/pages/TNLocationPage.tsx` — same
- `src/components/Footer.tsx` — add TN-cities column
- `scripts/vite-plugin-prerender.mjs` — inject hub `<noscript>` block
- `scripts/validate-sitemap.mjs` — add uniqueness guard for titles/descriptions
- `src/pages/Index.tsx` — confirm `TamilNaduDistrictHubs` is static-imported

---

## 7. Honest Bottom Line

- **HTTPS:** Effectively compliant; only HSTS is missing.
- **GSC:** Compliant on structure; failing only on metadata uniqueness at scale.
- **Bing:** Same — IndexNow & sitemaps are fine, duplicate-text warnings are the only blocker.
- After Phases 1–3 ship, both consoles should clear all current warnings within 7–14 days of recrawl.
