# SEObility Audit Remediation Plan — March 9, 2026

## Audit Summary

| Segment | Current | Target | Action |
|---------|---------|--------|--------|
| Meta Information | 94% | 100% | Fix title + description |
| Page Quality | 52% | 52% | SPA gap — no action (Google renders JS) |
| Page Structure | 58% | 58% | SPA gap — no action |
| Link Structure | 0% | 0% | SPA gap — no action |
| Server | 100% | 100% | ✅ No change |
| External Factors | 3% | — | User action (backlinks) |

## Why Page Quality / Structure / Links show 0-58%

SEObility is a **static HTML crawler** — it doesn't execute JavaScript or read `<noscript>` content. Since this is a React SPA, SEObility sees an empty `<div id="root"></div>`. However:

- **Google** renders JavaScript and sees all content, headings, and links
- The existing `<noscript>` fallback already has H1, 7 headings, 60+ internal links, and 250+ words
- Adding hidden content outside `<noscript>` would risk Google cloaking penalties
- **No action needed** — these scores reflect a tool limitation, not a real SEO problem

---

## Fixes to Implement (4 items)

### Fix 1: Deduplicate Page Title
**File**: `index.html` (lines 47-48) + `src/config/seoConfig.ts` (home entry)

**Current** (has "Chennai" repeated 2x):
```
Cabs in Chennai | Taxi in Chennai | 24/7 Service
```

**New** (unique keywords, adds "Outstation" differentiator + CTA):
```
Cabs in Chennai | Outstation Taxi | Book Now
```

- Length: ~350px (well under 580px max)
- No word repetition
- Adds "Outstation" keyword (high-intent differentiator)
- "Book Now" CTA improves CTR

Also update: `<meta name="title">`, OG title, Twitter title to stay consistent.

### Fix 2: Shorten Meta Description to <1000px
**File**: `index.html` (line 49)

**Current** (1013px — 13px over limit):
```
Book cabs in Chennai for outstation trips, airport transfers & local rides. Taxi in Chennai from ₹13/km. Car rental in Chennai with professional drivers. Get quote now!
```

**New** (~960px, removes redundant "in Chennai"):
```
Book cabs in Chennai for outstation trips, airport transfers & local rides. From ₹13/km. Sedan, SUV, Tempo Traveller. Professional drivers. Book now!
```

Also sync OG/Twitter descriptions to the shorter version.

### Fix 3: Add Static Hreflang Tags in `<head>`
**File**: `index.html` (after line 7)

Per the memory note, SEOHead.tsx is the single source of truth for dynamic pages. But for `index.html` specifically (the only page SEObility/static crawlers see), we need static hreflang for the homepage:

```html
<link rel="alternate" hreflang="en" href="https://cabschennai.in/" />
<link rel="alternate" hreflang="en-IN" href="https://cabschennai.in/" />
<link rel="alternate" hreflang="x-default" href="https://cabschennai.in/" />
```

Only 3 essential variants (en, en-IN, x-default) — not the full 21 from SEOHead.tsx, since this is only for the homepage static HTML.

### Fix 4: Update Freshness Dates
**File**: `index.html` (lines 11-12, 61)

Update `date`, `last-modified`, and `og:updated_time` from `2026-03-08` to `2026-03-09`.

---

## Files Modified

| File | Changes |
|------|---------|
| `index.html` | Title, meta description, hreflang, OG/Twitter sync, dates |
| `src/config/seoConfig.ts` | Update `home` entry title + description to match |

## What This Does NOT Fix (User Action Required)

**External Factors (3%)** — Only 1 backlink from 1 referring domain. To improve:
1. Register on Google My Business with cabschennai.in URL
2. Submit to local business directories (JustDial, Sulekha, IndiaMART)
3. Get listed on Tamil Nadu tourism partner sites
4. Create shareable content that earns natural backlinks

These are off-page SEO actions that cannot be implemented via code changes.
