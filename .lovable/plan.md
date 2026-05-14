
## Deep analysis: GSC indexing failures vs. live site

### Verified root cause — `.htaccess` SPA fallback intercepts extensionless directory URLs

I tested all 9 flagged URLs from your GSC screenshots against the live site. Then your Hostinger PDF confirmed the per-route folders are deployed (`/contact`, `/airport-transfers`, `/chennai-to-bangalore-taxi`, `/travel-guide`, `/cab-booking-chennai`, `/chennai`, etc., all dated 21 hours ago). Direct fetch confirmed the per-route HTML is correct:

```
GET /contact/index.html      → 200, <title>Contact City Cabs Chennai…</title>, canonical=/contact   ✅
GET /contact/                → 200 (loads correctly)                                                  ✅
GET /contact                 → 200, <title>City Cabs Chennai – Airport Taxi…</title>, canonical=/    ❌
```

The third request is what Googlebot crawls. It returns the **homepage HTML** with `<link rel="canonical" href="https://cabschennai.in/">`, even though `/contact/index.html` exists and is correct.

**Why:** in `public/.htaccess`, rule 6 fires on `/contact` before Apache's `mod_dir` can append the trailing slash and serve `/contact/index.html`:

```apache
# 6) SPA fallback
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

`%{REQUEST_FILENAME}` for the bare URL `/contact` doesn't resolve to the directory before mod_rewrite runs (Hostinger's per-directory rewrite context evaluates it as a non-existent file). So it falls through to `dist/index.html` — the homepage prerender — every time.

### How this single bug explains every GSC issue you flagged

| GSC report | URLs | Root cause |
|---|---|---|
| **Soft 404** (3) `/contact`, `/airport-transfers`, `/chennai/porur` | URL says `/contact` but body is the homepage. URL/content mismatch + thin = soft 404. | Same bug |
| **Duplicate without user-selected canonical** (6) `/privacy-policy`, `/travel-guide`, `/chennai-to-bangalore-taxi`, `/cab-booking-chennai`, `/chennai/tambaram`, `/sri-city` | All 6 return `<link rel="canonical" href="https://cabschennai.in/">`. Google correctly sees them as duplicates of the homepage. | Same bug |
| **Duplicate, Google chose different canonical** (12) — all `www.citytaxi.co.in/*` | Old domain, not cabschennai.in. Google still has historical entries. | Not your current site — see below |
| **Page with redirect** (43) — all `www.citytaxi.co.in/*` | Old domain URLs being 301'd to the new site. | Not your current site — see below |

### Your specific question — is the "43 Page with redirect" an issue?

**No.** Every URL in screenshot 4 is on the old `citytaxi.co.in` domain. "Page with redirect" is informational, not an error — it confirms Google found the old URLs and followed your 301 to the new site, which is exactly what you want during a domain migration. Google will quietly drop those entries from the index over the next few weeks. Same for the 12 citytaxi.co.in entries under "Duplicate, Google chose different canonical".

**Action:** do **not** click "Validate fix" on those two categories. Leave them alone.

### Fix — add one rule to `public/.htaccess`

Insert this **before** rule 6 (SPA fallback). It tells Apache: if the requested path is a real directory containing `index.html`, serve it directly instead of falling through to the SPA fallback.

```apache
# 5c) Serve directory/index.html for extensionless URLs that map to a real
# directory. Without this, rule 6 (SPA fallback) wins over Apache's mod_dir
# trailing-slash redirect, causing /contact, /airport-transfers, etc. to
# serve the homepage prerender instead of their own per-route HTML.
RewriteCond %{REQUEST_FILENAME} -d
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+?)/?$ /$1/index.html [L]
```

That's the only code change. The prerender plugin, sitemap, robots.txt, deploy workflow, and FTP sync are all already correct.

### Verification after deploy

Re-run on the 9 flagged URLs and confirm each returns its own title and self-canonical:

```bash
for u in /contact /airport-transfers /chennai/porur /privacy-policy /travel-guide \
         /chennai-to-bangalore-taxi /cab-booking-chennai /chennai/tambaram /sri-city; do
  echo "=== $u ==="
  curl -sL "https://cabschennai.in$u" | grep -E '<title>|rel="canonical"' | head -2
done
```

Expect: each URL returns its own page title and `canonical="https://cabschennai.in<path>"`.

### Then in Google Search Console (you do this)

- **Soft 404 (3 pages)** → click **Validate fix**
- **Duplicate without user-selected canonical (6 pages)** → click **Validate fix**
- **Duplicate, Google chose different canonical (12 citytaxi.co.in pages)** → leave alone
- **Page with redirect (43 citytaxi.co.in pages)** → leave alone

Validation takes 7–14 days. Once it passes, also re-submit `https://cabschennai.in/sitemap-index.xml` from Sitemaps so Google re-crawls the affected URLs faster.

### Out of scope (not changed)

- `scripts/vite-plugin-prerender.mjs` — already correct
- `public/robots.txt`, sitemap files — already correct
- Deploy workflow — per-route folders already arrive on Hostinger
- The old `citytaxi.co.in` domain — separate property, no project code touches it
