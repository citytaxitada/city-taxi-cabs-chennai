

# Boost Page Quality to 85%+ Across All 442 Pages

## Problem Analysis

Seobility shows **Page Quality at 52%** with one remaining task: "H1 heading should suit better to the page content (Words from the heading are rarely used in the text)." This affects the homepage and propagates as a pattern across all 442 pages. Additionally, "drop taxi" and "drop cab" keywords need natural integration for booking traffic.

## Root Cause

Each page template has short or generic body content that doesn't reinforce the H1 keywords. The three page templates (RoutePageTemplate, LocalityPage, TNLocationPage) plus the homepage need richer descriptive paragraphs that echo H1 words throughout the body.

---

## Plan

### 1. Homepage (`index.html`) — Fix H1-to-body keyword density

The H1 is: *"Cabs in Chennai — Outstation Taxi, Airport Transfers & Local Rides"*

Add 2 more keyword-rich paragraphs that heavily use H1 words ("cabs", "Chennai", "outstation", "taxi", "airport", "transfers", "local", "rides") plus "drop taxi" and "drop cab" naturally. Also weave "drop taxi" into existing paragraphs (lines 230-240). Target: 450+ words with H1 word density above Seobility threshold.

### 2. Route Pages (`RoutePageTemplate.tsx`) — Add SEO content section

Currently routes have `routeDescription` (1 paragraph) + highlights + pricing + FAQs. Add a new **"Why Book This Drop Taxi"** section after the route description with 3 paragraphs covering:
- Drop taxi / drop cab service details for the specific route
- Booking process and vehicle options
- Why choose City Cabs for this route

Also update meta keywords to include `drop taxi {to}` and `drop cab Chennai to {to}`.

### 3. Chennai Locality Pages (`LocalityPage.tsx`) — Add descriptive content block

Currently has: description (1 para), pickup points, routes, FAQs. Add a new **"About Cab Service in {locality}"** section after pickup points with 2 paragraphs covering:
- Drop taxi and drop cab availability from this locality
- Airport transfer and outstation services with H1 keyword reinforcement

Update meta keywords to include `drop taxi from {locality}` and `drop cab {locality}`.

### 4. TN Location Pages (`TNLocationPage.tsx`) — Add intro content section

Currently relies on DB-sourced content which may be sparse. Add a generated **intro paragraph section** after hero that uses H1 words extensively plus "drop taxi Chennai to {location}" and "drop cab" keywords. This section renders regardless of DB content, ensuring every page has minimum word count.

Update meta keywords to include `drop taxi Chennai to {location}` and `drop cab to {location}`.

### 5. SEO Config Keywords (`seoConfig.ts`) — Add drop taxi/drop cab to static pages

Add "drop taxi" and "drop cab Chennai" to keyword arrays for: home, services, oneWayCab, outstationTaxi, routes, airportTransfers pages.

---

## Files Changed

| File | Change |
|------|--------|
| `index.html` | Add 2 paragraphs with drop taxi/drop cab keywords; enhance H1 word density in existing paragraphs |
| `src/pages/routes/RoutePageTemplate.tsx` | Add "Why Book This Drop Taxi" section (3 paragraphs); update meta keywords |
| `src/pages/LocalityPage.tsx` | Add "About Cab Service" section (2 paragraphs); update meta keywords |
| `src/pages/TNLocationPage.tsx` | Add intro content section after hero; update meta keywords |
| `src/config/seoConfig.ts` | Add "drop taxi"/"drop cab" to relevant page keyword arrays |

## Impact

- **Homepage**: 450+ words, H1 keywords appear 15+ times in body → Page Quality 80%+
- **30+ Route pages**: Each gains ~150 words of unique drop taxi content
- **30+ Locality pages**: Each gains ~100 words reinforcing H1 + drop taxi
- **350+ TN Location pages**: Each gains intro paragraph with H1 keywords + drop taxi
- **Hreflang**: Already correctly implemented in SEOHead.tsx with 15 regional variants + x-default
- **International SEO**: Already configured with NRI targeting, geo tags, and multi-country hreflang

