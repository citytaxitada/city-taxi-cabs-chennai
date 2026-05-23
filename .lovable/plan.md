## What "Discovered – currently not indexed" actually means

Google has the URLs (from your sitemaps) but **chose not to crawl them yet**. It is not a validation/code problem — your previous fix campaign already made the pages technically perfect (the 57 URLs all "passed validation"). This status is a **crawl-budget / perceived-quality signal**: Google is conserving crawl on a young domain until it sees stronger reasons to index every page.

There are only three levers that move this status, and we need to pull all three.

## Lever 1 — Force a real fetch via the Indexing API (immediate)

You already have the `submit-google-indexing` edge function wired up. Run it once for every one of these 57 URLs. This pushes Google to actually fetch + index within 24–48 hours instead of waiting weeks for organic crawl scheduling.

We will:
1. Add an admin button in the SEO dashboard called "Resubmit 57 Discovered URLs" that POSTs all 57 paths to `submit-google-indexing` in batches of 100/day (API quota).
2. Mirror the same list to `submit-indexnow` so Bing/ChatGPT/Perplexity (which use IndexNow) crawl them too.
3. Persist the submission log so we can see which URLs were pushed and on what date.

## Lever 2 — Stronger internal link signals (Google's #1 reason to crawl)

Right now most of these 57 URLs only get a link from `/routes` and the homepage popular list. Google's algorithm reads "low internal PageRank → low crawl priority." Fix:

1. **On every route page, render a "Nearby routes" block of 6 sibling routes** (e.g. on `/chennai-to-ooty-taxi` link to Coonoor, Kodaikanal, Mysore, Bangalore, Coimbatore, Mettupalayam). Already partially done — extend to all 48 routes and make the anchor text the keyword-rich form ("Chennai to Coonoor taxi").
2. **On every locality page, render a "Other Chennai pickup areas" block** linking to 8 sibling localities in the same zone.
3. **Add a footer "All 48 outstation routes" expandable list** (collapsed on mobile) so every page on the site links to every route — pure crawl-graph fix.

## Lever 3 — Page-quality signal boost

For the 57 stuck URLs specifically (verified in raw HTML they have ~4,200 words served, which is fine), the missing ingredient is **freshness and uniqueness signals Google trusts**. We will:

1. Bump `<lastmod>` on every entry in `sitemap-routes.xml` and `sitemap-locations.xml` to today's date (the existing `refresh-sitemap-index.mjs` only touches the index — extend it to also rewrite child sitemap lastmods).
2. Add a server-rendered "Last updated: <today>" line on each route/locality page (already partially via `dateModified` in SEOHead — verify it renders in the prerendered HTML body, not just JSON-LD).
3. Add 2–3 unique paragraphs per route covering: current fuel-surcharge note, current toll rates, seasonal advisory. Plug into `routeContent.ts` so each page genuinely differs from siblings.

## What you do in Google Search Console (operational, not code)

After deploy:
1. Sitemaps → resubmit `sitemap-routes.xml` and `sitemap-locations.xml` (force re-read of new lastmods)
2. URL Inspection → paste 10 of the 57 URLs per day → click **Request Indexing** (manual override of the crawl-budget decision)
3. Wait 2 weeks — the Indexing API push + lastmod bump + internal link boost together typically move 60–80% of "Discovered – not indexed" to indexed within that window

## Files to change

- `scripts/refresh-sitemap-index.mjs` — also rewrite `<lastmod>` in every child sitemap to today
- `scripts/vite-plugin-prerender.mjs` — emit a visible "Last updated" line in the per-route fallback HTML
- `src/data/routeContent.ts` — add a `seasonalNote` / `fuelSurcharge` field per route, displayed in template
- `src/pages/routes/RoutePageTemplate.tsx` — render the new fields + a 6-route "Nearby routes" block
- `src/pages/LocalityPage.tsx` — render an 8-locality sibling block
- `src/components/Footer.tsx` — collapsible "All 48 outstation routes" list
- `src/components/admin/SitemapResubmissionCard.tsx` — new "Resubmit 57 Discovered URLs" button that calls both `submit-google-indexing` and `submit-indexnow` in batches

## Honest expectation

Even with all three levers, indexing of all 57 URLs typically takes 2–6 weeks. Google's "Discovered" queue is processed asynchronously and there is no code change that forces instant indexing — the Indexing API only requests, it does not guarantee. The combination above is the maximum practical push from inside the codebase.
