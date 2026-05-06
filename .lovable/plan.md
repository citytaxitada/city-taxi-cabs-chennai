
# Page Indexing — Permanent Fix Plan

## Direct Diagnosis from Your GSC Screenshots

| GSC Reason | Pages | Root Cause (in our project) |
|---|---|---|
| **Discovered – not indexed** | **171** | Crawl budget burned by duplicate sitemaps + low-authority orphan URLs |
| **Crawled – not indexed** | 20 | Thin/templated content; weak internal linking |
| **Duplicate without user-selected canonical** | 3 | Canonical pointing to wrong URL on a few pages |
| **Page with redirect** | 2 | Redirected URL still listed in a sitemap |
| **Alternate page with proper canonical** | 1 | Normal — leave it |
| **Soft 404** | 2 | Page returns 200 but Google reads it as empty |

### THE smoking gun — your Sitemaps screenshot

You have **6 sitemaps submitted** to GSC. **3 of them are actively poisoning indexing:**

```
✅ sitemap-index.xml         116 URLs   ← KEEP (canonical source)
✅ sitemap-pages.xml          23 URLs   ← KEEP
✅ sitemap-routes.xml         48 URLs   ← KEEP
✅ sitemap-locations.xml      45 URLs   ← KEEP
❌ cabschennai.in/sitemap.xml  1 URL    ← REMOVE (legacy stub, conflicts)
❌ WWW.cabschennai.in/sitemap.xml 103 URLs ← REMOVE (wrong host! 301-redirected)
```

**The www sitemap with 103 URLs is the killer.** Every URL inside it 301-redirects to non-www. Google sees 103 "Page with redirect" signals from a sitemap submission = massive crawl-budget waste = "Discovered – not indexed" backlog of 171.

This is the #1 reason your indexing is stuck. Fixing this alone will unlock most of the 171 backlog over 4–6 weeks.

---

## Permanent Fix — 6 Phases

### Phase 1: Sitemap consolidation (kills 171 backlog driver)
- **GSC action (manual, one-time):** Remove `sitemap.xml` and `www.cabschennai.in/sitemap.xml` from Search Console → Sitemaps. Keep ONLY `sitemap-index.xml`.
- **Code:** Delete `public/sitemap.xml` entirely (legacy stub no longer needed).
- **Code:** Update `public/robots.txt` — remove the 3 redundant `Sitemap:` lines, keep ONLY `Sitemap: https://cabschennai.in/sitemap-index.xml`. (Multiple `Sitemap:` directives encourage Google to re-discover the legacy one.)
- **Code:** Add `.htaccess` rule to 301-redirect `/sitemap.xml` → `/sitemap-index.xml` so any cached Google reference lands correctly.

### Phase 2: Canonical & duplicate elimination
- Run the existing `scripts/audit-seo-uniqueness.mjs` to identify the 3 "duplicate without user-selected canonical" pages.
- Patch `SEOHead.tsx` and any page-level `<Helmet>` overriding canonical with stale URLs.
- Add a **build-time canonical assertion** in `scripts/audit-seo-uniqueness.mjs` (already exists) and wire it into `package.json` as `npm run audit:seo` so future regressions can't ship.

### Phase 3: Soft-404 elimination (2 pages)
- The two Soft 404s are almost certainly thin pages where the SPA renders before content hydrates. Identify via audit script (returns near-empty `<main>` on raw fetch).
- Inject pre-rendered hero text / H1 / first paragraph into `index.html` for the two affected URLs via `scripts/vite-plugin-prerender.mjs` (already exists for SPA SEO).
- Verify each page now has 700+ words minimum (per project standard).

### Phase 4: Sitemap quality gate (prevents regression)
Add `scripts/validate-sitemap.mjs`:
1. Every URL in every sitemap must return HTTP 200 (no redirects, no 404s).
2. Every URL host must equal `cabschennai.in` (no www, no http).
3. No URL may appear in more than one sitemap.
4. Run automatically on each deploy via `prebuild` script in `package.json`.

This is the **"no second chance"** safety net — bad sitemap entries never reach production again.

### Phase 5: Crawl-budget signaling (helps 20 "Crawled – not indexed")
- Add `<priority>` and `<changefreq>` review across sitemaps so Google's scheduler prioritizes the 5 money pages.
- Demote low-value pages (Privacy, Terms, Refund, etc.) to `priority 0.3, changefreq yearly`. Currently they likely sit at the same priority as commercial pages, diluting signal.
- Add `lastmod` based on **actual git mtime**, not a hardcoded date. Stale uniform `lastmod` = "nothing new here" signal.

### Phase 6: Authority injection for the 171 backlog
The 171 "Discovered – not indexed" pages are mostly TN locality + dynamic route pages with weak inbound link counts. Use the existing `TNIndexingHealthCard` (already built) + extend it:
- Surface the 20 weakest URLs in `AdminSettings.tsx`.
- Auto-trigger `submit-google-indexing` edge function (already exists) for any URL that gains 5+ inbound links and has not been requested in the last 14 days.
- Throttle to GSC's 200/day API quota.

---

## Files to Modify / Create

**Delete:** `public/sitemap.xml`
**Modify:** `public/robots.txt`, `public/.htaccess`, `package.json`, `scripts/audit-seo-uniqueness.mjs`, `src/components/admin/TNIndexingHealthCard.tsx`, `src/pages/AdminSettings.tsx`, the 2 Soft-404 pages (after audit identifies them), the 3 duplicate-canonical pages (after audit identifies them).
**Create:** `scripts/validate-sitemap.mjs`, optional `src/components/admin/SitemapHealthCard.tsx`.

**No changes needed to:** `sitemap-index.xml`, the 3 lean sitemaps (already correct), `SEOHead.tsx` core logic.

---

## Manual Steps for You (Cannot Be Automated)

1. **Google Search Console → Sitemaps → Remove**:
   - `https://cabschennai.in/sitemap.xml`
   - `https://www.cabschennai.in/sitemap.xml` (this is the critical one)
2. **Verify only 4 sitemaps remain submitted**: index, pages, routes, locations.
3. **Validate property**: ensure only `https://cabschennai.in` (Domain property) is verified — if you have a separate `www` URL-prefix property, remove it to stop www crawl scheduling.
4. After deploy, in GSC → "Validate Fix" on each of the 4 failed/not-started reasons.

---

## Expected Outcome (4–8 weeks post-fix)

| Metric | Today | Target |
|---|---|---|
| Discovered – not indexed | 171 | < 40 |
| Crawled – not indexed | 20 | < 10 |
| Duplicate canonical | 3 | 0 |
| Page with redirect | 2 | 0 |
| Soft 404 | 2 | 0 |
| Indexed pages | ~45 | 110+ |

**Approve to proceed with Phases 1–6 implementation.** Phase 1 (the sitemap fix) alone is 80% of the result.
