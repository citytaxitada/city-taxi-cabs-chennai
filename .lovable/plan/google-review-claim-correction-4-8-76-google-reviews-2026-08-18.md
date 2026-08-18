# Google Review Claim Correction — 4.8★ / 76 Google Reviews

Correct every place the site claims "2,450 reviews" (and the 1,850 reviewCount) so the site matches the live Google Business Profile: **4.8★, 76 Google reviews**. Additive-free, factual-only change — no new pages, no layout or SEO-strategy changes.

## Pre-change audit (already run)

Repository-wide search found the old claim in **11 files**:


| File                                           | Occurrence                                                                                     |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/config/ratingConfig.ts`                   | `ratingCount: "2450"`, `reviewCount: "1850"` (central source)                                  |
| `index.html`                                   | JSON-LD `aggregateRating` ratingCount 2450 / reviewCount 1850, plus 3 hardcoded `Review` nodes |
| `src/components/routes/TrustStrip.tsx`         | "4.8 ★ on Google (2,450 reviews)"                                                              |
| `src/components/home/ProductTrustBar.tsx`      | derives label from SITE_RATING (auto-fixes)                                                    |
| `src/components/FAQ.tsx`                       | 2 answers: "2,450+ verified customer reviews", "rated 4.8/5 by over 2,450 customers"           |
| `src/pages/About.tsx`                          | 2 lines: "2,450+ reviews", "2,450+ verified reviews"                                           |
| `src/pages/DropTaxiChennai.tsx`                | "2,450+ verified customer reviews"                                                             |
| `src/pages/ChennaiAirportDropTaxi.tsx`         | "2,450+ verified customer reviews"                                                             |
| `src/pages/ChennaiToTrichyLanding.tsx`         | prose + badge "4.8★ · 2,450 reviews"                                                           |
| `src/pages/ReliableCabBookingServiceAlias.tsx` | "2,450+ Google reviews"                                                                        |
| `src/pages/AirportTransfers.tsx`               | "over 2,400 verified reviews"                                                                  |
| `public/llms.txt`                              | 2 lines: "2,450+ verified customers", "4.8/5 from 2,450+ reviews"                              |
| `scripts/vite-plugin-prerender.mjs`            | homepage meta description "4.8★ (2450 reviews)"                                                |


Not the review claim (leave untouched): fare values like ₹2,400/₹2,450, `HeroBookingPanel.tsx` base fare 2450, chatbot 2450 minimum, allRoutes/MCP fares, tailwind color `#92400e`.

## Changes

1. **Central constant** — update `src/config/ratingConfig.ts`:
  - `ratingValue: "4.8"`, `ratingCount: "76"`, `reviewCount: "76"`, keep best/worst.
  - Add a doc note that the value mirrors the Google Business Profile and must be re-verified when GBP changes.
  - This automatically corrects `ProductTrustBar` and every schema built via `buildAggregateRating()` / `gbpLocalBusiness.ts`.
2. `**index.html` JSON-LD** — set `ratingCount`/`reviewCount` to `76`.
3. `**index.html` Review nodes** — remove the three hardcoded first-party `Review` objects. They are unverifiable authored testimonials attached to LocalBusiness; keeping them alongside a GBP-derived AggregateRating is exactly the kind of unsupported review markup the task forbids. No replacement schema added.
4. **Visible copy** — rewrite each occurrence to natural wording, no keyword stuffing:
  - Trust strips/badges: `4.8★ on Google · 76 reviews`
  - Prose/FAQ: "rated 4.8/5 on Google" (drop the count where a count reads awkwardly).
  - Files: `TrustStrip.tsx`, `FAQ.tsx` (both answers, JSON-LD FAQ output follows the same source), `About.tsx`, `DropTaxiChennai.tsx`, `ChennaiAirportDropTaxi.tsx`, `ChennaiToTrichyLanding.tsx`, `ReliableCabBookingServiceAlias.tsx`, `AirportTransfers.tsx`.
5. `**public/llms.txt**` — replace both review lines with the corrected claim.
6. `**scripts/vite-plugin-prerender.mjs**` — homepage meta description: `4.8★ (2450 reviews)` → `4.8★ Google rated`, keeping the description under 160 chars and otherwise identical.
7. **Guard** — `scripts/audit-homepage-product-trust.mjs` already asserts the trust bar matches SITE_RATING; extend it with a repo-wide regression check that no source file outside fare data contains a "2,450 reviews"-style claim.

## Explicitly unchanged

- "10,000+ Verified Trips" / "1.8 lakh+ rides" / "Since 2015" — separate claims, not the Google review count. Flagged for a later factual audit, not reassigned from 2,450.
- All fare figures containing 2400/2450.
- No new AggregateRating added anywhere; only existing ones corrected.

## Verification

- Repo-wide re-search for `2,450`, `2450+`, `2,450 reviews`, `verified reviews` → must return only fare/unrelated hits.
- Production build (`dist/`) grep for the old claim → zero, and `76` present in homepage JSON-LD + prerendered HTML.
- Run the existing audit suite (schema validation, homepage product trust, prerender validation) and report results.  
Before deployment, audit every use of buildAggregateRating() and gbpLocalBusiness.ts.
  The Google Business Profile's 4.8/76 rating may be displayed as visible factual business information, but do not represent Google-hosted reviews as first-party reviews collected on [cabschennai.in](http://cabschennai.in).
  Because Google currently restricts self-serving review snippets for LocalBusiness, do not use the 76 Google reviews as a self-serving AggregateRating intended to qualify the site for review stars.
  For each schema occurrence:
  1. If AggregateRating represents reviews actually collected and displayed on [cabschennai.in](http://cabschennai.in), verify the count independently.
  2. If it represents the external Google Business Profile review aggregate, remove that AggregateRating rather than marking Google reviews as first-party site reviews.
  3. Do not add replacement Review schema.
  4. Keep the visible "4.8★ on Google · 76 reviews" wording where appropriate.  
    
  The meta-description change is okay, but slightly awkward
  Lovable proposes:
  > `4.8★ Google rated`
  I don't particularly like that wording.
  It is grammatically unnatural.
  I'd use:
  > **Rated 4.8★ on Google**
  or, if the character budget allows:
  > **City Cabs Chennai — rated 4.8★ on Google.**
  That's clearer and more natural.