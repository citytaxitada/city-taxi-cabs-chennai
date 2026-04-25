## Goal
Transform `/chennai-to-pondicherry-taxi` from a generic templated page into the **flagship international-grade landing page** of the site, packed with locally rich, entity-dense SEO content targeting Indian + international travelers (NRI, Gulf, EU, US, UK, AU, SG).

## Approach
Convert `src/pages/ChennaiToPondicherryTaxi.tsx` from a thin `RoutePageTemplate` wrapper into a **custom, fully-built page** (keeping the same Header, SEOHead, PageStickyNav, Footer shell and JSON-LD structure used by RoutePageTemplate). The generic template stays untouched (used by other routes like Bangalore, Tirupati). Word count target: 2,500–3,500 words of unique, entity-based content.

## New Content Sections (in order)

1. **Hero** — same look, but with international-friendly subheadline ("Chennai ⇄ Puducherry · One-way Drop Taxi · Trusted by Global Travelers"), trust badges (4.8★ · 2,450 reviews · International cards accepted).

2. **Route Overview & Description** — expanded ECR vs NH32/GST route comparison, distance, drive time, toll info.

3. **Fare Table (Sedan / SUV / Tempo Traveller)** — existing pricing + a clearly marked **"International Travelers — Card Payment"** callout block: *"International guests can pay via international credit/debit card; a 4% payment-gateway surcharge is added to the total bill amount."*

4. **Weekend Demand Notice (highlighted block)** — distinct alert-styled card: *"Weekend trips (Fri evening – Sun) and long weekends fluctuate based on real-time demand. Final fare is confirmed at booking."*

5. **Drop Taxi Focus Block** — dedicated section emphasising one-way drop taxi pricing (no return fare), with internal links to `/one-way-cab-chennai` and `/routes`.

6. **Top Tourist Spots in Pondicherry** (cards grid, ~15 entries):
   Promenade Beach, Rock Beach, Paradise Beach (Chunnambar), Auroville & Matrimandir, Sri Aurobindo Ashram, French Quarter (White Town), Manakula Vinayagar Temple, Basilica of the Sacred Heart, Pondicherry Museum, Bharathi Park, Serenity Beach, Arikamedu, Botanical Garden, Ousteri Lake, Immaculate Conception Cathedral.

7. **Must-Visit Nearby Attractions & Day Trips**:
   - **Pichavaram Mangrove Forest** — 2nd largest mangrove in the world, boat ride pricing (rowboat ~₹150/30min, motor boat ~₹750/45min), best season Oct–Feb.
   - **Chidambaram Nataraja Temple** — Cosmic Dance of Shiva, Akasha Lingam, Chit Sabha, Dikshitar priests, timings, dress code.
   - **Cuddalore agricultural belt** — cashew, sugarcane, paddy, groundnut, jackfruit, betel leaves; Silver Beach.
   - Mahabalipuram, Tranquebar (Danish fort), Karaikal, Gingee Fort.

8. **Local Shopping & What to Buy** — Pondy bottles (handmade paper), French perfumes, leather goods, scented candles, Auroville incense, Kalki garments, marbled paper, pottery, French wine & cheese (duty-free outlets), Casablanca, Goubert Market.

9. **Where to Eat (Local & International cuisine)** — Surguru, Villa Shanti, Café des Arts, La Pasta, Le Café (Promenade), Baker Street, Kasha Ki Aasha, Tanto Pizzeria, Coromandel Café, Bay of Buddha; mention veg/non-veg, French-Tamil fusion, seafood specialties, average price per person.

10. **Shopping Malls & Complexes** — Grand Bazaar, Mission Street, Nehru Street, JN Street, La Boutique d'Auroville, Hidesign flagship, Casablanca, Auroshikha, Kasha Ki Aasha; Pondy Bazaar (Cuddalore Rd).

11. **Flowers, Bouquets & Event Needs** — Ferns N Petals (MG Road), Pondy Flowers (Mission Street), Floral Reflections, Auroville Flowers; for birthdays, weddings, meet-and-greet, anniversary décor; mention same-day delivery options.

12. **Famous Bars, Pubs & Nightlife** — L'aqua at Promenade, The Surf, Seagulls Restaurant Bar, Tanto, Hot Breads Lounge, Bay of Buddha; mention duty-free liquor pricing (Pondy is famously cheaper — beer ₹80–150, premium spirits 30–40% cheaper than Tamil Nadu), bar timings (typically 11 AM–11 PM), specialties (French wine, craft cocktails, live music nights).

13. **Hotel Recommendations (Luxury / Mid-range / Budget / Heritage)**:
   - Luxury: Le Pondy, Promenade Hotel, Palais de Mahe, Maison Perumal (CGH Earth)
   - Heritage French: Hotel de l'Orient, Villa Shanti, La Villa
   - Beach Resorts: Le Royal Park, Windflower Resort, Sea Side Guest House
   - Family-friendly: Anandha Inn, Atithi Pondicherry
   - Budget: Hotel Surguru, JIPMER guesthouse area

14. **Family / Group Travelers Information**:
   - Cottages & resorts with private pools (Dune Eco Village, Windflower, Le Pondy cottages)
   - **Kids' play areas** — Sunway Park, Aqua Splash water park, Paradise Beach kids zone, Bharathi Park play area, AyiKids Aquaworld
   - **Extra bed / cot policy** — most resorts offer baby cot free; extra bed ₹500–₹1,500 depending on category; advance request recommended
   - Group / family vehicle picks (SUV vs Tempo Traveller capacity guide)

15. **International Travelers Section (hreflang-friendly content)** — paragraph addressing NRI / US / UK / UAE / Singapore / Gulf / Australia / EU travelers explicitly. Covers:
   - Airport pickup from MAA with flight tracking
   - English-speaking drivers
   - International card payment + 4% gateway surcharge (re-stated)
   - WhatsApp +91 booking confirmations
   - INR fare with USD/EUR/AED/GBP/SGD approximate equivalents (static, not live)
   - Visa-on-arrival & FRRO note (travel-related context only)

16. **Best Time to Visit Pondicherry** — Oct–Mar peak, monsoon Nov, festivals (Bastille Day Jul 14, French Heritage Festival, Pongal, Masi Magam).

17. **Popular Stops En Route** (existing, expanded with descriptions).

18. **FAQs** — expanded to ~15 questions covering: international payments, weekend pricing, kids/baby seats, extra bed, Pichavaram boat ride from Pondy, Chidambaram detour cost, multi-day packages, drop taxi vs round trip, language support, airport pickup for international flights, cancellation policy, etc.

19. **Final CTA Block** — Book Now / Call / WhatsApp.

## Technical / SEO Implementation

- **File replaced:** `src/pages/ChennaiToPondicherryTaxi.tsx` becomes a self-contained page (no longer uses `RoutePageTemplate`). Reuses `Header`, `SEOHead`, `PageStickyNav`, `Footer`, `Card`, `Accordion`, `Table`, `Badge`, `Button`, lucide icons. No new dependencies.
- **Title:** `Chennai to Pondicherry Cab ₹3,000 | Drop Taxi 150 km` (≤60 chars).
- **Meta description:** ~155 chars, mentions one-way drop, ECR, international cards, weekend availability.
- **Keywords:** include "drop taxi Chennai to Pondicherry", "Chennai Puducherry cab", "Pondicherry taxi for international travelers", "Auroville cab", "Pichavaram day trip cab", "Chidambaram temple taxi from Pondy".
- **JSON-LD `@graph`:** WebPage, BreadcrumbList, LocalBusiness (with AggregateRating + 3 Reviews nested), TaxiService with full OfferCatalog (Sedan/SUV/Tempo), TouristDestination (Pondicherry with `containsPlace` for top spots), FAQPage (15 Qs), Organization. All compliant with `mem://seo/structured-data-nesting-rule`.
- **hreflang:** already handled globally by `SEOHead.tsx` (en-IN, en-US, en-GB, en-AE, en-SG, en-AU, en-CA, en-DE, en-FR, en-NL, x-default). No change needed; international content body amplifies relevance signals.
- **Internal links:** to `/one-way-cab-chennai`, `/airport-transfers`, `/tariff`, `/routes`, `/sri-city`, `/tempo-traveller-chennai`, `/luxury-car-rental-chennai`.
- **Accessibility:** semantic `<section>` + `<h2>`/`<h3>`, all CTAs ≥48px, `text-justify` continued where used in similar pages.
- **Performance:** Footer kept lazy-loaded; no images added beyond CSS gradients/icons to preserve LCP/CLS scores per `mem://constraints/page-speed-requirements`.
- **No DB / backend / migration changes.**

## Out of scope
- Live FX conversion (static approximate USD/EUR/AED noted).
- Actual payment-gateway integration changes (only messaging is added).
- Edits to other route pages or `RoutePageTemplate.tsx`.
