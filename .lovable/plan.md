

# Fix Soft 404s, Canonical Conflicts, and Improve Indexing for 40+ Pages

## Problem Summary

| Issue | Count | Root Cause |
|-------|-------|------------|
| Soft 404s | 3 URLs | Non-existent URL variants hitting the SPA catch-all (returns 200 + thin content) |
| Canonical conflicts | 6 URLs | Query-param variants and `/shop` ghost URL getting crawled |
| Discovered - not indexed | 40 pages | SPA renders empty `<div id="root">` to Googlebot; no server-side HTML |

## Plan

### 1. Fix Soft 404s with 301 Redirects in App.tsx
Add `<Navigate>` routes for the 3 incorrect URLs that Google crawled:
- `/reliable-cab-booking-service-in-chennai` → `/reliable-cab-booking-service`
- `/reliable-cab-booking-in-chennai` → `/reliable-cab-booking-service`
- `/book-reliable-cabs-in-chennai` → `/book-reliable-cab-in-chennai`

Also add `/shop` → `/` redirect (ghost URL from screenshot).

### 2. Fix Canonical Conflicts
- `/routes?search={search_term_string}` and `/?s={search_term}` — These are query-param variants. Add a small component in `App.tsx` that strips unknown query params on mount, and the existing `SEOHead.tsx` canonical tags (which don't include query params) already handle the canonical signal. No code change needed for canonical — it's already self-referencing without query params.
- The remaining 4 conflict URLs (`/airport-transfers`, `/travel-guide`, `/chennai/besant-nagar`) are likely Google choosing the homepage as canonical because Googlebot sees identical empty HTML for all routes. This is the SPA rendering problem.

### 3. Fix the Core SPA Rendering Problem (40 "Not Indexed" Pages)
This is the critical fix. Googlebot fetches the page, gets `index.html` with an empty `<div id="root">`, and the noscript fallback only has generic content with no page-specific information. 

**Solution: Create a prerender edge function** that serves full HTML to search engine bots.

Create `supabase/functions/prerender/index.ts`:
- Detects bot User-Agents (Googlebot, Bingbot, etc.)
- For each known route, returns a complete HTML page with:
  - Proper `<title>`, `<meta description>`, `<link rel="canonical">`
  - JSON-LD structured data
  - Visible text content (H1, paragraphs, internal links)
  - For TN location pages: fetches content from database
- For non-bot requests: returns a redirect to the SPA

**However**, since the site is hosted on Lovable/static hosting, we cannot intercept requests at the server level to route bots to the edge function.

**Alternative approach — Massively expand `index.html` noscript content:**

Expand the `<noscript>` block in `index.html` to include:
- Links to ALL 40+ key pages (routes, services, TN districts, Chennai localities)
- This gives Googlebot a full link graph to discover and associate content with URLs

**Plus — Add a `_prerender` edge function** that the admin can use to generate static HTML snapshots and submit to Google via the Indexing API.

### 4. Enhance NotFound.tsx for Proper 404 Signaling
Update `NotFound.tsx` to:
- Set `<meta name="robots" content="noindex">` via Helmet
- Add a `<meta name="prerender-status-code" content="404">` tag
- This tells Google this is a real 404, not a soft 404

### 5. Expand Internal Linking in noscript Fallback
Update `index.html` noscript section to include links to all 38 TN districts, all Chennai localities, all route pages, and all service pages. This is the single most impactful change for crawler discovery.

### 6. Resubmit All URLs via IndexNow
After deploying, trigger IndexNow submission for all 442 URLs to prompt re-crawling.

## Files to Change

| File | Change |
|------|--------|
| `src/App.tsx` | Add 4 redirect routes for soft 404 URLs |
| `src/pages/NotFound.tsx` | Add noindex meta + 404 status meta + useful links |
| `index.html` | Expand noscript with links to all 442 pages |
| `public/robots.txt` | Remove `Crawl-delay` for Googlebot (slows crawl budget) |

## Technical Detail

The "Discovered - not indexed" status with "Last crawled: N/A" means Google discovered these URLs (via sitemap) but **never actually rendered them**. This is a crawl budget issue compounded by the SPA problem. The expanded noscript content and removal of Googlebot crawl-delay will help Google justify spending render budget on these pages.

