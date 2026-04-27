## What Google is telling us

Google Search Console flagged: **"Duplicate without user-selected canonical."**

That message means Googlebot found **two or more URLs that look like the same page**, and **none of them declared a clear canonical** that Google trusted. Google then refused to index any of them and chose its own canonical.

After auditing the codebase, the root causes are clear and fixable.

---

## Root causes (ranked by impact)

### 1. Every URL ships the **homepage HTML** before React hydrates  ← biggest cause
`index.html` is one file shared by all 113+ routes. Inside it we hard-code:

- `<title>Cabs in Chennai | Outstation Taxi | Book Now</title>`
- `<meta name="description" content="Book cabs in Chennai…">`
- `<meta property="og:url" content="https://cabschennai.in/" />`
- A `#root` pre-render block whose `<h1>` says *"Cabs in Chennai — Outstation Taxi & Airport Transfers"*

When Googlebot fetches `/chennai-to-pondicherry-taxi`, the **raw HTML it sees first is the homepage**. Only after JS executes does react-helmet swap in the route-specific title and canonical. Many crawls (especially the second-pass renderer + bots like Bing/AI crawlers) compare the raw HTML across URLs, see the **same homepage `<h1>`, title, OG URL, and pre-render block**, and bucket them as duplicates of `/`.

### 2. Two competing canonicals on most pages
On `LocalityPage`, `TNLocationPage`, `RoutePageTemplate`, etc. we render **both**:
```tsx
<SEOHead path={`/chennai/${slug}`} />   // injects <link rel="canonical" href="…/chennai/slug">
<Helmet>
  <link rel="canonical" href={canonicalUrl} />   // injects ANOTHER canonical
</Helmet>
```
Two `<link rel="canonical">` tags = Google picks one or ignores both ("user-selected canonical" rejected).

### 3. Hard-coded `og:url = "https://cabschennai.in/"` in `index.html`
Even after react-helmet runs, the **static** `og:url` from index.html remains because we never override it on every page. Social/canonical signals point home from every route → duplication.

### 4. `og:updated_time` and `<meta name="date">` in index.html are static (`2026-04-07`)
Conflicts with the dynamic `dateModified` injected by `SEOHead`. Mixed freshness signals weaken canonical trust.

### 5. Sitemap still lists routes whose canonical the page itself does not assert cleanly
E.g. `/cab-booking-chennai`, `/airport-transfers`, every `/chennai-to-{dest}-taxi`. If the page renders homepage HTML first AND a duplicate canonical second, GSC marks them "Duplicate without user-selected canonical" and skips indexing.

### 6. Trailing-slash & www variants
`.htaccess` and `_redirects` handle these in production, but **Lovable preview / Hostinger DNS-only setups** sometimes don't apply them in time. Worth re-verifying after deploy.

---

## The fix (4 surgical changes)

### Fix A — Make `index.html` route-agnostic (kill the duplicate signals)

In `index.html`:
1. **Remove** the hard-coded `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta property="og:url">`, `<meta property="og:image">` (and `og:updated_time`), `<meta name="twitter:url">`, `<meta name="date">`, `<meta name="last-modified">`. These get overridden by react-helmet — the static copies confuse Googlebot.
2. **Keep** only the absolute minimum boot HTML: charset, viewport, favicon, preconnect, critical CSS, google-site-verification, msvalidate. A *generic* `<title>City Cabs Chennai</title>` stays as a fallback only.
3. **Replace** the homepage-flavored `#root` pre-render (`<h1>Cabs in Chennai — …</h1>`) with a **neutral skeleton** — just the logo + a generic "Loading…" card. No route-specific copy. This way the raw-HTML for every URL no longer reads like the homepage.
4. **Strip** the homepage-only `<noscript>` block down to a generic NAP + sitemap link (no service/route lists). Move the rich noscript content into `pages/Index.tsx` so it appears only on `/`.

### Fix B — One canonical per page (remove duplicate `<link rel="canonical">`)

In every page that currently renders both `<SEOHead path={…} />` and a manual `<Helmet><link rel="canonical">` (`LocalityPage`, `TNLocationPage`, `RoutePageTemplate`, plus any service pages doing the same):

- **Delete** the manual `<link rel="canonical" href={canonicalUrl} />` line. `SEOHead` already emits the correct canonical from `path`.
- **Keep** the manual `<meta property="og:url">` so Open Graph stays correct, but make sure it matches the SEOHead canonical exactly (same case, no trailing slash, no query string).

Audit list (verified via grep):
- `src/pages/LocalityPage.tsx` line 152
- `src/pages/TNLocationPage.tsx` line 579
- `src/pages/routes/RoutePageTemplate.tsx` line 217

### Fix C — Tighten redirects so duplicate URL variants never reach Google

Verify and add (already mostly in `.htaccess`/`_redirects` but worth double-checking once Hostinger serves):
- `http://` → `https://` 301
- `www.` → non-`www` 301
- trailing slash strip 301 (`/about/` → `/about`)
- Uppercase paths → lowercase 301 (new — add `RewriteCond %{REQUEST_URI} [A-Z]` rule)
- `/index.html` → `/` 301 (some crawlers hit it directly)

### Fix D — Re-submit a clean sitemap and request validation

After A/B/C are deployed:
1. Bump `<lastmod>` on every entry in `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` to today.
2. Re-submit `https://cabschennai.in/sitemap-index.xml` in GSC.
3. In GSC → "Pages" → click each "Duplicate without user-selected canonical" URL → **Validate Fix**.

---

## Deep page-indexing audit (deliverable)

I'll also generate a downloadable report `/mnt/documents/indexing-audit.md` covering the full Google Search Console **Page Indexing** view, with a row per status:

| GSC status | What it means | Likely URLs on cabschennai.in | Action |
|---|---|---|---|
| **Indexed** | Live in Google | homepage + top routes | Monitor CTR |
| **Duplicate without user-selected canonical** | THIS ALERT | likely most route pages | Apply Fix A+B |
| **Duplicate, Google chose different canonical** | We say A is canonical, Google picked B | possible www / trailing-slash variants | Apply Fix C |
| **Crawled – currently not indexed** | Low-quality signal | thin TN taluk pages (already noindex) | Confirm noindex |
| **Discovered – currently not indexed** | Crawl budget | deep TN URLs in `_redirects` | Confirm 301s fire |
| **Page with redirect** | 301'd | `/book-reliable-cab-in-chennai` etc. | Expected — no action |
| **Soft 404** | Page returns 200 but looks empty | possible old ghost URLs | Verify 301 chain |
| **Excluded by 'noindex' tag** | Intentional | `/sri-city`, `/travel-guide`, `/review`, `/admin` | Expected — no action |
| **Blocked by robots.txt** | Intentional | `/admin`, `/auth`, `/reports` | Expected — no action |
| **Not found (404)** | Real 404 | `/shop`-style ghosts | Add 301 to `_redirects` |
| **Server error (5xx)** | Hosting issue | none expected | Monitor |

The report will list the **exact GSC URL Inspection** steps to run on three sample URLs (`/`, `/chennai-to-pondicherry-taxi`, `/chennai/anna-nagar`) so you can confirm each one passes after the fix.

---

## Files that will change

```text
index.html                                 (strip route-specific tags, neutral pre-render)
src/pages/Index.tsx                        (move homepage <noscript> content here as needed)
src/pages/LocalityPage.tsx                 (remove duplicate canonical line)
src/pages/TNLocationPage.tsx               (remove duplicate canonical line)
src/pages/routes/RoutePageTemplate.tsx     (remove duplicate canonical line)
public/.htaccess                           (add lowercase-redirect rule, /index.html → /)
public/_redirects                          (mirror the same)
public/sitemap-pages.xml                   (bump lastmod)
public/sitemap-routes.xml                  (bump lastmod)
public/sitemap-locations.xml               (bump lastmod)
/mnt/documents/indexing-audit.md           (NEW — deliverable audit report)
```

---

## Why this will resolve the GSC alert

After Fix A, Googlebot's first paint of `/chennai-to-pondicherry-taxi` is **no longer identical** to `/`. After Fix B, that page declares **exactly one** canonical (`https://cabschennai.in/chennai-to-pondicherry-taxi`). After Fix C, no URL variant can sneak in. After Fix D, GSC re-crawls with the corrected signals and the "Duplicate without user-selected canonical" bucket should drain to zero within 1–2 crawl cycles (typically 7–14 days).

Approve and I'll implement all four fixes in one pass and drop the audit report into `/mnt/documents/`.