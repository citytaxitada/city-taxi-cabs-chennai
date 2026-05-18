## Audit findings for `/sri-city`

Page exists (498 lines, ~1,200 words) with: WebPage, WebSite, Organization, LocalBusiness (with aggregateRating + 3 Reviews), TaxiService, Place, EducationalOrganization, BreadcrumbList, FAQPage (5 Q&As), Service schemas. SEOHead supplies canonical, geo, hreflang, og:locale. HTTPS confirmed (in sitemap-pages.xml).

**Gaps vs your brief:**

1. Only 5 FAQs (target 12+ for AEO).
2. No Reservation/Booking action schema (Action / ReserveAction).
3. No `TouristAttraction` or local POI listings (hotels, lodges, malls, banks, ATMs, fuel/CNG stations).
4. No railway-station connectivity table (MGR Central, Tambaram, Sullurpet, Gummidipoondi distances/times).
5. Missing dedicated "MGR Chennai Central ↔ Sri City" safe-transfer section for kids / female travellers (your differentiator).
6. Top-10 keyword cluster ("cabs in Sri City", "cabs in Tada", "taxi service in Sri City", "cabs from Sri City to Chennai", "local car rental", "car travels in Sri City", "drop taxi", "full day cabs", "outstation cabs", "one way taxi", "near me") is not naturally woven into copy.
7. No internal cross-link to existing route page `/chennai-to-sri-city-taxi` (clash-prevention via topical clustering).
8. No external authority links (Sri City official site, Krea University, NHAI NH-16).

**Canonical / clash analysis (vs `/chennai-to-sri-city-taxi`):**

- Distinct canonicals, distinct intents (hub vs transactional route), distinct H1s, distinct schema mix → **no duplicate / near-duplicate risk**.
- Action needed: add a contextual cross-link from hub → route page (and ensure the route page already links back).
- 404 risk: none — both routes registered in `src/App.tsx`, both in sitemaps.
- HTTPS: confirmed; SEOHead injects canonical `https://cabschennai.in/sri-city`.

---

## Plan — enhance `src/pages/SriCity.tsx` (single-file edit)

### 1. Schema additions (in `schemaGraph["@graph"]`)

- Expand **FAQPage** from 5 → 14 Q&As (mirror the new on-page FAQ list).
- Add **ReserveAction** under TaxiService (`potentialAction`) with `target` = tel:+918428297982 and WhatsApp deep link.
- Add **TouristAttraction** Place nodes for: Pulicat Lake Bird Sanctuary, Sri Kalahasti Temple, Nelapattu Bird Sanctuary, ISRO Sriharikota viewpoint.
- Add **TrainStation** Place for Chennai Central (MGR), Sullurpet, Gummidipoondi with `geo`.
- Add **Service** node "Safe Family & Student Transfer — Chennai Central ↔ Sri City" with `audience` = Parent/Student/Female traveller, highlighting female-safe SOP.

### 2. New on-page sections (added in this order, before FAQ)

- **Top Services in Sri City** (intro paragraph weaving the 10 keywords naturally: cabs in Sri City, cabs in Tada, taxi service in Sri City, drop taxi, one-way taxi, full day cabs, outstation cabs, local car rental, car travels in Sri City, cabs near me).
- **Chennai MGR Central ↔ Sri City — Safe Family Transfer** (highlighted card): female-driver-on-request, live trip share, OTP-verified pickup, child seat available, SOS button, 24×7 family helpline, dedicated waiting at Platform-1 with name placard for unaccompanied minors / senior parents. Pricing: Sedan ₹3,000 / SUV ₹4,800 one-way from MGR Central.
- **Railway Station Connectivity** table: MGR Central (70 km / 2h 15m), Tambaram (115 km / 3h), Sullurpet (30 km / 45m), Gummidipoondi (38 km / 55m), Renigunta via NH16 & NH71 (115 km / 2h 30m).
- **Local Attractions** (cards): Pulicat Lake, Nelapattu Sanctuary, Sri Kalahasti, Sriharikota viewpoint, Tada Falls — with distance from Sri City + recommended cab package.
- **Hotels & Lodges near Sri City**: Sri City Mango Resort, ILARA HOTELS & SPA Tada, Monarch Express Sri City, AP Tourism Hotel Tada, Big Stay Tada, Swathi Residency Tada, Hotel SRM Grandeurs Tada, Hotel Smart City Park Inn Tada, Hotel Yoon Stay tada, Hotel Courtyard By Yuhi Tada, Hotel KVR Residency,  Hotel Maurya (Sullurpet), OYO Tada lodges, Krea University Guest House — with approx distance & ₹/night band.
- **Shopping, Banks & ATMs**: Sri City Plaza, SBI / ICICI / HDFC branches in Tada & Sullurpet, ATMs inside Sri City North Gate, weekly market at Tada.
- **Fuel & CNG Stations en-route**: THINK Gas CNG Station Sri City, HP/IOC/BPCL petrol/diesel pumps at Gummidipoondi, Tada toll, Sullurpet bypass; nearest CNG at Ponneri & Gummidipoondi (with km markers).
- **Cross-link callout**: 1-line link → `/chennai-to-sri-city-taxi` for fixed route fares.
- Expand FAQ accordion to 14 Q&As covering: near-me cabs, local rental, drop taxi, MGR Central transfer, female safety, child travel, monthly corporate package, Tada lodge pickups, CNG availability, Krea fest surge, payment modes, cancellation, GST invoice, ISRO launch-day demand.

### 3. SEO / meta tweaks

- Update `<title>` to ≤60 chars: "Sri City Cabs | Tada Taxi | Chennai → Sri City 24×7".
- Update meta description (≤160 chars) to include "near me", "drop taxi", "MGR Central".
- Update keywords meta with the 10-keyword cluster.
- Bump WebPage `dateModified` to today.

### 4. Compliance checks (no code change needed, just verified)

- HTTPS canonical via SEOHead ✔
- Hreflang via SEOHead (en-IN, en-GB, en-US, en-AE, en) ✔
- og:locale en_IN ✔
- Geo meta (13.6167, 80.0333) inherited from siteConfig ✔
- Self-canonical (`/sri-city`) — no clash with `/chennai-to-sri-city-taxi` ✔
- Min word count after expansion: ~2,400 words (well above 700 floor) ✔

### Files touched

- `src/pages/SriCity.tsx` — only file edited.
- No sitemap, route, or prerender changes needed (already wired).

### Expected outcome

Single, comprehensive, locally-rich AEO/GEO landing page targeting Sri City + Tada queries with safe-transfer differentiator, eligible for FAQ / LocalBusiness / Review / Breadcrumb / TouristAttraction rich results; no canonical or duplicate-content risk with the existing route page.