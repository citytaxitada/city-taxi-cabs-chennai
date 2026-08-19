# 11. Airport Ambiguous Facts

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


A claim is AMBIGUOUS when the wording cannot be attributed to exactly one of A (official airport rule), B (City Cabs procedure) or C (commercial policy) from the evidence available.

AMBIGUOUS: **24** · CONTRADICTED: **65**

## Ambiguous

- **MAA-0145** · P1 · AMBIGUOUS (LOW) · type C · `src/components/routes/PondyAirportConnectivity.tsx:66`
  - Wording: "directions, with no airport entry or parking surcharge."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0390** · P0 · AMBIGUOUS (LOW) · type C · `src/data/destinationKnowledge.ts:245`
  - Wording: "Pre-paid airport entry fee ₹185 (we handle this)."
  - Action: **VERIFY EXTERNALLY** — Specific rupee amount for an airport entry/parking charge with no dated Tier 1 (AAI/MAA tariff) citation in the repository. Entry fee and parking fee are distinct charges and must not be used interchangeably.

- **MAA-0547** · P0 · AMBIGUOUS (LOW) · type C · `src/data/pondyAiStacks.ts:128`
  - Wording: "A Chennai Airport (MAA) to Pondicherry taxi costs ₹3,200 for a sedan and ₹4,500 for an SUV, inclusive of toll, GST and driver bata with no airport entry or parking fee."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

- **MAA-0654** · P0 · AMBIGUOUS (LOW) · type A · `src/data/reverseRouteContent.ts:864`
  - Wording: "purpose: 'Executive and delegation travel', who: 'Head-office leadership and overseas delegations', typicalTrip: 'MAA meet-and-greet → SEZ gate, day-hire vehicle retained' },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-0979** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:40`
  - Wording: "heading: "Pickup zones at Chennai Airport","
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-0981** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:41`
  - Wording: "Pre-paid corporate accounts receive a meet-and-greet at the arrival gate with KREA / Kimberly-Clark / Daikin signage on request.","
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1007** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:182`
  - Wording: "q: "Can you pick up a supplier from Chennai Airport directly to Sri City?", a: "Yes — MAA → Sri City SEZ vendor gate sedan ₹3,000, SUV ₹3,800, with name placard and GST invoice." },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1165** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/BookReliableCabsAlias.tsx:166`
  - Wording: "reports to your pickup point 15 minutes before scheduled time on airport"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1171** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:24`
  - Wording: "question: "How much does a Chennai Airport drop taxi cost?", answer: "Airport drop fares depend on pickup zone: ₹800 from Anna Nagar/T.Nagar, ₹699 from Adyar/Velachery, ₹799 from OMR/Sholinganallur, ₹899 from Tambaram, ₹999 from outer Chennai."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1226** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:117`
  - Wording: "Free flight tracking, meet-and-greet at arrivals, and 60-minute waiting included for international flights."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1234** · P0 · AMBIGUOUS (LOW) · type C · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:176`
  - Wording: "No airport entry/parking surcharge."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

- **MAA-1254** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:257`
  - Wording: "Most offer same-day delivery for birthday bouquets, anniversary décor, wedding floral arrangements, and meet-and-greet welcome bouquets at hotels."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1259** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:823`
  - Wording: "For birthdays, weddings, anniversaries, meet-and-greet welcome bouquets, hotel room décor or corporate events, these reliable florists deliver across Pondicherry:"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1419** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/Resources.tsx:35`
  - Wording: "title: "Chennai airport transfer guide", path: "/blog/chennai-airport-transfer-guide", summary: "Terminals, pillars, meet-and-greet, night arrival tips." },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1463** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/SriCity.tsx:455`
  - Wording: "<li className="flex gap-2"><Phone className="h-4 w-4 text-primary mt-1" /><span><strong>OTP-verified pickup</strong> at Chennai Central Platform 1 with name placard</span></li>"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1495** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/SriCityCorporateCab.tsx:233`
  - Wording: "meet-and-greet at arrivals, and pre-paid for corporate accounts and overseas visitors."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1599** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/TravelGuide.tsx:93`
  - Wording: "text": "Exit Chennai International Airport, head to the taxi pickup area, take Old Mahabalipuram Road (OMR) which merges into East Coast Road (ECR), drive past Sholinganallur, Kelambakkam and Kovalam, and arrive at Mahabalipuram in roughly 1 to 1.5 hours cover"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1607** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/TravelGuide.tsx:193`
  - Wording: "answer: "Exit Chennai International Airport, head to the taxi pickup area, take Old Mahabalipuram Road (OMR) which merges into East Coast Road (ECR), drive past Sholinganallur, Kelambakkam and Kovalam, and arrive at Mahabalipuram in roughly 1 to 1.5 hours cove"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1678** · P0 · AMBIGUOUS (LOW) · type A · `public/llms.txt:35`
  - Wording: "- [Chennai Airport (MAA) to Pondicherry Taxi](/chennai-airport-to-pondicherry-taxi): Airport pickup with flight tracking, meet and greet."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1778** · P1 · AMBIGUOUS (LOW) · type A · `scripts/audit-fact-register.mjs:104`
  - Wording: "id: "MEETGREET", cat: "Service", re: /meet\s*(?:&|and)\s*greet|placard|name board/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — operational claim" },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1782** · P1 · AMBIGUOUS (LOW) · type A · `scripts/audit-fact-register.mjs:128`
  - Wording: "id: "APORT_OPS", cat: "Airport", re: /(?:arrival|departure)\s*(?:gate|kerb|curb|forecourt|hall)[^.\n<]{0,60}|pick[- ]?up (?:point|zone|bay)[^.\n<]{0,50}|airport (?:entry|parking|toll|charge)[^.\n<]{0,50}/gi, status: "AMBIGUOUS", conf: "LOW", evidence: "Tier 1 "
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1964** · P1 · AMBIGUOUS (LOW) · type A · `scripts/vite-plugin-prerender.mjs:246`
  - Wording: "Flight tracking, name placard, 45-min free wait."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1969** · P1 · AMBIGUOUS (LOW) · type A · `scripts/vite-plugin-prerender.mjs:252`
  - Wording: "Flight tracking · name placard · 45-min free wait',"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-2037** · P0 · AMBIGUOUS (LOW) · type A · `supabase/functions/generate-location-content/index.ts:689`
  - Wording: "- Flight tracking & meet and greet service"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

## Contradicted

- **MAA-0058** · P1 · CONTRADICTED (MEDIUM) · type B · `src/components/Services.tsx:21`
  - Wording: "features: ["Real-Time Flight Tracking System", "Meet & Greet at Arrivals", "Complimentary 30-Minute Waiting", "Fixed Rates - No Surge Pricing", "24/7 Airport Pickup & Drop", "Multiple Vehicle Options Available"],"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0207** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 1 (T1) handles most domestic departures (IndiGo, SpiceJet, Air India Express)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0208** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 4 (T4) handles a few domestic arrivals."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0269** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:729`
  - Wording: "Chennai International Airport (MAA) — Terminal 1 (domestic) and Terminal 4 (international); name-board service available',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0455** · P1 · CONTRADICTED (MEDIUM) · type B · `src/data/eeatFacts.ts:83`
  - Wording: "Real-time flight tracking via flight number — driver dispatch auto-adjusts to ATA","
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-0489** · P0 · CONTRADICTED (LOW) · type A · `src/data/knowledgeEvidence.ts:98`
  - Wording: "fact: 'MAA operates Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0542** · P0 · CONTRADICTED (LOW) · type A · `src/data/pondyAiStacks.ts:116`
  - Wording: "label: "Terminals", value: "T1, T2 domestic · T4 international" },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0568** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:236`
  - Wording: "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), T-Nagar, OMR / Sholinganallur IT corridor, Anna Nagar, Egmore and Central railway stations, Kilambakkam bus terminal and the Krea admin office at Alwarpet."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0573** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:261`
  - Wording: "Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0582** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:327`
  - Wording: "Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0583** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:329` +1
  - Wording: "terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0584** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:330` +1
  - Wording: "terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0585** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:331` +3
  - Wording: "terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0591** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:353`
  - Wording: "Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines and most long-haul carriers."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0615** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:520`
  - Wording: "Terminal 1 (T1)', 'Domestic departures', '3 hours before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0616** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:521`
  - Wording: "Terminal 2 (T2)', 'All arrivals — shared kerbside', 'Pickup tracked from actual landing'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0617** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:522`
  - Wording: "Terminal 4 (T4)', 'International departures', '4 hours before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0635** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:729`
  - Wording: "MAA is the IATA code for Chennai International Airport, run by the Airports Authority of India and the primary long-haul gateway for the Sri City cluster: Terminal 1 for domestic departures, Terminal 2 for arrivals, Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0666** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:981`
  - Wording: "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), the OMR / Sholinganallur IT corridor, T-Nagar, Anna Nagar, Central and Egmore railway stations, and the ORR IT parks at Ambattur and Perungalathur."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0669** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1006`
  - Wording: "Drivers are familiar with Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0678** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1070`
  - Wording: "Drivers hold live flight tracking for Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures), with meet-and-greet at the T2 kerbside on request.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0679** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1072` +2
  - Wording: "terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0680** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1073` +2
  - Wording: "terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside pickup' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0681** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1074`
  - Wording: "terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)' },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0687** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1096`
  - Wording: "City Cabs drops directly at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0698** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1149`
  - Wording: "City Cabs Chennai operates a Ponneri branch (near the railway station on GNT Road) offering flat sedan drops at ₹1,500 to any Chennai address and ₹1,800 to Chennai International Airport (MAA) — 52 km / 1 hr 10 min via NH-16 south, Redhills, Madhavaram and the "
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0718** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1247`
  - Wording: "Terminal 1 (T1)', 'Domestic departures — IndiGo, Air India Express, Akasa, SpiceJet', '2 hr 30 min before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0719** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1248`
  - Wording: "Terminal 2 (T2)', 'International + domestic arrivals, shared kerbside pickup', 'Track flight; driver auto-adjusts'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0720** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1249`
  - Wording: "Terminal 4 (T4)', 'International departures — Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines', '3 hr before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0738** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1462` +1
  - Wording: "MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0766** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1849`
  - Wording: "Drivers carry e-permits to clear the AP-TN border in under 5 minutes and hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0771** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1875`
  - Wording: "City Cabs drops at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0788** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2027`
  - Wording: "Terminal 1', 'Domestic departures', '3 hr before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0789** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2028`
  - Wording: "Terminal 2', 'Arrivals (domestic + international)', 'Driver tracks the flight; 60 min free waiting'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0790** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2029`
  - Wording: "Terminal 4', 'International departures', '3 hr 30 min before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0828** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2524`
  - Wording: "City Cabs drops at Terminal 1 for domestic (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0851** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2786`
  - Wording: "MAA is the IATA code for Chennai International Airport, the nearest full-service international gateway to Nellore, with domestic departures at Terminal 1, arrivals at Terminal 2 and international departures at Terminal 4.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0877** · P1 · CONTRADICTED (MEDIUM) · type B · `src/data/reverseRouteContent.ts:3062`
  - Wording: "Tada drivers run live flight tracking so the drop lane is chosen before the vehicle reaches the airport approach road.',"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-0883** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:3088`
  - Wording: "Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India and Malaysia Airlines."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0904** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:3362`
  - Wording: "MAA is the IATA code for Chennai International Airport, the arrival and departure point for this corridor, where Terminal 1 handles domestic departures, Terminal 2 all arrivals and Terminal 4 international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0980** · P0 · CONTRADICTED (LOW) · type A · `src/data/sriCityHubPages.ts:41`
  - Wording: "body: "We pick up from both Terminal 1 (domestic) and Terminal 4 (international) at the designated taxi bays."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1055** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:114`
  - Wording: "Available 24/7 with flight tracking for both Terminal 1 (Domestic) and Terminal 4 (International).""
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1061** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:126`
  - Wording: "We drop at Terminal 1 for domestic (IndiGo, Air India Express, Akasa), Terminal 4 for international departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1117** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:516`
  - Wording: "Terminal-aware drop (T1 domestic / T4 international)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1125** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:539`
  - Wording: "<li><strong>Terminal 1 (T1)</strong> — Domestic departures: IndiGo, Air India Express, Akasa Air.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1126** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:540`
  - Wording: "<li><strong>Terminal 2 (T2)</strong> — International + domestic arrivals; shared kerbside pickup lane.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1127** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:541`
  - Wording: "<li><strong>Terminal 4 (T4)</strong> — International departures: Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1132** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/AirportTransfers.tsx:557`
  - Wording: "Our <strong>private car hire Chennai</strong> airport service includes complimentary flight tracking — if your arrival is delayed, we automatically adjust pickup time at no extra cost."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1158** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/BookReliableCab.tsx:233`
  - Wording: "Flight tracking, meet & greet service, and punctual arrivals guaranteed."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1174** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:27`
  - Wording: "question: "Which Chennai airport terminals do you serve?", answer: "We drop at MAA Terminal 1 (international), Terminal 4 (domestic Indigo/Air India/Vistara) and the new Terminal 2 (domestic)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T2 = domestic / T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1192** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:133`
  - Wording: "We coordinate departures with terminal-wise traffic patterns — drops to Terminal 1 (international) leave a buffer for security queues, Terminal 4 (domestic Indigo/AI) accounts for forecourt congestion, and Terminal 2 drops use the newer entrance.</p>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international / T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1206** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:31`
  - Wording: "Driver waits at the arrivals gate of Terminal 1 (Domestic) or Terminal 4 (International) holding a printed placard with your name."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1231** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:140`
  - Wording: "Driver waits at the arrivals exit of Terminal 1 (Domestic) or Terminal 4 (International) with a printed name placard, complimentary flight tracking and 60-minute free waiting."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1252** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:212`
  - Wording: "We offer direct airport pickup from Chennai International Airport (MAA) Terminal 1 (Domestic) and Terminal 4 (International)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1278** · P0 · CONTRADICTED (LOW) · type A · `src/pages/Contact.tsx:57`
  - Wording: "answer: "Yes, we serve both Domestic Terminal 1 (T1) and International Terminal (T3) at Chennai International Airport (MAA)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international / T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1305** · P1 · CONTRADICTED (MEDIUM) · type B · `src/pages/Contact.tsx:752`
  - Wording: "<li className="flex gap-2"><span className="text-primary font-bold">✓</span> Real-time flight tracking with free wait time on delays</li>"
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1306** · P0 · CONTRADICTED (LOW) · type A · `src/pages/Contact.tsx:753`
  - Wording: "<li className="flex gap-2"><span className="text-primary font-bold">✓</span> Meet & greet at T1 (Domestic) and T3 (International) with name board</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1407** · P0 · CONTRADICTED (LOW) · type A · `src/pages/PondicherryToChennaiTaxi.tsx:43`
  - Wording: "Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International) and aim to reach 3 hours before international departures." },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1675** · P1 · CONTRADICTED (MEDIUM) · type B · `public/llms.txt:13`
  - Wording: "- [Airport Transfers](/airport-transfers): Chennai MAA pickup and drop with real-time flight tracking."
  - Action: **SCOPE MORE NARROWLY** — Owner scope is: "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven)." — wording here implies automatic, guaranteed or universal real-time tracking.

- **MAA-1832** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:287`
  - Wording: "p: `${from} to MAA terminal 4 drop`, t: "logistics", need: /terminal|international/ },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1839** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:397`
  - Wording: "MAA", "hasTerminal", "Terminal 1 (Domestic)", has("terminal 1") || has("domestic"), false],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1840** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:398`
  - Wording: "MAA", "hasTerminal", "Terminal 4 (International)", has("terminal 4") || has("international"), false],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1842** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:428`
  - Wording: "MAA --> T1[Terminal 1 Domestic]"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1843** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:429`
  - Wording: "MAA --> T4[Terminal 4 International]"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-1866** · P1 · CONTRADICTED (LOW) · type A · `scripts/audit-reverse-routes.mjs:663`
  - Wording: "Add a **Terminal disambiguation chip row** (T1 domestic / T4 international) with buffer minutes — component only, no copy edit."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source. Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.