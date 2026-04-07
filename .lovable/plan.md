

# Keyword Expansion Strategy: From 49 to 200+ Ranked Keywords

## Current Situation (from SEO Ranking Report)

| Metric | Current | Target |
|--------|---------|--------|
| Total keywords ranking | 49 | 200+ |
| Top 10 positions | 0% (0 keywords) | 10%+ (20+ keywords) |
| Positions 11-20 | 6% (3 keywords) | 20%+ |
| Positions 21-100 | 94% (46 keywords) | 70% (moving up) |

**Current ranking keywords** (from report): "cab service" (pos 73), "taxi service" (pos 34), "cabs" (pos 62), "cab booking" (pos 40), "outstation cab" (pos 43), "chennai to tirupati" variants (pos 32-90), "chennai to coimbatore" (pos 48-90), "chennai to madurai" (pos 65-73), "cheapest cab service" (pos 66).

## Root Cause Analysis

1. **Missing high-volume keywords entirely** -- "cab near me", "taxi near me", "book cab online", "intercity cab", "tempo traveller hire", "Innova booking" are not targeted anywhere
2. **No "near me" / local intent keywords** -- Google's highest-volume transactional queries
3. **No vehicle-specific keywords** -- "Innova Crysta Chennai", "Fortuner rental", "tempo traveller booking"
4. **No competitor route keywords** -- "Chennai to Vellore cab", "Chennai to Salem taxi" not in meta tags
5. **Weak long-tail coverage** -- Missing "cheapest cab Chennai to Bangalore", "night taxi Chennai", "24 hour cab service Chennai"
6. **No seasonal/event keywords** -- "Pongal travel taxi", "temple tour cab Chennai"

## Keyword Research Results (from industry data + competitor analysis)

### Tier 1: High-Volume Transactional (4,400-100,000 monthly searches)
```text
cab near me                    - 100,000/mo
taxi near me                   - 50,000/mo
cab booking                    - 10,000/mo
taxi booking online            - 5,000/mo
cab service                    - 5,000/mo
taxi service                   - 20,000/mo
airport taxi                   - 10,000/mo
outstation cab                 - 5,000/mo
one way taxi                   - 3,000/mo
drop taxi                      - 2,400/mo
car rental Chennai             - 1,300/mo
```

### Tier 2: Chennai-Specific (1,300-4,400 monthly searches)
```text
cabs in chennai                - 4,400/mo (current: pos 38)
taxi in chennai                - 4,400/mo (not targeted well)
cab booking chennai            - 1,300/mo (current: pos 40)
chennai airport taxi           - 1,300/mo
outstation cab chennai         - 1,300/mo
car travels in chennai         - 1,300/mo
tempo traveller chennai        - 1,300/mo
Innova crysta chennai          - 720/mo
online cab booking chennai     - 720/mo
cheapest cab service chennai   - 720/mo
```

### Tier 3: Route-Specific (590-1,300 monthly searches)
```text
chennai to bangalore cab       - 1,300/mo
chennai to pondicherry taxi    - 1,300/mo
chennai to tirupati cab        - 590/mo (current: best performer)
chennai to coimbatore cab      - 320/mo
chennai to madurai cab         - 320/mo
chennai to ooty cab            - 320/mo
chennai to vellore cab         - 320/mo
chennai to salem taxi          - 260/mo
chennai to thanjavur cab       - 260/mo
chennai to trichy cab          - 260/mo
```

### Tier 4: Growing/Future Keywords (emerging trends)
```text
EV taxi Chennai                - growing 40%/yr
corporate cab service Chennai  - 260/mo
monthly cab package Chennai    - 260/mo
wedding car hire Chennai       - 260/mo
pre-book taxi India (NRI)      - 260/mo
private car hire Chennai       - 260/mo
chauffeur driven car Chennai   - 260/mo
night taxi service Chennai     - 260/mo
women safe taxi Chennai        - growing
```

---

## Implementation Plan

### 1. Expand `seoConfig.ts` with 120+ new keyword mappings

Add keyword arrays that are **missing entirely** from the current config. Specifically:
- Add "near me" variants to home, services, locations pages
- Add vehicle-specific keywords (Innova, Fortuner, tempo traveller) to tariff, services, luxury pages
- Add "book cab online", "taxi booking online" to home, booking pages
- Add seasonal keywords to travel guide page
- Add NRI/international keywords to airport transfers page

### 2. Create new dedicated landing pages for high-volume keyword clusters

Create 4 new pages targeting keyword clusters that have zero coverage:

| New Page | Target Keywords | Monthly Volume |
|----------|----------------|----------------|
| `/tempo-traveller-chennai` | tempo traveller Chennai, minibus hire, group travel cab | 1,300+ |
| `/corporate-cab-chennai` | corporate cab service, employee transport, monthly cab package | 520+ |
| `/night-taxi-chennai` | night taxi Chennai, 24 hour cab, late night taxi, early morning cab | 1,000+ |
| `/wedding-car-hire-chennai` | wedding car hire, marriage car booking, event transportation | 500+ |

### 3. Enhance RoutePageTemplate with missing route keywords

Add 15+ additional keyword variations per route page:
- "cheapest cab Chennai to {destination}"
- "night taxi Chennai to {destination}"
- "one way drop Chennai to {destination}"
- "{destination} to Chennai cab" (reverse direction)
- "book cab Chennai to {destination} online"

### 4. Add "near me" and local intent optimization to LocalityPage

Each locality page should target:
- "cab near {locality}"
- "taxi near {locality} Chennai"
- "cab service {locality}"
- "airport cab from {locality}"

### 5. Enhance TNLocationPage meta keywords

Each TN location page should include:
- "cab from Chennai to {location}"
- "{location} to Chennai taxi"
- "drop taxi {location}"
- "one way cab {location}"
- "cheapest taxi to {location}"

### 6. Update index.html pre-render content

Add missing high-volume keywords in natural prose: "cab near me", "taxi near me", "book cab online", "tempo traveller hire", "Innova booking".

### 7. Add long-tail FAQ content to key pages

Add FAQ sections with questions matching Google's "People Also Ask" for:
- "How much does a cab from Chennai to Bangalore cost?"
- "Which is the cheapest cab service in Chennai?"
- "How to book a one way taxi from Chennai?"
- "Is drop taxi available from Chennai airport?"

---

## Files Changed

| File | Change |
|------|--------|
| `src/config/seoConfig.ts` | Expand all keyword arrays with 120+ new keywords; add entries for new pages |
| `src/pages/routes/RoutePageTemplate.tsx` | Add 10+ keyword variations per route; add reverse-direction keywords |
| `src/pages/LocalityPage.tsx` | Add "near me" and local intent keywords |
| `src/pages/TNLocationPage.tsx` | Add reverse-direction + cheapest/drop variants |
| `src/pages/TempoTravellerChennai.tsx` | **NEW** -- landing page for tempo traveller keyword cluster |
| `src/pages/CorporateCabChennai.tsx` | **NEW** -- landing page for corporate/monthly cab keywords |
| `src/pages/NightTaxiChennai.tsx` | **NEW** -- landing page for night/24hr taxi keywords |
| `src/pages/WeddingCarHireChennai.tsx` | **NEW** -- landing page for wedding/event car keywords |
| `src/App.tsx` | Add routes for 4 new pages |
| `index.html` | Add missing high-volume keywords in pre-render content |
| `src/pages/Index.tsx` | Add FAQ schema targeting "People Also Ask" queries |
| `src/pages/ServicesPage.tsx` | Expand keywords with vehicle-specific and booking-intent terms |
| `src/pages/AirportTransfers.tsx` | Add NRI keywords, "pre-book taxi India", "private car hire" |
| `public/sitemap.xml` | Add 4 new page URLs |

## Expected Impact

- **Keywords tracked**: 49 → 200+ (4x increase)
- **Top 10 positions**: 0% → 5-10% within 8-12 weeks (through targeted long-tail pages)
- **Positions 11-20**: 6% → 15-20% (by strengthening existing mid-ranking keywords)
- **New keyword clusters covered**: tempo traveller, corporate cab, night taxi, wedding car, "near me" variants, reverse routes, vehicle-specific terms
- **Drop taxi/drop cab**: Reinforced across all 442 pages via template-level keyword injection

