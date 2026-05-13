## Plan

### 1. Connect Google Search Console
- Call `standard_connectors--connect` with `connector_id: "google_search_console"` to surface the connection picker. You authorize the OAuth flow.
- Once linked, verify ownership of `https://cabschennai.in/` via the Site Verification API (META method): request a token, add the `<meta name="google-site-verification">` tag to `index.html`, then call verify. (Skip if you already have a verification meta tag — I'll check `index.html` first and reuse it.)
- Add the verified site to GSC and submit `https://cabschennai.in/sitemap-index.xml`.

### 2. Re-run SEO review and report remaining failures
- Call `seo_chat--list_findings` again after the GSC connection lands and surface any failing items with one-line fixes.

### 3. Verify sitemap files return 200
- Curl `https://cabschennai.in/sitemap-index.xml`, `/sitemap-pages.xml`, `/sitemap-routes.xml`, `/sitemap-locations.xml`, and `/sitemap.xml` and report status codes.
- Confirm `sitemap-index.xml` references all three child sitemaps and that `robots.txt` references the index.

### 4. Update robots.txt
Current `public/robots.txt` already blocks `/admin`, `/admin/`, `/auth`, `/reports` and references `sitemap-index.xml`. I'll:
- Keep the existing per-bot blocks (Googlebot, Bingbot, social crawlers).
- Confirm with you which additional paths (if any) you want excluded — current blocked set is `/admin`, `/auth`, `/reports`. If that's complete, no edits needed beyond confirming.

### Question for you before I implement
Are there any additional routes you want blocked from indexing beyond `/admin`, `/auth`, `/reports`? (e.g. `/review`, `/indexnow-key`, internal preview pages.) If not, robots.txt is already correct and I'll only need to verify, not edit.

### Out of scope
- No changes to sitemap generation logic or canonical configuration.
- No edits to existing page meta/SEO components.
