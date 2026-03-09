

# SEObility Remediation: 4 Fixes + Backlink Strategy

## Fixes to Implement

### Fix 1: Deduplicate Page Title
**Files**: `index.html` (lines 47-48, 84-85), `src/config/seoConfig.ts` (home entry)

Change all title references from:
`Cabs in Chennai | Taxi in Chennai | 24/7 Service`
to:
`Cabs in Chennai | Outstation Taxi | Book Now`

Update: `<title>`, `<meta name="title">`, `og:title`, `twitter:title`

### Fix 2: Shorten Meta Description
**File**: `index.html` (lines 49, 86-87)

Change from (~1013px):
`Book cabs in Chennai for outstation trips, airport transfers & local rides. Taxi in Chennai from ₹13/km. Car rental in Chennai with professional drivers. Get quote now!`

To (~960px):
`Book cabs in Chennai for outstation trips, airport transfers & local rides. From ₹13/km. Sedan, SUV, Tempo Traveller. Professional drivers. Book now!`

Sync OG + Twitter descriptions to same shorter text.

### Fix 3: Add Static Hreflang for Homepage
**File**: `index.html` (after line 7)

Add 3 essential hreflang links for static crawlers (SEOHead.tsx remains source of truth for JS-rendered pages):
```html
<link rel="alternate" hreflang="en" href="https://cabschennai.in/" />
<link rel="alternate" hreflang="en-IN" href="https://cabschennai.in/" />
<link rel="alternate" hreflang="x-default" href="https://cabschennai.in/" />
```

### Fix 4: Update Freshness Dates
**File**: `index.html` (lines 11-12, 61)

Update dates from `2026-03-08` to `2026-03-09`.

### Sync seoConfig.ts
Update `home` title and description in `src/config/seoConfig.ts` to match the new values.

---

## Backlink Strategy (External Factors)

The External Factors score (3%) is entirely about off-page SEO — backlinks from other websites. Here are strategies, split into what we can build in code vs what requires manual action:

### Code-implementable
1. **Social sharing buttons** — Already exist via `SocialShare.tsx`. No change needed.
2. **Embeddable fare calculator widget** — Build a lightweight embeddable snippet that hotel/travel blogs can paste on their sites, linking back to cabschennai.in.
3. **JSON-LD `sameAs` links** — Add social profile URLs to structured data so Google connects your social presence.

### Manual actions (cannot be coded)
1. **Google Business Profile** — Register at business.google.com with cabschennai.in as website
2. **Local directories** — Submit to JustDial, Sulekha, IndiaMART, TripAdvisor, Justfly
3. **Travel blogger outreach** — Offer free rides in exchange for blog reviews with dofollow links
4. **Tamil Nadu Tourism** — Get listed on official tourism partner pages
5. **Press releases** — Distribute a launch/milestone press release to regional news sites

The embeddable widget is the highest-impact code change — it creates a natural reason for other sites to link to you. Everything else is off-page work.

---

## Files Modified

| File | Changes |
|------|---------|
| `index.html` | Title, description, hreflang, OG/Twitter sync, dates |
| `src/config/seoConfig.ts` | Sync home title + description |

