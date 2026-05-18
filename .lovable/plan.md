## Goal
Ship a flagship, #1-ranking informative landing page for **Sullurupeta** at `/sullurupeta`, mirroring the depth and SEO rigor of `/sri-city` but tailored to Sullurpet (AP, Nellore district, 524121).

## Page route & file
- **Route:** `/sullurupeta` (also register alias `/sullurpet` → same component for spelling variants; canonical = `/sullurupeta`)
- **New file:** `src/pages/Sullurupeta.tsx` (lazy-loaded in `src/App.tsx`, following the exact pattern used for `SriCity`)
- Register slug in sitemap generator (`scripts/refresh-sitemap-index.mjs` / `public/sitemap-pages.xml`) and add to `keepTnSlugs` if applicable.

## SEO foundation (GSC-compliant)
- `SEOHead path="/sullurupeta"` → self-canonical `https://cabschennai.in/sullurupeta`, hreflang, geo meta (region IN-AP, geo.position `13.6969;80.0186`, ICBM, placename Sullurpet).
- `<Helmet>` title ≤ 60 chars: *"Sullurupeta Taxi & Chennai Airport Cab | City Cabs"*
- Meta description ≤ 160 chars covering Sullurpet ↔ Chennai Airport, Sri City, Tirupati drop taxi.
- Single H1: *"Sullurupeta Cab Service – Chennai Airport, Sri City & Outstation Taxi"*
- Min **1,500 words** unique content (exceeds 700-word floor).
- Pre-render slot via existing `scripts/vite-plugin-prerender.mjs` so the route ships static HTML for crawlers.
- HTTPS-only absolute URLs everywhere (canonical, og:url, JSON-LD `@id`, internal links).

## Structured data (JSON-LD @graph, nested in LocalBusiness per project standard)
1. **WebPage** + **WebSite** + **Organization**
2. **LocalBusiness / TaxiService** with `areaServed: Sullurpet`, geo coords, AggregateRating 4.8
3. **BreadcrumbList**: Home › Locations › Andhra Pradesh › Sullurupeta
4. **Place** (Sullurpet town: lat/lng, postal 524121, containedInPlace = Nellore District, AP)
5. **FAQPage** (12+ Q&As — distance, fare, airport pickup, ISRO SHAR visit, flamingo season, night cabs, etc.)
6. **Service** entries: Drop Taxi, Airport Taxi, Outstation Cabs, Full-Day Rental, Round Trip
7. **Review** snippets (2–3 sample verified reviews) for rich-result eligibility

## Page sections (sticky nav via `PageStickyNav`)

```
Hero  →  About Sullurpet  →  Distance & Travel Time  →  Chennai Airport Transfer (deep dive)
     →  Cab Fleet & Fares  →  ISRO SHAR / Attractions  →  Pilgrim & Worship Places
     →  Education  →  Hospitals & Essentials  →  Hotels & Restaurants  →  Connectivity
     →  Surrounding Villages  →  Why City Cabs  →  FAQs  →  CTA
```

### Content coverage (matches user brief)
- **Hero**: H1, sub-headline, primary CTAs (Call `+91 84282 97982`, WhatsApp, Book Now → auto-fills Sullurupeta into homepage booking form per project memory).
- **About**: Town profile — Nellore district, pop. ~28k, languages Telugu/Tamil/English, mandal HQ, pincode 524121, coordinates 13.6969°N 80.0186°E. Cite Wikipedia + AP Govt + TripAdvisor as external authority links (`rel="noopener external"`).
- **Distance & Time table**: Sullurpet → Chennai Airport (85 km / 1h 45m), Chennai Central (95 km), Sri City (18 km), Naidupet (24 km), Gummidipoondi (32 km), Tada (12 km), Tirupati (75 km), Sri Kalahasti (60 km), Gudur (50 km), Nellore (95 km).
- **Chennai Airport Transfer deep dive** (the user's headline ask):
  - Two route options: NH-16 via OMR/ECR vs Inner/Outer Ring Road; toll plazas listed (Surutapalli, Nallur, Tada, Vanagaram), approximate toll cost
  - Travel-time matrix by daypart
  - Sedan options (Swift Dzire, Etios, Aura, Xcent, Ciaz, Zest — 4 pax) and SUV (Innova, Xylo, Marazzo, Crysta, Hycross — 6–7 pax) with per-km guidance pulled from existing pricing memory
  - "Urgent return cab from MAA airport" assurance block
- **Attractions**: Pulicat Lake Bird Sanctuary, Flamingo Festival (Jan), Satish Dhawan Space Centre SHAR (ISRO) — visitor info, Nelapattu Bird Sanctuary, beach access.
- **Pilgrim/worship**: Sri Ranganatha Temple, local mandirs, route to Tirumala/Sri Kalahasti.
- **Education**: Govt Polytechnic Sullurpet, ZP High Schools, Krea University (Sri City, 18 km), IIIT Sri City.
- **Healthcare & essentials**: Area hospital, pharmacies, supermarkets, sea-food market, courts, mandal office.
- **Hotels**: budget lodges in town + 3★/4★/5★ at Sri City (Aloft, Holiday Inn Express) — link to existing `/hotel-comparison`.
- **Connectivity**: Sullurpet railway station (timings — Chennai-Vijayawada line, Sapthagiri Exp, Charminar Exp, Vande Bharat halt), APSRTC + TNSTC intercity bus halts on NH-16, sea connectivity via Krishnapatnam Port (60 km).
- **Surrounding villages & agri**: Tada, Doravarisatram, Pellakuru — paddy, sugarcane, aquaculture (shrimp farming), salt pans, lagoon ecology.
- **Family-safety paragraph** verbatim spirit of the user's request (safe, secure, comfortable for wife/parents/children).
- **Internal links** (≥ 12): `/sri-city`, `/airport-transfers`, `/chennai-to-tirupati-cab`, `/chennai-to-nellore-taxi` (if exists), `/outstation-taxi-chennai`, `/one-way-cab-chennai`, `/luxury-car-rental`, `/tariff`, `/contact`, `/locations`, `/routes`, `/hotel-comparison`.
- **External authority links**: spsnellore.ap.gov.in, en.wikipedia.org/wiki/Sullurpet_mandal, tripadvisor.in (`target="_blank" rel="noopener noreferrer external"`).

## Keyword strategy (naturally woven, no stuffing)
Primary: *Sullurupeta cabs*, *Sullurpet to Chennai airport taxi*, *Sullurpet drop taxi*, *Sullurupeta cab near me*, *Sri City to Chennai airport cab*, *outstation cabs from Sullurpet*, *full day cab Sullurpet*, *airport taxi Sullurpet*, *Sullurpet to Tirupati taxi*, *Pulicat flamingo cab tour*.

## Performance & GSC requirements
- Lazy-load Footer; defer non-critical images; reuse existing CSS-only animation patterns (per project page-speed memory).
- All images `loading="lazy"` + explicit width/height (CLS).
- 48×48 px CTAs (a11y memory).
- Cookie consent + scroll-to-top already global — no changes.
- Verify HTTPS via existing `scripts/audit-https.mjs` after build (no new URLs should fail).

## Files to touch
1. **Create** `src/pages/Sullurupeta.tsx` (~600 lines, content-rich)
2. **Edit** `src/App.tsx` — add lazy import + `<Route path="/sullurupeta">` + `<Route path="/sullurpet">` (redirect/alias)
3. **Edit** `public/sitemap-pages.xml` (or sitemap generator) — append `/sullurupeta`
4. **Edit** `scripts/vite-plugin-prerender.mjs` `ROUTES` list — append `/sullurupeta` so a flat `dist/sullurupeta.html` ships
5. Optional: add Sullurpet entry to `src/data/internalLinksMap.ts` so other location pages back-link to it

## Out of scope (will confirm if you want them)
- New DB row in `tn_locations` table (this is an AP town, not a TN locality — keeps AP standalone like `/sri-city`)
- Live ISRO SHAR booking integration
- Multi-language (Telugu) UI — page stays English with hreflang already set

## Acceptance checklist
- [ ] Lighthouse SEO 100, Best Practices 100, Performance ≥ 90 mobile
- [ ] Rich Results Test passes for FAQPage, Breadcrumb, LocalBusiness, Review
- [ ] Single canonical = `https://cabschennai.in/sullurupeta`, no canonical mismatch row appears post-deploy
- [ ] All outbound links HTTPS; `audit-https.mjs` shows 0 new failures
- [ ] Page word count ≥ 1,500, unique vs other location pages (passes `audit-seo-uniqueness.mjs`)
