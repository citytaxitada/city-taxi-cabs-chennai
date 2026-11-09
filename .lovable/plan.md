# Homepage audit close-out + Tirupati package tiers

## Owner confirmation needed before build
The SUV ₹9,800 / Innova Crysta ₹11,500 / Tempo ₹14,500 Tirupati 1-day darshan prices came from a "market-calibrated" suggestion. They will be published only as owner-confirmed fares. Approving this plan counts as that confirmation. The Crysta ₹21/km, 250 km minimum tariff and the Tempo round-trip-only rule stay as they are.

## Changes (exact file allowlist)
1. `src/components/home/BookingFlowStrip.tsx`: change checkpoint 6 to label "GST Invoice" and detail "Generated upon request".
2. Tirupati wording, in `src/components/FAQ.tsx`, `src/pages/FAQPage.tsx`, `src/data/blogPosts.ts` and `src/data/chennaiLocalities.ts`. Replace the sedan-only and "quoted on request" text with this line:
   "One-way drop from ₹3,500; 1-day round-trip darshan packages start at ₹7,400 (Sedan – Dzire/Aura/Etios), ₹9,800 (SUV – Ertiga/Carens), ₹11,500 (Innova Crysta) and ₹14,500 (12-Seater Tempo Traveller)."
   - The Airport→Tirupati, Sri City→Tirupati and Sullurupeta→Tirupati fares stay as they are.
3. `index.html`:
   - Copy the homepage quick-facts summary into the static fallback, so crawlers see it without running scripts. The text must match the live page exactly.
   - Add a static FAQ schema with the top homepage FAQ questions, using the same answers as FAQ.tsx.
4. `src/pages/Index.tsx`: change the Speakable selectors to `["#static-home-hero h1", "#ai-quick-facts"]`.
5. `src/components/home/HomepageServiceOverview.tsx`: add one natural sentence or list of pickup points: Chennai Central (MAS), Chennai Egmore, Koyambedu CMBT, Kilambakkam KCBT, Chennai Airport (MAA), Chennai Trade Centre, DLF IT Park Manapakkam and the OMR IT Corridor. It adds no new fares.
6. If an audit or test treats the new Tirupati tiers as drift, update only that specific check (`scripts/audit-p0-truth-sync.mjs` or the related test).

## Verification
- `node scripts/audit-p0-truth-sync.mjs`, `audit-review-snippets.mjs` and the Pondicherry audits.
- `bunx vitest run`, with 370 passed / 1 skipped as the baseline.
- Build, then restore any report or sitemap files the build regenerates outside this allowlist.
- Playwright check of the homepage on desktop and mobile: the quick-facts box, the static FAQ schema parses, and there is no duplicate content after load.
- The homepage title and description stay byte-identical. Nothing is published.
