# 11. City Cabs Airport Operations (Tier 2 evidence)

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


These are **not** AAI facts. They require City Cabs operational evidence.

Owner-confirmed scopes used as the yardstick:

- Flight monitoring: City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven).
- Availability: Pre-booked trips are serviced 24/7, subject to booking confirmation.

## Flight-monitoring claims (93)

- **MAA-0019** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/FAQ.tsx:32`
  - Wording: "question: "Do you monitor flight delays for airport pickups?","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0035** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/Footer.tsx:206`
  - Wording: "<a href="https://www.flightradar24.com" target="_blank" rel="me noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0049** · P1 · PARTIALLY VERIFIED (LOW) · type B · `src/components/PopularRoutes.tsx:122`
  - Wording: "NRI visitors can <strong>pre-book their outstation cab from Chennai</strong> before arriving in India, with flight tracking and meet-and-greet service at the airport — accessible from any time zone worldwide."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0052** · P1 · PARTIALLY VERIFIED (LOW) · type A · `src/components/Services.tsx:19`
  - Wording: "shortDescription: "Reliable 24/7 airport cab service for Chennai International Airport with flight tracking, meet & greet service, and punctual pickups for domestic and international terminals.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0058** · P1 · CONTRADICTED (MEDIUM) · type B · `src/components/Services.tsx:21`
  - Wording: "features: ["Real-Time Flight Tracking System", "Meet & Greet at Arrivals", "Complimentary 30-Minute Waiting", "Fixed Rates - No Surge Pricing", "24/7 Airport Pickup & Drop", "Multiple Vehicle Options Available"],"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0061** · P1 · PARTIALLY VERIFIED (LOW) · type B · `src/components/Services.tsx:60`
  - Wording: "International travelers and NRIs can pre-book via WhatsApp with flight tracking, meet-and-greet service, and multilingual driver support."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0115** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/home/HeroValueStrip.tsx:5`
  - Wording: "* Fixed Fare → Verified Drivers → WhatsApp Confirmation → Flight Monitoring"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0116** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/home/HeroValueStrip.tsx:12`
  - Wording: "* - Flight Monitoring → src/data/eeatFacts.ts (airportPickupSops)"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0146** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/routes/PondyAirportConnectivity.tsx:66`
  - Wording: "Flight tracking is complimentary and"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0151** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/routes/PondyAirportConnectivity.tsx:104`
  - Wording: "<span>Chennai Airport to Pondicherry taxi — fares &amp; flight tracking</span>"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0156** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/routes/PondyHubNav.tsx:22`
  - Wording: "to: "/chennai-airport-to-pondicherry-taxi", label: "Airport (MAA) → Pondy", hint: "Flight tracking · meet & greet", Icon: Plane },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0175** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:123` +1
  - Wording: "Sedan ₹800 min · SUV ₹1,500 · flight tracking 24/7.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0198** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:252`
  - Wording: "description: 'Complete Chennai Airport (MAA) cab guide — fares from every locality, pickup zones, terminal map, flight tracking, 24/7 booking, and tips for early/late flights.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0279** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/chennaiLocalities.ts:99` +1
  - Wording: "Flight tracking available." },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0286** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/chennaiLocalities.ts:157`
  - Wording: "Reliable pickups from tech parks, transparent pricing, and flight tracking." },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0362** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/clusterQueryIntent.ts:85`
  - Wording: "Below is the live distance-and-fare matrix used by City Cabs Chennai for 24/7 metered airport pickup and drop from every major locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar, Anna Nagar and ECR — with flight t"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0378** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/clusterQueryIntent.ts:103`
  - Wording: "Pre-book early-morning international departures with flight tracking." },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0455** · P1 · CONTRADICTED (MEDIUM) · type B · `src/data/eeatFacts.ts:83`
  - Wording: "Real-time flight tracking via flight number — driver dispatch auto-adjusts to ATA","
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-0500** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/knowledgeEvidence.ts:580`
  - Wording: "fact: 'Airport arrivals get 60 minutes of free waiting after landing, tracked against live flight status.',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0543** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/pondyAiStacks.ts:118`
  - Wording: "label: "Flight tracking", value: "Complimentary" },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0546** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/pondyAiStacks.ts:123`
  - Wording: "Flight tracking is free — dispatch follows actual landing time, not schedule.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0559** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/pondyAiStacks.ts:193`
  - Wording: "Add your MAA flight number for free flight tracking.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0582** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:327`
  - Wording: "Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0678** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1070`
  - Wording: "Drivers hold live flight tracking for Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures), with meet-and-greet at the T2 kerbside on request.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0766** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1849`
  - Wording: "Drivers carry e-permits to clear the AP-TN border in under 5 minutes and hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0877** · P1 · CONTRADICTED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:3062`
  - Wording: "Tada drivers run live flight tracking so the drop lane is chosen before the vehicle reaches the airport approach road.',"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-0916** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/routeContent.ts:54`
  - Wording: "highlights: ['Meenakshi Amman Temple drop-off assistance', 'Experienced overnight drivers', 'Multi-day Madurai-Rameswaram-Kanyakumari packages', 'A/C Innova Crysta for family comfort', 'GST invoice for corporate travel', 'Free flight tracking for Madurai airpo"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0952** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/serviceNetworkContent.ts:88`
  - Wording: "name: "Chennai International Airport (MAA)", href: "/airport-transfers", note: "Primary hub · 24/7 flight tracking." },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0972** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:23`
  - Wording: "Flight tracking, corporate billing, 24/7 dispatch."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0974** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:25`
  - Wording: "badges: ["90 km · 2 hrs", "Flight Tracked", "24/7 Dispatch", "GST Invoice"],"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0976** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/sriCityHubPages.ts:27`
  - Wording: "The 90 km NH-16 run takes 2 hours via Tada and Naidupet, with flight tracking, terminal pickup, and corporate GST invoicing as standard.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0978** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/sriCityHubPages.ts:37`
  - Wording: "body: "Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez and Krea University travellers book through City Cabs because every airport pickup includes real-time flight tracking, a 45-minute free waiting window after landing, name placards at the arrival gate, a"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0989** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:57`
  - Wording: "q: "Do you provide flight tracking and waiting time?", a: "Yes — free 45-minute waiting window after landing."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1055** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:114`
  - Wording: "Available 24/7 with flight tracking for both Terminal 1 (Domestic) and Terminal 4 (International).""
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1064** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:132`
  - Wording: "icon: Shield, title: "Flight Tracking", desc: "We monitor your flight and adjust pickup time for delays" },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1069** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:149`
  - Wording: "24/7 pickup, flight tracking, meet & greet service.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1079** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:197`
  - Wording: "24/7 airport pickup & drop, flight tracking, meet & greet."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1087** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:249`
  - Wording: "description: "MAA airport cab from ₹800 • Flight tracking & meet-greet at Terminal 1/2/4 • Verified drivers • WhatsApp 84282 97982 • Instant confirmation 24/7.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1095** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:289` +1
  - Wording: "24/7 pickup, flight tracking, meet & greet.""
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1113** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:469`
  - Wording: "Fares below are inclusive of toll, GST, driver bata and terminal parking; live flight tracking and meet-and-greet at Terminal 2 kerbside are standard."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1132** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:557`
  - Wording: "Our <strong>private car hire Chennai</strong> airport service includes complimentary flight tracking — if your arrival is delayed, we automatically adjust pickup time at no extra cost."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1158** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/BookReliableCab.tsx:233`
  - Wording: "Flight tracking, meet & greet service, and punctual arrivals guaranteed."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1163** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/BookReliableCabsAlias.tsx:152`
  - Wording: "in under 15 minutes; airport pickups include flight tracking and 60"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1203** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:27`
  - Wording: "Free flight tracking, meet & greet at arrivals, 60-min waiting included.";"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1207** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:32`
  - Wording: "q: "Do you track international flight delays?", a: "Yes — flight tracking is complimentary."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1223** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:112`
  - Wording: "<Badge variant="secondary" className="mb-4"><Plane className="w-4 h-4 mr-1" /> Airport Pickup · Flight Tracking</Badge>"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1226** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:117`
  - Wording: "Free flight tracking, meet-and-greet at arrivals, and 60-minute waiting included for international flights."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1231** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:140`
  - Wording: "Driver waits at the arrivals exit of Terminal 1 (Domestic) or Terminal 4 (International) with a printed name placard, complimentary flight tracking and 60-minute free waiting."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1235** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:176`
  - Wording: "Pre-book with flight number for free flight tracking."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1236** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:191`
  - Wording: "Free flight tracking — driver adjusts for delays","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1258** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiToPondicherryTaxi.tsx:572`
  - Wording: "Free flight tracking for Chennai Airport (MAA) pickups","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1263** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryTourPackage.tsx:82`
  - Wording: "q: "Can the same package start from Chennai Airport (MAA)?", a: "Yes — we offer direct MAA airport pickup with flight tracking and meet-and-greet at arrivals."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1296** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Contact.tsx:425`
  - Wording: "description": "24/7 reliable, safe and affordable airport transfers to and from Chennai International Airport (MAA) — fixed fares, flight tracking, meet & greet, and intercity drops to Tirupati, Tada, Sri City, Ponneri, Pondicherry and Bangalore.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1305** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/Contact.tsx:752`
  - Wording: "<li className="flex gap-2"><span className="text-primary font-bold">✓</span> Real-time flight tracking with free wait time on delays</li>"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1318** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/DropTaxiChennai.tsx:27`
  - Wording: "We do airport drop taxi pickups with flight tracking — driver waits at arrivals with a name board."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1322** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/DropTaxiChennai.tsx:135`
  - Wording: "We also offer drop taxi services from Chennai Airport (MAA) with flight tracking and meet-and-greet at arrivals — ideal for NRI families, business travellers and tourists heading directly outstation after landing.</p>"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1341** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/HotelComparison.tsx:762`
  - Wording: "We offer meet & greet service at arrival terminals with flight tracking and professional drivers."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1376** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:92`
  - Wording: "We offer flight tracking, meet-and-greet at arrivals, complimentary 45-minute waiting time, and multilingual driver assistance."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1381** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:156`
  - Wording: "description: "Premium luxury drop taxi service from Chennai International Airport (MAA) with flight tracking, meet-and-greet, and one way cab booking to any destination.","
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1442** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ServicesPage.tsx:90`
  - Wording: "description": "24/7 Chennai Airport pickup and drop services with flight tracking""
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1483** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/SriCityCorporateCab.tsx:47`
  - Wording: "Flight tracking is included free for corporate accounts.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1494** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/SriCityCorporateCab.tsx:232`
  - Wording: "Flight tracking included,"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1546** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/TNLocationPage.tsx:691`
  - Wording: "Flight tracking at Chennai MAA."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1586** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Tariff.tsx:657`
  - Wording: "Every fare includes a clean, air-conditioned vehicle with a verified, English-speaking driver and complimentary flight tracking for airport pickups."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1672** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `public/llms.txt:5`
  - Wording: "Flight tracking for airport pickups."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1675** · P1 · CONTRADICTED (MEDIUM) · type B · `public/llms.txt:13`
  - Wording: "- [Airport Transfers](/airport-transfers): Chennai MAA pickup and drop with real-time flight tracking."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1678** · P0 · AMBIGUOUS (LOW) · type A · `public/llms.txt:35`
  - Wording: "- [Chennai Airport (MAA) to Pondicherry Taxi](/chennai-airport-to-pondicherry-taxi): Airport pickup with flight tracking, meet and greet."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1698** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-ai-recommendation-v2026.mjs:464`
  - Wording: "if (/airport/i.test(r.path)) brRows.push([r.path, "Airport pickup 24/7", r.sops.flightDelay && r.sops.airportSOP ? "flight tracking + pillar SOP documented" : "partial — missing SOP details", r.sops.airportSOP?"High":"Medium", r.sops.airportSOP?"Low":"Medium"]"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1713** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-ai-recommendation-v2026.mjs:633`
  - Wording: "| Flight-tracking SOP | ${live.filter(r=>r.sops.flightDelay).length}/${total} pages document flight tracking | airport cluster |"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1789** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-fact-register.mjs:483`
  - Wording: "case "FLIGHT": return "How is flight tracking performed today (manual check vs data feed)?";"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1796** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-fact-register.mjs:522`
  - Wording: "Guardrails observed\n\n- No production source, schema, metadata, URL or migration was modified.\n- No frozen claim (10,000+ trips, 1.8 lakh+ rides, since 2015, 50+ destinations, branch/fleet/corporate counts, GST/permit, driver verification, 24/7, flight track"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1804** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-homepage-product-trust.mjs:36`
  - Wording: "const pillOrder = ["Fixed Fare", "Verified Drivers", "WhatsApp Confirmation", "Flight Monitoring", "24×7 Dispatch", "Instant Booking"];"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1902** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:79`
  - Wording: "Flight tracking + 45 min free wait · GST invoice · 4.8★ rated',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1909** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:87`
  - Wording: "Pre-book for early-morning international departures with flight tracking.' },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1935** · P1 · PARTIALLY VERIFIED (LOW) · type A · `scripts/vite-plugin-prerender.mjs:152`
  - Wording: "Flight tracking, terminal pickup at T1/T4 and 45-minute free wait included.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1937** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:158`
  - Wording: "Flight tracking, corporate billing, 24/7 dispatch.', h1: 'Chennai Airport (MAA) to Sri City Taxi', intro: 'City Cabs Chennai is the most trusted operator for Chennai International Airport (MAA) to Sri City SEZ transfers — sedan ₹2,800, SUV ₹3,800, Innova ₹4,20"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1938** · P1 · PARTIALLY VERIFIED (LOW) · type A · `scripts/vite-plugin-prerender.mjs:158`
  - Wording: "The 90 km NH-16 run takes 2 hours via Tada and Naidupet with flight tracking, terminal pickup at T1/T4, free 45-minute waiting window, name placards at arrival, and corporate GST invoicing as standard for Foxconn, Daikin, Isuzu and Krea travellers.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1958** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:229`
  - Wording: "Pondicherry to Chennai Airport (MAA) drop is ₹3,200 sedan / ₹4,800 SUV with flight tracking."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1960** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:235`
  - Wording: "Flight tracking on airport drops · 24/7 dispatch',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1961** · P1 · PARTIALLY VERIFIED (LOW) · type A · `scripts/vite-plugin-prerender.mjs:240`
  - Wording: "question: 'Pondicherry to Chennai Airport drop?', answer: 'Pondicherry to MAA airport is ₹3,200 sedan / ₹4,800 SUV with flight tracking and meet-and-greet at terminal arrivals.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1964** · P1 · AMBIGUOUS (LOW) · type A · `scripts/vite-plugin-prerender.mjs:246`
  - Wording: "Flight tracking, name placard, 45-min free wait."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1967** · P1 · PARTIALLY VERIFIED (LOW) · type A · `scripts/vite-plugin-prerender.mjs:248`
  - Wording: "Includes flight tracking, name placard at terminal arrivals, 45-minute free wait and toll."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1969** · P1 · AMBIGUOUS (LOW) · type A · `scripts/vite-plugin-prerender.mjs:252`
  - Wording: "Flight tracking · name placard · 45-min free wait',"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1971** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:258`
  - Wording: "Flight tracking and toll included.' },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1973** · P1 · PARTIALLY VERIFIED (LOW) · type B · `scripts/vite-plugin-prerender.mjs:260`
  - Wording: "question: 'Do you offer flight tracking?', answer: 'Yes — every airport pickup tracks your flight in real-time with 45-minute free wait, name placard at arrivals and direct driver phone share 30 minutes before landing.' },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1977** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:315`
  - Wording: "Flight tracking and 45-minute free wait included.' },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1981** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:336`
  - Wording: "Sedan ₹1,800, SUV ₹2,700, Innova ₹3,000 with flight tracking.' },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1988** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:691`
  - Wording: "MAA airport drop with flight tracking',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-2031** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:642`
  - Wording: "Answer: Mention arrivals gate, flight tracking, meet & greet service"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2032** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:645`
  - Wording: "Answer: Mention flight tracking, free waiting, 24/7 customer support"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2037** · P0 · AMBIGUOUS (LOW) · type A · `supabase/functions/generate-location-content/index.ts:689`
  - Wording: "- Flight tracking & meet and greet service"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-2041** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:701`
  - Wording: "Flight tracking, meet & greet, 24/7 service from ₹14/km."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2043** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:702`
  - Wording: "Book your outstation cab to ${locationName} with flight tracking and meet & greet service."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

## 24/7 availability claims (112)

- **MAA-0041** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/Hero.tsx:80`
  - Wording: "Book airport transfers, one-way outstation taxis, round trips, local hourly rentals and corporate travel across Chennai, Tamil Nadu, Andhra Pradesh, Karnataka, Kerala and Puducherry — fixed fare from ₹14/km, verified drivers, WhatsApp confirmation, 24×7 dispat"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0052** · P1 · PARTIALLY VERIFIED (LOW) · type A · `src/components/Services.tsx:19`
  - Wording: "shortDescription: "Reliable 24/7 airport cab service for Chennai International Airport with flight tracking, meet & greet service, and punctual pickups for domestic and international terminals.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0058** · P1 · CONTRADICTED (MEDIUM) · type B · `src/components/Services.tsx:21`
  - Wording: "features: ["Real-Time Flight Tracking System", "Meet & Greet at Arrivals", "Complimentary 30-Minute Waiting", "Fixed Rates - No Surge Pricing", "24/7 Airport Pickup & Drop", "Multiple Vehicle Options Available"],"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0060** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/Services.tsx:60`
  - Wording: "Whether you need a luxury drop taxi service from Chennai airport, a one way cab booking to Bangalore or Tirupati in a premium vehicle, or a multi-day outstation tour across Tamil Nadu in style, our fleet is ready 24/7."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0070** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/VoiceAssistant.tsx:99`
  - Wording: "We provide 24/7 Chennai Airport pickup and drop."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0073** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/components/VoiceAssistant.tsx:106`
  - Wording: "Safe 24/7 service with verified drivers for late-night airport, station and outstation pickups."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0163** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:76`
  - Wording: "title: "Cabs in Chennai ₹15/km | 24/7 Airport & Outstation Taxi","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0164** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:77`
  - Wording: "description: "Book a Chennai cab in 30 sec • Airport ₹800 • Outstation ₹15/km • Sedan/SUV/Tempo • WhatsApp 84282 97982 • 4.8★ • 24/7 instant confirm.","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0170** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:107`
  - Wording: "24/7 dispatch for airport, outstation & local.","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0173** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:122` +1
  - Wording: "title: "Chennai Airport Taxi ₹800 | Velachery, Porur, OMR · 24/7","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0175** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/config/seoConfig.ts:123` +1
  - Wording: "Sedan ₹800 min · SUV ₹1,500 · flight tracking 24/7.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0198** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:252`
  - Wording: "description: 'Complete Chennai Airport (MAA) cab guide — fares from every locality, pickup zones, terminal map, flight tracking, 24/7 booking, and tips for early/late flights.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0272** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/blogPosts.ts:759`
  - Wording: "question: 'Can I book a late-night Chennai Airport pickup to Sri City?', answer: 'Yes, 24/7."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-0321** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/chennaiLocalities.ts:571`
  - Wording: "question: "Are cabs available for early morning airport drops?", answer: "Yes, City Cabs operates 24/7."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-0362** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/clusterQueryIntent.ts:85`
  - Wording: "Below is the live distance-and-fare matrix used by City Cabs Chennai for 24/7 metered airport pickup and drop from every major locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar, Anna Nagar and ECR — with flight t"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0379** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/clusterQueryIntent.ts:104`
  - Wording: "q: "Can I get a cab from Chennai airport at any hour?", a: "Yes — City Cabs runs a 24×7 standby fleet at MAA Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0558** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/pondyAiStacks.ts:188`
  - Wording: "Chennai International Airport pickups and drops carry no surcharge, and service runs 24×7 with door-to-door pickup.","
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0565** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:230`
  - Wording: "Chennai International Airport (MAA) T1 / T2 / T4 terminal drop available 24×7 via NH-16 + ORR',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0575** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:290`
  - Wording: "Door-to-door from any Sri City SEZ gate (Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg’s, Panasonic, Havells) and Krea University; MAA airport terminal drop included 24×7.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0664** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:978`
  - Wording: "24×7 dispatch for shift-change pickups and pre-dawn MAA departures',"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0671** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1030`
  - Wording: "Door-to-door from every SIPCOT gate (Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units, Hyundai supplier feeder), Gummidipoondi railway station, Kavaraipettai and Elavur; MAA airport terminal drop (T1 / T2 / T4) included 24×7 via NH-16 and the Chenna"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0759** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:1791`
  - Wording: "question: 'Is Sullurupeta to Chennai MAA airport drop available 24x7?',"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0760** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1793`
  - Wording: "Yes — Sullurupeta to MAA terminal drop runs 24x7 and is included in the ₹3,200 sedan / ₹5,500 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0761** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1812`
  - Wording: "Door-to-door from Sullurupeta town, railway station or ISRO SHAR perimeter; MAA airport terminal drop 24x7."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0780** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1991`
  - Wording: "label: 'Taxi advantage', value: 'Door-to-door, 24×7, terminal-level airport drop' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0784** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2014`
  - Wording: "Pre-booked taxi', '1 hr 45 min – 2 hr 15 min', '₹3,200 sedan (whole car)', 'Yes — terminal kerbside', '24×7'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0785** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:2020`
  - Wording: "For airport departures, luggage, night travel, families and SHAR or Sri City addresses, a pre-booked taxi is the only mode that is door-to-door and available around the clock."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0816** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2461`
  - Wording: "Door-to-door from Nellore city, Krishnapatnam Port or the medical college; MAA airport terminal drop 24x7.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0840** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:2597`
  - Wording: "Chennai International Airport is 190 km south with the full international network and 24×7 taxi cover."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0872** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/reverseRouteContent.ts:3025`
  - Wording: "Door-to-door from Tada town, toll plaza, Tada Falls trekking base and Sri City SEZ entrance; MAA airport terminal drop included 24×7.',"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0939** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/routeDetails.ts:91`
  - Wording: "Our experienced drivers, well-maintained sedans, SUVs, and maxi cabs, combined with transparent pricing and 24/7 customer support, make us the preferred choice for Chennai airport taxi, one-way drop, and round trip services."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-0946** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/serviceNetworkContent.ts:50`
  - Wording: "It supports airport transfers, one-way drops, round trips, corporate employee transport, medical travel, pilgrimage circuits and tourism routes from a shared fleet of verified sedans, SUVs and tempo travellers, dispatched around the clock from one control room"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-0952** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/serviceNetworkContent.ts:88`
  - Wording: "name: "Chennai International Airport (MAA)", href: "/airport-transfers", note: "Primary hub · 24/7 flight tracking." },"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0970** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:21`
  - Wording: "title: "Chennai Airport to Sri City Taxi ₹3,000 | MAA → SEZ 24/7","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-0972** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:23`
  - Wording: "Flight tracking, corporate billing, 24/7 dispatch."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0974** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:25`
  - Wording: "badges: ["90 km · 2 hrs", "Flight Tracked", "24/7 Dispatch", "GST Invoice"],"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0993** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:64`
  - Wording: "title: "Sri City Airport Transfer ₹3,000 | Cab to Chennai MAA 24/7","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-0997** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:70`
  - Wording: "Sri City to Chennai Airport (MAA) airport transfers run 24/7 from every SEZ gate, Krea University, the Sri City Business Centre and Tada town."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1004** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:98`
  - Wording: "q: "How early should I book a Sri City to MAA airport cab?", a: "For international 4–8 AM departures, book at least 24 hours ahead."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1055** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:114`
  - Wording: "Available 24/7 with flight tracking for both Terminal 1 (Domestic) and Terminal 4 (International).""
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1063** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:131`
  - Wording: "icon: Clock, title: "24/7 Airport Pickup", desc: "Round-the-clock service for all flights including red-eye arrivals" },"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1069** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:149`
  - Wording: "24/7 pickup, flight tracking, meet & greet service.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1079** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:197`
  - Wording: "24/7 airport pickup & drop, flight tracking, meet & greet."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1086** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:248`
  - Wording: "title: "Chennai Airport Taxi ₹800 | 24/7 MAA Pickup & Drop · 4.8★","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1087** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:249`
  - Wording: "description: "MAA airport cab from ₹800 • Flight tracking & meet-greet at Terminal 1/2/4 • Verified drivers • WhatsApp 84282 97982 • Instant confirmation 24/7.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1095** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:289` +1
  - Wording: "24/7 pickup, flight tracking, meet & greet.""
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1111** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:469`
  - Wording: "City Cabs Chennai operates 24×7 flat-fare Chennai International Airport (MAA) transfers for the NH-16 SIPCOT corridor covering <strong>Gummidipoondi</strong>, <strong>Kavaraipettai</strong> and <strong>Ponneri</strong>."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1139** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:599`
  - Wording: "24/7 pickup from Chennai Airport to anywhere in Tamil Nadu"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1149** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/BookReliableCab.tsx:42`
  - Wording: "description": "Reliable 24/7 airport pickup and drop service from Chennai International Airport","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1151** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/BookReliableCab.tsx:162`
  - Wording: "<title>Book Reliable Cab in Chennai | 24/7 Airport & Outstation Taxi Service</title>"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1157** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/BookReliableCab.tsx:233`
  - Wording: "Reliable 24/7 pickup and drop service from Chennai International Airport."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1160** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/BookReliableCabsAlias.tsx:26`
  - Wording: "Airport pickup, outstation drops and full-day rentals — instant confirmation 24/7.";"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1169** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:19`
  - Wording: "const pageTitle = "Chennai Airport Drop Taxi ₹800 | MAA Terminal 1/2/4 · 24/7";"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1176** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportDropTaxi.tsx:28`
  - Wording: "question: "Is the airport drop cab safe for solo women travellers?", answer: "Yes — every airport drop is GPS-tracked with live family share, driver photo and badge shared on WhatsApp, SOS button in vehicle, and our 24/7 control room monitors every trip."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1191** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportDropTaxi.tsx:133`
  - Wording: "Each MAA drop booking is confirmed by our 24/7 dispatch team, the driver is allocated 60-90 minutes before pickup, and you receive a live tracking link 30 minutes ahead so you know your ride is en route before stepping out."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1211** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:35`
  - Wording: "q: "Can I book the airport pickup for a 2 AM landing?", a: "Yes, 24×7 service."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1273** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Contact.tsx:49`
  - Wording: "answer: "We provide 24/7 airport transfer services for all flight timings including red-eye and early morning flights."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1296** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Contact.tsx:425`
  - Wording: "description": "24/7 reliable, safe and affordable airport transfers to and from Chennai International Airport (MAA) — fixed fares, flight tracking, meet & greet, and intercity drops to Tirupati, Tada, Sri City, Ponneri, Pondicherry and Bangalore.","
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1299** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Contact.tsx:463`
  - Wording: "Call +91 8428297982 for 24/7 airport transfers, outstation cabs and one-way drops.","
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1302** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Contact.tsx:737`
  - Wording: "Whether you need a quick local ride, a cross-state outstation trip, or a 24/7 airport transfer, our verified drivers, GPS-tracked fleet and transparent fixed fares deliver a consistently safe, secure and affordable experience for families, corporates, NRIs and"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1321** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/DropTaxiChennai.tsx:134`
  - Wording: "Whether you need a Chennai to Bangalore drop taxi for a job interview, a one-way drop cab to Tirupati for early-morning darshan, or an urgent drop to Pondicherry from Chennai Airport, our 24/7 dispatch team confirms your booking in under 5 minutes.</p>"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1338** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/HotelComparison.tsx:754`
  - Wording: "City Cabs provides 24/7 airport transfers to all these hotels.""
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1366** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/LocalityPage.tsx:387`
  - Wording: "Whether you need an airport transfer from {locality.name} to Chennai International Airport (MAA), an outstation taxi for a weekend getaway, or a local cab for errands within Chennai, City Cabs has you covered 24/7."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1370** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Locations.tsx:314`
  - Wording: "locality to Chennai International Airport are available 24/7."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1401** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/OneWayCabChennai.tsx:305`
  - Wording: "With GPS-tracked vehicles, 24/7 WhatsApp support accessible from any time zone, and a fleet of sanitized sedans and SUVs, City Cabs delivers airport-grade transfer quality at competitive local rates."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1421** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Resources.tsx:37`
  - Wording: "title: "Airport transfers service", path: "/airport-transfers", summary: "24/7 airport pickup and drop with fixed transparent fares." },"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1442** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ServicesPage.tsx:90`
  - Wording: "description": "24/7 Chennai Airport pickup and drop services with flight tracking""
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1447** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/ServicesPage.tsx:203`
  - Wording: "24/7 outstation, airport transfers, local rentals." />"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1455** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/SriCity.tsx:240`
  - Wording: "Our Safe Family Transfer includes verified driver photo, OTP-verified pickup at Platform 1 with name placard, live trip share to family, child seat on request, SOS button and a 24×7 family helpline."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1459** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/SriCity.tsx:285`
  - Wording: "acceptedAnswer: { "@type": "Answer", text: "Yes — 24×7 night taxi service is available from Sri City and Tada to Chennai Airport and city."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1485** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/SriCityCorporateCab.tsx:67`
  - Wording: "24/7 dispatch from Sri City to Chennai Airport — book at least 90 minutes in advance for early-morning departures."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1491** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/SriCityCorporateCab.tsx:186`
  - Wording: "Airport → Sri City · 24/7 available · Trusted by corporate travellers since 2014."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1504** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Sullurupeta.tsx:59`
  - Wording: "City Cabs Chennai operates a 24×7 standby fleet at Chennai Airport Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1516** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:266`
  - Wording: "<title>Sullurupeta Taxi ₹2,400 | Chennai Airport, Sri City Cab 24/7</title>"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1519** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:276`
  - Wording: "<meta property="og:title" content="Sullurupeta Taxi ₹2,400 | Chennai Airport, Sri City Cab 24/7" />"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1521** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:286`
  - Wording: "<meta name="twitter:title" content="Sullurupeta Taxi ₹2,400 | Chennai Airport Cab 24/7" />"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1522** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:287`
  - Wording: "<meta name="twitter:description" content="24/7 drop taxi from Sullurupeta to Chennai Airport ₹2,400."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1526** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:311`
  - Wording: "We operate 24×7 drop taxis, airport transfers, outstation cabs, full-day rentals and "near me" local pickups across Sullurpet, Sri City, Tada, Naidupet, Gummidipoondi and Tirupati — with transparent fares, GPS-tracked sedans and SUVs, and police-verified chauf"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1534** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Sullurupeta.tsx:430`
  - Wording: "If your guest, family member or executive lands at MAA and needs an immediate cab to Sullurupeta, Sri City or Tada, City Cabs maintains a 24×7 standby fleet at Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1538** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/Sullurupeta.tsx:626`
  - Wording: "<p className="text-muted-foreground">Drop taxi · Airport transfer · Outstation · Full-day rental — 24/7</p>"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1631** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/routes/ReverseRoutePage.tsx:65` +1
  - Wording: "24/7 drop taxi, MAA airport drop, transparent fare, GST invoice.`.slice(0, 160);"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-1669** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/pages/routes/RoutePageTemplate.tsx:477`
  - Wording: "Our {from} to {to} taxi service is available 24/7, including early morning airport pickups and late-night drops."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1679** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `public/offline.html:112`
  - Wording: "<p style="margin-top: 20px; font-size: 14px;">Available 24/7 for airport transfers and outstation cabs</p>"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-1698** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-ai-recommendation-v2026.mjs:464`
  - Wording: "if (/airport/i.test(r.path)) brRows.push([r.path, "Airport pickup 24/7", r.sops.flightDelay && r.sops.airportSOP ? "flight tracking + pillar SOP documented" : "partial — missing SOP details", r.sops.airportSOP?"High":"Medium", r.sops.airportSOP?"Low":"Medium"]"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1796** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-fact-register.mjs:522`
  - Wording: "Guardrails observed\n\n- No production source, schema, metadata, URL or migration was modified.\n- No frozen claim (10,000+ trips, 1.8 lakh+ rides, since 2015, 50+ destinations, branch/fleet/corporate counts, GST/permit, driver verification, 24/7, flight track"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1804** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/audit-homepage-product-trust.mjs:36`
  - Wording: "const pillOrder = ["Fixed Fare", "Verified Drivers", "WhatsApp Confirmation", "Flight Monitoring", "24×7 Dispatch", "Instant Booking"];"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1887** · P1 · PARTIALLY VERIFIED (LOW) · type A · `scripts/vite-plugin-prerender.mjs:50`
  - Wording: "/chennai-airport-drop-taxi': { title: 'Chennai Airport Drop Taxi ₹800 | MAA Terminal 1/2/4 · 24/7', description: 'Chennai Airport drop cab ₹800 from Anna Nagar/T.Nagar, ₹699 from Adyar/Velachery."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1888** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:50`
  - Wording: "WhatsApp 24/7.', h1: 'Chennai Airport Drop Taxi (MAA)' },"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1892** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:63`
  - Wording: "/': { title: 'Cabs in Chennai ₹15/km | 24/7 Airport & Outstation Taxi', description: 'Book Chennai cabs in 30 sec • Airport drop ₹800 • Outstation ₹15/km • Sedan/SUV/Tempo • WhatsApp 84282 97982 • Instant confirmation • Rated 4.8★ on Google.', h1: 'City Cabs C"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1894** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:70`
  - Wording: "City Cabs runs 24/7 metered airport transfers from every locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, T.Nagar, Anna Nagar, OMR and ECR — with flight-tracking pickup, sedan minimum ₹800 and SUV minimum ₹1,500."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1921** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:123`
  - Wording: "/reliable-cab-booking-service-in-chennai': { title: 'Reliable Cab Booking Service Chennai ₹15/km | 24/7 WhatsApp', description: 'Reliable Chennai cab booking — airport pickup, outstation drop, corporate, wedding."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1922** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:123`
  - Wording: "WhatsApp 84282 97982.', h1: 'Reliable Cab Booking Service in Chennai', intro: 'City Cabs Chennai runs an end-to-end reliable cab booking service for airport transfers, outstation trips, corporate employee travel, wedding fleets and full-day local rentals acros"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1925** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:129`
  - Wording: "24/7 dispatch for airport, outstation & local.', h1: 'Contact City Cabs Chennai' },"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1936** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:158`
  - Wording: "/chennai-airport-to-sri-city': { title: 'Chennai Airport to Sri City Taxi ₹2,800 | MAA → SEZ 24/7', description: 'Chennai Airport (MAA) to Sri City taxi: sedan ₹2,800, SUV ₹3,800, Tempo ₹5,500 (90 km, 2 hrs)."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1937** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:158`
  - Wording: "Flight tracking, corporate billing, 24/7 dispatch.', h1: 'Chennai Airport (MAA) to Sri City Taxi', intro: 'City Cabs Chennai is the most trusted operator for Chennai International Airport (MAA) to Sri City SEZ transfers — sedan ₹2,800, SUV ₹3,800, Innova ₹4,20"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1939** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:159`
  - Wording: "/sri-city-airport-transfer': { title: 'Sri City Airport Transfer ₹2,800 | Cab to Chennai MAA 24/7', description: 'Sri City to Chennai Airport (MAA) cab: sedan ₹2,800, SUV ₹3,800."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1940** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:159`
  - Wording: "Early-morning departures, corporate billing, 24/7 doorstep pickup.', h1: 'Sri City Airport Transfer Service', intro: 'Sri City to Chennai Airport (MAA) airport transfers run 24/7 from every SEZ gate, Krea University, the Sri City Business Centre and Tada town."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1943** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:165`
  - Wording: "title: 'Sullurupeta to Chennai Airport Taxi ₹2,400 | 85 km · 24/7',"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1946** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:168`
  - Wording: "City Cabs runs 24/7 sedan and SUV drops: Sullurupeta to Chennai Airport (MAA) 85 km / 1 h 45 m ₹2,400, Sullurupeta to Sri City 18 km / 25 min ₹450, Sullurupeta to Tirupati 95 km / 2 hrs ₹1,800."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1960** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:235`
  - Wording: "Flight tracking on airport drops · 24/7 dispatch',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1987** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:686`
  - Wording: "Sedan from ₹${d.sedanFare}, SUV from ₹${d.suvFare}, including toll and driver bata, with 24/7 doorstep pickup and MAA airport drops.`,"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1994** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:782`
  - Wording: "description: `Chennai to ${talukName} cab in ${districtName} district. ${farePart} One-way drop, round trip, airport pickup, 24/7 booking with verified drivers.`.slice(0, 160),"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1995** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:784`
  - Wording: "Chennai airport (MAA) pickups and drops are available 24/7 on +91 84282 97982.`,"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1996** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `scripts/vite-plugin-prerender.mjs:790`
  - Wording: "MAA airport pickup & drop, 24/7 booking',"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-2032** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:645`
  - Wording: "Answer: Mention flight tracking, free waiting, 24/7 customer support"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2035** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:683`
  - Wording: "Include: "Chennai Airport to ${locationName}", "one-way cab", "24/7", price indicator "from ₹X/km""
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-2041** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:701`
  - Wording: "Flight tracking, meet & greet, 24/7 service from ₹14/km."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2052** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/whatsapp-webhook/index.ts:197`
  - Wording: "We provide 24/7 airport pickup & drop service at Chennai International Airport (MAA)."
  - Action: **KEEP** — Matches the pre-booked 24/7 scope. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-2059** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `index.html:173`
  - Wording: "<p class="prerender-intro">Book airport transfers, one-way outstation taxis, round trips, local hourly rentals and corporate travel across Chennai, Tamil Nadu, Andhra Pradesh, Karnataka, Kerala and Puducherry — fixed fare from ₹14/km, verified drivers, WhatsAp"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "Pre-booked trips are serviced 24/7, subject to booking confirmation." — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.

- **MAA-2060** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `index.html:174`
  - Wording: "<p class="prerender-contact">Call <a class="prerender-link" href="tel:+918428297982">+91 84282 97982</a> for round trip in Chennai, one way cab, drop taxi and 24/7 airport service across Chennai, Tirupati, Sri City, Tada, Puducherry, Sullurupeta, Nellore, Vell"
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-2061** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `index.html:276`
  - Wording: "description": "City Cabs Chennai is a trusted online cab booking service offering outstation one-way & round-trip taxis, airport transfers, local rentals, tempo travellers and luxury cars across Chennai, Tamil Nadu and South India with transparent pricing and "
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

- **MAA-2064** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `index.html:405`
  - Wording: "description": "City Cabs Chennai is an online cab booking service providing outstation one-way drops, round trips, airport transfers, hourly local rentals, tempo traveller hire and luxury car rentals across Chennai, Tamil Nadu and South India with transparent "
  - Action: **KEEP** — Matches the pre-booked 24/7 scope.

## Waiting-policy claims (34)

- **MAA-0020** · P1 · PARTIALLY VERIFIED (LOW) · type B · `src/components/FAQ.tsx:37`
  - Wording: "Driver waits at MAA Arrivals with a name placard, tracks the flight, and stays for the full free-waiting window even if the flight is delayed."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0057** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/components/Services.tsx:20`
  - Wording: "Our airport transfer service includes complimentary waiting time, clean and air-conditioned vehicles, and fixed pricing with no surge charges during peak hours or late-night travel.","
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0132** · P1 · PARTIALLY VERIFIED (LOW) · type A · `src/components/routes/PondyAirportConnectivity.tsx:12`
  - Wording: "* passage (T1 / T2 / T4, waiting time, fare) instead of prose-only facts."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0194** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:233`
  - Wording: "question: 'What if my flight is delayed for an airport drop?', answer: 'Driver waits up to 60 minutes free."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0252** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:609`
  - Wording: "question: 'How much is a cab from Chennai Airport to Sholinganallur?', answer: 'Sedan ₹900, SUV ₹1,300 — fixed fare including toll, parking and 60 minutes free waiting."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0389** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/destinationKnowledge.ts:245`
  - Wording: "question: "What is the Bengaluru airport waiting policy?", answer: "Free 60 minutes wait at BLR pickup."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0399** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/destinationKnowledge.ts:303`
  - Wording: "question: "What if my flight is delayed — will the cab still wait at MAA?", answer: "Yes — we track your flight in real-time using flight number provided at booking."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0418** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/destinationKnowledge.ts:1011`
  - Wording: "Free 60 min flight-wait at airport." },"
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0456** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/eeatFacts.ts:85`
  - Wording: "Driver waits at MAA Arrivals Pillar 6 (T1) / Pillar 11 (T4) with name placard","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0471** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/intentMap.ts:42`
  - Wording: "Flight-tracked Chennai Airport (MAA) pickup and drop with 60-minute free waiting and fixed slab fares from ₹800.","
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-0500** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/knowledgeEvidence.ts:580`
  - Wording: "fact: 'Airport arrivals get 60 minutes of free waiting after landing, tracked against live flight status.',"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-0548** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/pondyAiStacks.ts:128`
  - Wording: "Drivers meet arriving passengers at Terminal 1, 2 or 4 with a name placard, track flights free of charge, and allow 60 minutes of free waiting for international arrivals.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0644** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:758` +2
  - Wording: "condition: 'you land at MAA and need a return', recommendation: 'share the flight number — 60 minutes of free waiting is tracked from actual landing at Terminal 2.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0789** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2028`
  - Wording: "Terminal 2', 'Arrivals (domestic + international)', 'Driver tracks the flight; 60 min free waiting'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0791** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2032`
  - Wording: "The driver maps it to the correct terminal kerbside and tracks arrival delays so waiting time is not billed against a stale schedule.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0892** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3172`
  - Wording: "City Cabs adds a waiting package — ₹800 for three hours — so the same vehicle waits at the trekking base and continues to the Chennai drop or MAA terminal afterwards.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0978** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/sriCityHubPages.ts:37`
  - Wording: "body: "Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez and Krea University travellers book through City Cabs because every airport pickup includes real-time flight tracking, a 45-minute free waiting window after landing, name placards at the arrival gate, a"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0989** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `src/data/sriCityHubPages.ts:57`
  - Wording: "q: "Do you provide flight tracking and waiting time?", a: "Yes — free 45-minute waiting window after landing."
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-1049** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/AirportTransfers.tsx:94`
  - Wording: "Our driver waits at the arrivals exit with a name board."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1065** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/AirportTransfers.tsx:133`
  - Wording: "icon: Users, title: "Meet & Greet", desc: "Driver waits at arrivals with your name board" },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1164** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/pages/BookReliableCabsAlias.tsx:153`
  - Wording: "minutes of free waiting at MAA arrivals."
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.

- **MAA-1206** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:31`
  - Wording: "Driver waits at the arrivals gate of Terminal 1 (Domestic) or Terminal 4 (International) holding a printed placard with your name."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1231** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:140`
  - Wording: "Driver waits at the arrivals exit of Terminal 1 (Domestic) or Terminal 4 (International) with a printed name placard, complimentary flight tracking and 60-minute free waiting."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1246** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryOneWay.tsx:36`
  - Wording: "Driver tracks your flight, waits at arrivals with a name placard, free 60-minute waiting included for international flights." },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1253** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryTaxi.tsx:212`
  - Wording: "Our drivers track your flight, wait at the arrivals exit with a name placard, and assist with luggage."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1262** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:982`
  - Wording: "<p className="text-sm text-muted-foreground text-justify">Driver tracks your flight, waits at international arrivals (Terminal 4) with name placard."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1280** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/Contact.tsx:57`
  - Wording: "For arrivals, we wait at designated pickup points with name boards."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1318** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/DropTaxiChennai.tsx:27`
  - Wording: "We do airport drop taxi pickups with flight tracking — driver waits at arrivals with a name board."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1376** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:92`
  - Wording: "We offer flight tracking, meet-and-greet at arrivals, complimentary 45-minute waiting time, and multilingual driver assistance."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1414** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ReliableCabBookingServiceAlias.tsx:138`
  - Wording: "Flight-tracked pickup at T2/T1, 60 minutes free waiting, meet-and-greet"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1460** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/SriCity.tsx:290`
  - Wording: "Our cab waits at the station with a name placard for passengers arriving by Tirupati / Howrah-bound trains." },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-2007** · P1 · PARTIALLY VERIFIED (LOW) · type B · `supabase/functions/chatbot/index.ts:252`
  - Wording: "- Driver waits at Airport Arrivals exit with name board"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-2032** · P1 · PARTIALLY VERIFIED (MEDIUM) · type B · `supabase/functions/generate-location-content/index.ts:645`
  - Wording: "Answer: Mention flight tracking, free waiting, 24/7 customer support"
  - Action: **KEEP** — Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.

- **MAA-2063** · P1 · PARTIALLY VERIFIED (MEDIUM) · type C · `index.html:350`
  - Wording: "@type": "Thing", "name": "Flight-tracked airport pickups with 60-minute free waiting time"},"
  - Action: **VERIFY INTERNALLY** — Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.