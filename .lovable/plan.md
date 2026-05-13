# Next steps plan

Goal: get cabschennai.in fully indexed in Google Search Console (GSC), tidy the deploy pipeline, then move on to a roadmap feature.

## Phase 1 — GSC indexing push (highest priority)

Your site is live and the sitemap infra already exists (`public/sitemap-index.xml`, `sitemap-routes.xml`, `sitemap-locations.xml`, `sitemap-pages.xml`). The work is operational + a few code checks.

1. **Verify property in GSC** (you do this in GSC UI)
  - Confirm `https://cabschennai.in` is verified as a Domain property (preferred) or URL-prefix property. - Both verified properly.
  - If not verified, I can generate a meta-tag verification token via the connector and embed it in `index.html`.
2. **Submit sitemap index in GSC**
  - Submit `https://cabschennai.in/sitemap-index.xml` under Sitemaps.
  - Confirm child sitemaps (routes, locations, pages) are discovered.
3. **Code-side indexing health check** (I do this)
  - Run `scripts/validate-sitemap.mjs` to confirm all URLs in sitemaps return 200.
  - Verify `public/robots.txt` references the sitemap index and does not block important paths.
  - Verify canonical tags resolve to `https://cabschennai.in` (non-www) on key pages.
  - Verify SPA pre-rendering (`scripts/vite-plugin-prerender.mjs`) is producing per-route `index.html` files in `dist/` so Googlebot sees server-rendered content.
4. **Trigger IndexNow + Google Indexing API**
  - Use existing edge functions `submit-indexnow` and `submit-google-indexing` to ping search engines for the top 30–50 priority URLs (homepage, top routes, top localities).
5. **Monitor**
  - Use admin SEO dashboard (`SEODashboard.tsx`, `URLAuditDashboard.tsx`) to track coverage over the next 7–14 days.

## Phase 2 — Pipeline hardening (quick wins, ~5 min)

6. **Regenerate `package-lock.json**` so deploys can use `npm ci` again (faster, reproducible).
  - Run `npm install` locally in the sandbox, commit the refreshed lockfile, switch both workflows back to `npm ci`.
7. **Bump Node 20 → 24** in `.github/workflows/build.yml` and `.github/workflows/deploy-hostinger.yml` to silence the deprecation warning before GitHub forces it.

## Phase 3 — Pick one roadmap feature

From your saved roadmap (`mem://project/mobile-app-transformation-roadmap` and `mem://seo/backlink-strategy-fare-widget`):

- **A. PWA**: installable app, offline support, push notifications. Biggest UX upgrade.
- **B. Driver Assign module**: admin-side assignment + driver activity tracking (partial scaffolding already exists — `DriverActivityCard.tsx`).
- **C. Embeddable Fare Widget**: a `<script>` snippet other sites can drop in to show your fare calculator → builds backlinks → boosts SEO. Directly supports your indexing goal.
- **D. Capacitor native wrap**: Android/iOS apps from the existing PWA.

## Recommended order

Phase 1 (GSC) → Phase 2 (pipeline, 5 min) → Feature **C (Fare Widget)** because it compounds with the indexing goal by earning backlinks.

## What I need from you

- Confirm: should I start with **Phase 1 step 3+4** (the code-side checks and indexing pings I can do right now)?
- Tell me whether `cabschennai.in` is already verified in GSC, or if you want me to generate a fresh verification meta tag. already verified
- Pick a roadmap feature (A / B / C / D) for after Phase 2. not now.