# 11. Airport Pricing & Charges

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


Every airport charge is broken into: who levies it (A), what City Cabs does about it (B), and what the customer is told (C). These are never merged.

## Charge-bearing claims (11)

- **MAA-0048** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/HeroBookingPanel.tsx:558`
  - Wording: "Airport Parking/Toll Plaza fee if any will be charged extra"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0109** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/booking/BookingForm.tsx:367`
  - Wording: "Note: Airport Parking/Toll Plaza fee if any will be charged extra"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0145** · P1 · AMBIGUOUS (LOW) · type C · `src/components/routes/PondyAirportConnectivity.tsx:66`
  - Wording: "directions, with no airport entry or parking surcharge."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0226** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:294`
  - Wording: "City Cabs monitors your flight number in real time — the driver arrives at the pickup zone exactly when you need them, not before (avoiding airport parking fees that get passed back to you) and not after (no waiting in the heat with luggage).',"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0390** · P0 · AMBIGUOUS (LOW) · type C · `src/data/destinationKnowledge.ts:245`
  - Wording: "Pre-paid airport entry fee ₹185 (we handle this)."
  - Action: **VERIFY EXTERNALLY** — Specific rupee amount for an airport entry/parking charge with no dated Tier 1 (AAI/MAA tariff) citation in the repository. Entry fee and parking fee are distinct charges and must not be used interchangeably.

- **MAA-0544** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/pondyAiStacks.ts:121`
  - Wording: "MAA airport to Pondicherry is ₹3,200 sedan and ₹4,500 SUV with no airport surcharge.","
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0547** · P0 · AMBIGUOUS (LOW) · type C · `src/data/pondyAiStacks.ts:128`
  - Wording: "A Chennai Airport (MAA) to Pondicherry taxi costs ₹3,200 for a sedan and ₹4,500 for an SUV, inclusive of toll, GST and driver bata with no airport entry or parking fee."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

- **MAA-0872** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/reverseRouteContent.ts:3025`
  - Wording: "Door-to-door from Tada town, toll plaza, Tada Falls trekking base and Sri City SEZ entrance; MAA airport terminal drop included 24×7.',"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0937** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/routeContent.ts:546`
  - Wording: "Our cabs offer door-to-door pickup from anywhere in Chennai including the airport (MAA), OMR, Anna Nagar, T-Nagar, Tambaram and Velachery, with drop at Tada town, the toll plaza, the trekking base or the Sri City entrance."
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-1205** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:30`
  - Wording: "There is no airport-pickup surcharge, no parking fee added later." },"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-1234** · P0 · AMBIGUOUS (LOW) · type C · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:176`
  - Wording: "No airport entry/parking surcharge."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

## Fare claims (339)

Each must be reconciled against `src/lib/pricing.ts`, `src/data/fareDestinations.ts` and the Tariff page before republication. Distinct fare models (flat route fare, zone fare, per-km outstation, local package) are recorded separately in the CSV and must not be merged.

- **MAA-0021** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/FAQ.tsx:50`
  - Wording: "answer: `Every outstation, airport transfer and local rental is a fixed all-inclusive fare confirmed before your trip starts — the fare you see at booking is the fare you pay."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0026** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/FAQ.tsx:106` +1
  - Wording: "Airport transfer fares range from ₹800-₹2,500 depending on your destination within Chennai and vehicle type chosen."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0041** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/Hero.tsx:80`
  - Wording: "Book airport transfers, one-way outstation taxis, round trips, local hourly rentals and corporate travel across Chennai, Tamil Nadu, Andhra Pradesh, Karnataka, Kerala and Puducherry — fixed fare from ₹14/km, verified drivers, WhatsApp confirmation, 24×7 dispat"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0115** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/home/HeroValueStrip.tsx:5`
  - Wording: "* Fixed Fare → Verified Drivers → WhatsApp Confirmation → Flight Monitoring"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0123** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/locality/LocalityAirportDistance.tsx:90`
  - Wording: "Estimated drop fare from {localityName} to Chennai International Airport (MAA)."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0132** · P1 · PARTIALLY VERIFIED (LOW) · type A · `src/components/routes/PondyAirportConnectivity.tsx:12`
  - Wording: "* passage (T1 / T2 / T4, waiting time, fare) instead of prose-only facts."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0164** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:77`
  - Wording: "description: "Book a Chennai cab in 30 sec • Airport ₹800 • Outstation ₹15/km • Sedan/SUV/Tempo • WhatsApp 84282 97982 • 4.8★ • 24/7 instant confirm.","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0168** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:89`
  - Wording: "description: "All Chennai taxi services in one place — airport ₹800, outstation ₹15/km, local ₹1,800/8hr, tempo, wedding."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0171** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:113`
  - Wording: "description: "Live Chennai cab fare: outstation sedan ₹15/km, SUV ₹22/km, airport ₹800, local 8hr ₹1,800."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0172** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:115`
  - Wording: "Chennai cab tariff", "outstation taxi rates", "Chennai airport taxi price","
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0173** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:122` +1
  - Wording: "title: "Chennai Airport Taxi ₹800 | Velachery, Porur, OMR · 24/7","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0174** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:123` +1
  - Wording: "description: "Chennai Airport (MAA) taxi: Velachery ₹650, Porur ₹750, OMR ₹950, Chromepet ₹550, Pallikaranai ₹700."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0175** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:123` +1
  - Wording: "Sedan ₹800 min · SUV ₹1,500 · flight tracking 24/7.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0178** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:127`
  - Wording: "Chennai airport taxi fare", "MAA airport cab", "airport transfer Chennai","
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0181** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:131` +1
  - Wording: "h1: "Chennai Airport Taxi Service — Fare & Distance from Every Locality""
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0182** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:146`
  - Wording: "title: "Best Hotels in Chennai | Airport Distance & Cab Fare Guide","
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0183** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:147`
  - Wording: "description: "Compare ITC Grand Chola, Leela, Taj Coromandel — distance to MAA airport, cab fare estimate, amenities."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0185** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:153` +3
  - Wording: "Airport ₹800, outstation ₹15/km."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0187** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/config/seoConfig.ts:189`
  - Wording: "keywords: ["Chennai to Sri City distance", "Sri City to Chennai", "Sri City cab service", "Sri City to Chennai distance", "Krea University nearest airport", "Chennai airport to Sri City Tada distance", "Tada railway station to Sri City", "Sri City taxi", "Chen"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0201** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:261`
  - Wording: "keywords: ['chennai airport taxi', 'chennai airport transfer', 'maa airport cab', 'chennai airport cab fare', 'chennai airport pickup'],"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0203** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:263`
  - Wording: "With airport-located fixed-fare counters often charging 30–50% more than online cab booking, knowing the right way to arrange your airport transfer can save ₹400–₹800 per trip."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0212** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:276`
  - Wording: "Anna Nagar → MAA: Sedan ₹650, SUV ₹900',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0213** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:277`
  - Wording: "Nagar → MAA: Sedan ₹600, SUV ₹850',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0214** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:278`
  - Wording: "Adyar → MAA: Sedan ₹550, SUV ₹800',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0215** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:279`
  - Wording: "Velachery → MAA: Sedan ₹500, SUV ₹750',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0216** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:280`
  - Wording: "OMR (Sholinganallur) → MAA: Sedan ₹900, SUV ₹1,300',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0217** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:281`
  - Wording: "ECR (Akkarai) → MAA: Sedan ₹950, SUV ₹1,400',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0218** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:282`
  - Wording: "Tambaram → MAA: Sedan ₹450, SUV ₹700',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0219** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:283`
  - Wording: "Porur → MAA: Sedan ₹650, SUV ₹950',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0220** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:284`
  - Wording: "Nungambakkam → MAA: Sedan ₹650, SUV ₹950',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0221** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:285`
  - Wording: "Egmore → MAA: Sedan ₹700, SUV ₹1,000',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0229** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:303`
  - Wording: "Tempo TT to/from airport: ₹2,500 (city) to ₹3,500 (OMR/ECR).',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0233** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:313`
  - Wording: "question: 'Is there a fixed airport-to-OMR cab fare?', answer: 'Yes."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0235** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:321`
  - Wording: "label: 'Chennai Airport to OMR Cab Fare Guide', href: '/blog/chennai-airport-to-omr-cab-fare-guide' },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0236** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:557`
  - Wording: "slug: 'chennai-airport-to-omr-cab-fare-guide',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0237** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:558`
  - Wording: "title: 'Chennai Airport to OMR Cab Fare Guide (2026)',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0238** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:559`
  - Wording: "h1: 'Chennai Airport to OMR Cab Fare Guide',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0240** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:561`
  - Wording: "excerpt: 'A definitive fare guide for the MAA Airport-to-OMR cab route — fixed rates for Tidel Park, Sholinganallur, Navalur, Padur and SIPCOT, plus tips for tech-park drops.',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0241** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:569`
  - Wording: "keywords: ['chennai airport to omr cab', 'maa to sholinganallur taxi', 'airport to tidel park cab fare', 'chennai airport to siruseri', 'omr cab booking'],"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0243** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:571`
  - Wording: "This guide gives you the exact fixed cab fare from MAA Airport to every major OMR stop, plus tips for late-night arrivals and corporate visitor pickups.',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0244** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:573`
  - Wording: "Airport to Tidel Park: 18 km, 35 min — Sedan ₹600, SUV ₹900',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0245** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:574`
  - Wording: "Airport to Sholinganallur: 24 km, 45 min — Sedan ₹900, SUV ₹1,300',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0246** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:575`
  - Wording: "Airport to Navalur/Siruseri: 32 km, 55 min — Sedan ₹1,000, SUV ₹1,500',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0247** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:576`
  - Wording: "Airport to Padur/Kelambakkam: 40 km, 1h 15m — Sedan ₹1,200, SUV ₹1,800',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0252** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:609`
  - Wording: "question: 'How much is a cab from Chennai Airport to Sholinganallur?', answer: 'Sedan ₹900, SUV ₹1,300 — fixed fare including toll, parking and 60 minutes free waiting."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0253** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:610`
  - Wording: "question: 'What is the cab fare from Chennai Airport to Siruseri SIPCOT?', answer: 'Sedan ₹1,000, SUV ₹1,500."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0259** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:632`
  - Wording: "description: 'How to reach Sri City from Chennai — distance, transport options, fixed-fare cab pricing, KREA University student & parent transfers, MGR Central & airport pickups.',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0263** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:669`
  - Wording: "This guide explains every way to reach Sri City from Chennai, why the fixed-fare cab is the easiest option, and how City Cabs Chennai — operating the Chennai ↔ Sri City corridor for 11+ years since IFMR opened — handles airport pickups, MGR Central transfers, "
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0264** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:673`
  - Wording: "Fixed cab fare from City Cabs: Chennai Airport (MAA) ↔ Sri City ₹3,000+ · MGR Central ↔ Sri City ₹3,000+ — no surge, no hidden charges',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0265** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:693`
  - Wording: "Chennai Airport (MAA, Terminal 1 & 4) ↔ Sri City — Sedan ₹3,000 · SUV ₹4,500 · Tempo Traveller (12-seat) ₹6,500',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0271** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:755`
  - Wording: "question: 'What is the cab fare from Chennai to Sri City?', answer: 'Fixed one-way drop from City Cabs: Sedan ₹3,000 from MAA Airport or MGR Central, SUV ₹4,500, 12-seater Tempo Traveller ₹6,500."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0273** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:777`
  - Wording: "description: 'Step-by-step guide to travelling from Chennai city, MGR Central or Chennai Airport (MAA) to Sri City SEZ and KREA University using a fixed-fare dedicated cab.',"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0276** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:41`
  - Wording: "Airport transfer from Anna Nagar costs ₹800-1200 depending on vehicle type."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0277** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:96` +2
  - Wording: "destination: "Chennai Airport", distance: "18 km", fare: "₹700" }"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0281** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:122` +1
  - Wording: "destination: "Chennai Airport", distance: "12 km", fare: "₹500" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0282** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:128`
  - Wording: "question: "What is the cab fare from Velachery to Chennai Airport?", answer: "Airport transfer from Velachery costs ₹400-600 for sedan, ₹700-900 for SUV."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0284** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:153`
  - Wording: "destination: "Chennai Airport", distance: "15-25 km", fare: "₹600-1,000" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0287** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:183`
  - Wording: "destination: "Chennai Airport", distance: "8 km", fare: "₹400" }"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0288** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:186`
  - Wording: "question: "What is the cab fare from Tambaram to Chennai Airport?", answer: "Just ₹350-500 for sedan."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0291** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:217`
  - Wording: "question: "Can I book a cab from Porur to Chennai Airport?", answer: "Yes, airport transfer from Porur costs ₹600-800."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0292** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:240`
  - Wording: "destination: "Chennai Airport", distance: "20-40 km", fare: "₹700-1,200" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0295** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:267`
  - Wording: "destination: "Chennai Airport", distance: "8 km", fare: "₹350" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0296** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:273`
  - Wording: "question: "What is the taxi fare from Guindy to Chennai Airport?", answer: "Just ₹300-450."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0301** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:296` +1
  - Wording: "destination: "Chennai Airport", distance: "18 km", fare: "₹650" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0303** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:331`
  - Wording: "destination: "Chennai Airport", distance: "22 km", fare: "₹800" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0304** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:337`
  - Wording: "question: "What is the taxi fare from Perambur to Chennai Airport?", answer: "Airport transfer from Perambur costs ₹700-900 for sedan."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0305** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:360`
  - Wording: "destination: "Chennai Airport", distance: "25 km", fare: "₹900" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0306** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:365`
  - Wording: "question: "Are airport cabs available from Tondiarpet?", answer: "Yes, airport transfer from Tondiarpet costs ₹800-1,000."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0308** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:389`
  - Wording: "destination: "Chennai Airport", distance: "23 km", fare: "₹850" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0310** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:418`
  - Wording: "destination: "Chennai Airport", distance: "30 km", fare: "₹1,100" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0311** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:447`
  - Wording: "destination: "Chennai Airport", distance: "20 km", fare: "₹750" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0312** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:453`
  - Wording: "question: "What is the airport taxi fare from Kolathur?", answer: "Chennai Airport transfer from Kolathur costs ₹700-900."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0313** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:484`
  - Wording: "question: "Are airport cabs available from Thiruvanmiyur?", answer: "Yes, airport transfer ₹600-800."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0314** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:507`
  - Wording: "destination: "Chennai Airport", distance: "17 km", fare: "₹600" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0315** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:513`
  - Wording: "question: "What is the airport taxi fare from Besant Nagar?", answer: "Airport transfer costs ₹550-750."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0317** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:534` +1
  - Wording: "destination: "Chennai Airport", distance: "14 km", fare: "₹550" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0318** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:541`
  - Wording: "question: "What is the airport fare from Perungudi?", answer: "Airport transfer ₹500-650."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0319** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:563` +1
  - Wording: "destination: "Chennai Airport", distance: "13 km", fare: "₹500" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0320** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:570`
  - Wording: "question: "What is the airport taxi fare from Pallikaranai?", answer: "Airport transfer ₹450-600."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0323** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:592` +1
  - Wording: "destination: "Chennai Airport", distance: "11 km", fare: "₹450" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0324** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:598`
  - Wording: "question: "Are cabs available from Medavakkam to Chennai Airport?", answer: "Yes, airport transfer ₹400-550."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0326** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:628`
  - Wording: "question: "What is the airport fare from Sholinganallur?", answer: "Airport transfer ₹650-850."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0328** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:650`
  - Wording: "destination: "Chennai Airport", distance: "5 km", fare: "₹300" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0329** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:656`
  - Wording: "question: "What is the airport fare from Chromepet?", answer: "Just ₹250-350!"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0331** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:683`
  - Wording: "destination: "Chennai Airport", distance: "15 km", fare: "₹600" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0332** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:689`
  - Wording: "question: "What is the airport taxi fare from Mylapore?", answer: "Airport transfer ₹550-700."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0333** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:710`
  - Wording: "destination: "Chennai Airport", distance: "15 km", fare: "₹550" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0334** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:717`
  - Wording: "question: "What is the fare from Egmore to Chennai Airport?", answer: "Airport transfer ₹500-650."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0335** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:739`
  - Wording: "destination: "Chennai Airport", distance: "17 km", fare: "₹650" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0336** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:747`
  - Wording: "question: "Can I book airport cabs from Kilpauk?", answer: "Yes, airport transfer ₹600-750."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0337** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:775`
  - Wording: "question: "What is the airport fare from Kodambakkam?", answer: "Airport transfer ₹500-650."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0338** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:806`
  - Wording: "question: "What is the airport fare from Vadapalani?", answer: "Airport transfer ₹450-600."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0339** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:835`
  - Wording: "question: "What is the airport taxi fare from Ashok Nagar?", answer: "Airport transfer ₹450-600."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0340** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:864`
  - Wording: "question: "What is the airport fare from K.K."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0341** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:864`
  - Wording: "Nagar?", answer: "Airport transfer ₹400-550."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0344** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/chennaiLocalities.ts:892`
  - Wording: "Airport transfer ₹650-800."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0347** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:21`
  - Wording: "from: "Chennai Airport (MAA)", to: "Sri City / Krea", distance: "95 km", drive: "2 hr 15 min", sedan: "₹3,200", suv: "₹4,800" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0348** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:24`
  - Wording: "from: "Sri City", to: "Chennai Airport (MAA)", distance: "95 km", drive: "2 hr 15 min", sedan: "₹3,200", suv: "₹4,800" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0349** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:25`
  - Wording: "from: "Sri City", to: "Tirupati (Renigunta) Airport (TIR)", distance: "80 km", drive: "1 hr 30 min", sedan: "₹2,600", suv: "₹3,900" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0350** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:46`
  - Wording: "from: "Gummidipoondi", to: "Chennai Airport (MAA)", distance: "62 km", drive: "1 hr 30 min", sedan: "₹2,100", suv: "₹3,200" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0355** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:63`
  - Wording: "heading: "Sullurupeta Distance & Fare — Chennai Airport, Sri City, Tirupati","
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0357** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:67`
  - Wording: "from: "Sullurupeta", to: "Chennai Airport (MAA)", distance: "85 km", drive: "2 hr", sedan: "₹2,500", suv: "₹4,000" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0360** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:83`
  - Wording: "heading: "Chennai Airport (MAA) — Distance & Fare from Every Locality","
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0362** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/clusterQueryIntent.ts:85`
  - Wording: "Below is the live distance-and-fare matrix used by City Cabs Chennai for 24/7 metered airport pickup and drop from every major locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar, Anna Nagar and ECR — with flight t"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0363** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:87`
  - Wording: "from: "Velachery", to: "Chennai Airport", distance: "14 km", drive: "30 min", sedan: "₹650", suv: "₹950" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0364** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:88`
  - Wording: "from: "Porur", to: "Chennai Airport", distance: "18 km", drive: "35 min", sedan: "₹750", suv: "₹1,100" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0365** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:89`
  - Wording: "from: "Chromepet", to: "Chennai Airport", distance: "9 km", drive: "20 min", sedan: "₹550", suv: "₹900" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0366** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:90`
  - Wording: "from: "Pallikaranai", to: "Chennai Airport", distance: "16 km", drive: "35 min", sedan: "₹700", suv: "₹1,050" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0367** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:91`
  - Wording: "from: "Thiruvanmiyur", to: "Chennai Airport", distance: "18 km", drive: "40 min", sedan: "₹750", suv: "₹1,100" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0368** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:92`
  - Wording: "from: "Sholinganallur", to: "Chennai Airport", distance: "22 km", drive: "45 min", sedan: "₹850", suv: "₹1,250" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0369** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:93`
  - Wording: "from: "OMR (Siruseri)", to: "Chennai Airport", distance: "32 km", drive: "55 min", sedan: "₹1,150", suv: "₹1,700" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0370** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:94`
  - Wording: "from: "T.Nagar", to: "Chennai Airport", distance: "16 km", drive: "30 min", sedan: "₹700", suv: "₹1,050" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0371** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:95`
  - Wording: "from: "Anna Nagar", to: "Chennai Airport", distance: "19 km", drive: "40 min", sedan: "₹800", suv: "₹1,200" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0372** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:96`
  - Wording: "from: "Adyar", to: "Chennai Airport", distance: "15 km", drive: "30 min", sedan: "₹650", suv: "₹950" },"
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0374** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:100`
  - Wording: "q: "What is the Porur to Chennai Airport distance and taxi fare?", a: "Porur to MAA airport is 18 km via Mount-Poonamallee Road and GST Road, 30–40 minutes."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0375** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:101`
  - Wording: "q: "How much is a city airport taxi in Chennai?", a: "City Cabs Chennai airport taxi minimum is ₹800 sedan / ₹1,500 SUV for the first 12 km, then ₹15/km sedan and ₹22/km SUV."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0377** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/clusterQueryIntent.ts:103`
  - Wording: "q: "Sholinganallur and OMR to airport?", a: "Sholinganallur to MAA is 22 km (₹850 sedan); Siruseri/Navalur on OMR 28–32 km (₹1,050–₹1,150 sedan)."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0390** · P0 · AMBIGUOUS (LOW) · type C · `src/data/destinationKnowledge.ts:245`
  - Wording: "Pre-paid airport entry fee ₹185 (we handle this)."
  - Action: **VERIFY EXTERNALLY** — Specific rupee amount for an airport entry/parking charge with no dated Tier 1 (AAI/MAA tariff) citation in the repository. Entry fee and parking fee are distinct charges and must not be used interchangeably.

- **MAA-0397** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/destinationKnowledge.ts:297`
  - Wording: "question: "Is there a Sri City to Chennai Airport return service?", answer: "Yes — Sri City to MAA (Chennai Airport) sedan one-way is ₹3,000 + toll ₹110."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.

- **MAA-0407** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/destinationKnowledge.ts:600`
  - Wording: "question: "Can we book a Coimbatore airport (CJB) drop?", answer: "Yes — Chennai → Coimbatore Airport (CJB) drop is the same fare as Coimbatore city."
  - Action: **VERIFY INTERNALLY** — Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.