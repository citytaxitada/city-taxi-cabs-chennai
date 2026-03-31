

# Fix Footer Duplicate + Add SEO Content to Landing Pages

## Issue 1: Footer Duplicate Operating Hours
**Location**: `src/components/Footer.tsx`, line 225

The operating hours text is duplicated on the same line:
```
Operating Hours: 24 Hours, 7 Days a Week | Response Time: Within 5 minutes<strong>Operating Hours:</strong> 24 Hours, 7 Days a Week | <strong>Response Time:</strong> Within 5 minutes
```

**Fix**: Replace with a single clean instance.

---

## Issue 2: Add SEO Content to 4 Landing Pages

Target keywords to naturally integrate:
- "drop taxi service", "one way cab booking", "drop cab service from Chennai airport"
- "pre-book taxi India", "private car hire Chennai", "airport transfer Chennai"
- International/NRI intent phrases

### 2a. Airport Transfers (`src/pages/AirportTransfers.tsx`)
- Add a **new content section** (~300 words) after the pricing cards, before FAQs
- Focus on international travelers: "pre-book airport transfer", "Chennai airport private car hire", "drop cab service from Chennai airport"
- Add `Service` schema entry for "Drop Cab Service from Chennai Airport"
- Add "drop taxi" and "one way cab booking" to meta keywords

### 2b. One Way Cab (`src/pages/OneWayCabChennai.tsx`)
- Expand existing content section (~200 more words) with international NRI angle
- Add keywords: "drop taxi service Chennai", "one way cab booking online", "drop cab service from Chennai airport"
- Add `Service` schema for "Drop Taxi Service" to JSON-LD
- Update meta keywords with international terms

### 2c. Popular Routes (`src/components/PopularRoutes.tsx`)
- Add a short SEO paragraph (~150 words) below the heading, before the route grid
- Naturally insert "drop taxi service", "one way cab booking", "outstation cab Chennai"

### 2d. Tariff Page (`src/pages/Tariff.tsx`)
- Add a content section (~200 words) after the hero/quick pricing, before the tables
- Focus on "drop taxi service rates", "one way cab booking fare", "Chennai airport drop cab pricing"
- Add "drop taxi service" and "drop cab" to meta keywords

### Files Changed
1. `src/components/Footer.tsx` — fix duplicate operating hours (line 225)
2. `src/pages/AirportTransfers.tsx` — add content section + update keywords/schema
3. `src/pages/OneWayCabChennai.tsx` — expand content + update keywords/schema
4. `src/components/PopularRoutes.tsx` — add SEO paragraph
5. `src/pages/Tariff.tsx` — add content section + update keywords

