# 11. Airport Critical Facts (P0)

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


P0 = wrong fee, wrong terminal, wrong pickup location, compliance risk, or anything that could send a customer to the wrong place.

P0 claims: **249**

- **MAA-0113** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/components/destination/DestinationKnowledgeBlock.tsx:274`
  - Wording: "<Bus className="h-5 w-5 text-primary" />Bus terminal"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0198** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:252`
  - Wording: "description: 'Complete Chennai Airport (MAA) cab guide — fares from every locality, pickup zones, terminal map, flight tracking, 24/7 booking, and tips for early/late flights.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0199** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:253`
  - Wording: "excerpt: 'A complete cab guide for Chennai Airport (MAA) — fares from every major locality, pickup zone instructions, terminal layout, and tips for early-morning and red-eye flights.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0204** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:263`
  - Wording: "This guide covers fares from every major Chennai locality, terminal-specific pickup instructions, flight-tracking, and how to handle pre-dawn or red-eye departures.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0205** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:265`
  - Wording: "MAA has 4 terminals; T2 (international) and T1/T4 (domestic) are the busiest',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0206** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:272`
  - Wording: "heading: 'Chennai Airport terminal map', id: 'terminals', body: ["
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0207** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 1 (T1) handles most domestic departures (IndiGo, SpiceJet, Air India Express)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0208** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 4 (T4) handles a few domestic arrivals."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0209** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 2 (T2) handles all international flights."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0210** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "Terminal 3 (T3) is currently used for some domestic operations."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0211** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:273`
  - Wording: "T1 and T2 are connected by a 350-metre covered walkway; T4 is a 5-minute shuttle ride away.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0222** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:291`
  - Wording: "Avoid touts inside the terminal building."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0224** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:293`
  - Wording: "heading: 'Booking for international arrivals (T2)', id: 'international', body: ["
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0225** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:294`
  - Wording: "For T2 arrivals, allow 45 minutes after landing for immigration and baggage."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0226** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/blogPosts.ts:294`
  - Wording: "City Cabs monitors your flight number in real time — the driver arrives at the pickup zone exactly when you need them, not before (avoiding airport parking fees that get passed back to you) and not after (no waiting in the heat with luggage).',"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0231** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:308`
  - Wording: "question: 'Where do I find my pre-booked cab at Chennai Airport?', answer: 'Exit Arrivals (T1, T2 or T4) and walk to the designated Pickup Zone opposite the Arrivals exit, beyond the kiss-and-fly lane."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0256** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/blogPosts.ts:615`
  - Wording: "question: 'How do I arrange a visitor pickup with name board?', answer: 'Book through our corporate desk (+91 84282 97982) or website Corporate Cab page."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0265** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:693`
  - Wording: "Chennai Airport (MAA, Terminal 1 & 4) ↔ Sri City — Sedan ₹3,000 · SUV ₹4,500 · Tempo Traveller (12-seat) ₹6,500',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0269** · P0 · CONTRADICTED (LOW) · type A · `src/data/blogPosts.ts:729`
  - Wording: "Chennai International Airport (MAA) — Terminal 1 (domestic) and Terminal 4 (international); name-board service available',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0274** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/blogPosts.ts:779`
  - Wording: "name: 'Choose your Chennai pickup point', text: 'Pick one of: MAA Airport (T1/T4), MGR Chennai Central, Egmore, Koyambedu CMBT, OMR, Anna Nagar, T Nagar, Velachery or doorstep address.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0379** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/clusterQueryIntent.ts:104`
  - Wording: "q: "Can I get a cab from Chennai airport at any hour?", a: "Yes — City Cabs runs a 24×7 standby fleet at MAA Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0390** · P0 · AMBIGUOUS (LOW) · type C · `src/data/destinationKnowledge.ts:245`
  - Wording: "Pre-paid airport entry fee ₹185 (we handle this)."
  - Action: **VERIFY EXTERNALLY** — Specific rupee amount for an airport entry/parking charge with no dated Tier 1 (AAI/MAA tariff) citation in the repository. Entry fee and parking fee are distinct charges and must not be used interchangeably.

- **MAA-0391** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/destinationKnowledge.ts:245`
  - Wording: "Use Terminal 2 Bay 7 for cab pickup (newest)." },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0403** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/destinationKnowledge.ts:458`
  - Wording: "busTerminal: "Mahabalipuram bus terminal on ECR — TNSTC buses every 30 min to Chennai Broadway.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0405** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/destinationKnowledge.ts:521`
  - Wording: "busTerminal: "Mattuthavani Bus Terminal — TNSTC + private operators to all TN cities.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0456** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/eeatFacts.ts:85`
  - Wording: "Driver waits at MAA Arrivals Pillar 6 (T1) / Pillar 11 (T4) with name placard","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0462** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/forwardRouteKnowledge.ts:88`
  - Wording: "MAA serves domestic and international operations across its terminal buildings, so visitors should confirm the terminal on their ticket before booking a pickup.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0489** · P0 · CONTRADICTED (LOW) · type A · `src/data/knowledgeEvidence.ts:98`
  - Wording: "fact: 'MAA operates Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0490** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/knowledgeEvidence.ts:103`
  - Wording: "usedIn: ['airport-transfer', 'compare-terminal'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0494** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/knowledgeEvidence.ts:340`
  - Wording: "fact: 'Kattupalli Port is a container and shipyard terminal north of Ennore on the Tiruvallur coast, reached from the NH-16 corridor via Ponneri and Minjur.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0509** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/localityKnowledge.ts:93`
  - Wording: "railwayStation: "Velachery MRTS Terminal","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0515** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/localityKnowledge.ts:268`
  - Wording: "Hotel-guest and consulate-visitor traffic drives high airport-drop volume; we maintain GST invoicing and a dedicated 5-star pickup SOP (porch wait, name placard, English-speaking driver).","
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0542** · P0 · CONTRADICTED (LOW) · type A · `src/data/pondyAiStacks.ts:116`
  - Wording: "label: "Terminals", value: "T1, T2 domestic · T4 international" },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0544** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/pondyAiStacks.ts:121`
  - Wording: "MAA airport to Pondicherry is ₹3,200 sedan and ₹4,500 SUV with no airport surcharge.","
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0545** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/pondyAiStacks.ts:122`
  - Wording: "Driver meets you at the arrivals exit of T1, T2 or T4 with a printed name placard.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0547** · P0 · AMBIGUOUS (LOW) · type C · `src/data/pondyAiStacks.ts:128`
  - Wording: "A Chennai Airport (MAA) to Pondicherry taxi costs ₹3,200 for a sedan and ₹4,500 for an SUV, inclusive of toll, GST and driver bata with no airport entry or parking fee."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

- **MAA-0548** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/pondyAiStacks.ts:128`
  - Wording: "Drivers meet arriving passengers at Terminal 1, 2 or 4 with a name placard, track flights free of charge, and allow 60 minutes of free waiting for international arrivals.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0549** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/pondyAiStacks.ts:130`
  - Wording: "Send flight number, terminal and landing time when booking.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0554** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/pondyAiStacks.ts:162`
  - Wording: "State your terminal — T1, T2 or T4 — for airport drops.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0561** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:34`
  - Wording: "terminals: Array<{ terminal: string; use: string }>;"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0565** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:230`
  - Wording: "Chennai International Airport (MAA) T1 / T2 / T4 terminal drop available 24×7 via NH-16 + ORR',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0568** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:236`
  - Wording: "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), T-Nagar, OMR / Sholinganallur IT corridor, Anna Nagar, Egmore and Central railway stations, Kilambakkam bus terminal and the Krea admin office at Alwarpet."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0572** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:261`
  - Wording: "Yes — Sri City to MAA terminal drop is included in the ₹3,000 sedan / ₹5,500 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0573** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:261`
  - Wording: "Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0575** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:290`
  - Wording: "Door-to-door from any Sri City SEZ gate (Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg’s, Panasonic, Havells) and Krea University; MAA airport terminal drop included 24×7.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0576** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:299` +1
  - Wording: "label: 'MAA airport', value: 'T1 / T2 / T4 all served' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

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

- **MAA-0588** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:343`
  - Wording: "Sri City to MAA airport is ₹3,200 for a sedan (Swift Dzire, Etios) and ₹5,800 for an SUV (Innova Crysta, Ertiga) — inclusive of NH-16 toll, AP-TN inter-state permit, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0590** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:351`
  - Wording: "question: 'Which MAA terminal does the driver drop at for international flights from Sri City?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0591** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:353`
  - Wording: "Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines and most long-haul carriers."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0592** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:353`
  - Wording: "Share your PNR at booking and the driver drops directly at the T4 kerbside — no terminal-swap detour.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0596** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:363`
  - Wording: "Meet-and-greet with name board is included at T2 arrivals kerb.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0597** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/reverseRouteContent.ts:378`
  - Wording: "City Cabs Chennai serves Tada as an anchored pickup zone at ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport, inclusive of toll, AP-TN permit and GST."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0602** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:432`
  - Wording: "label: 'Terminal for international', value: 'T4' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0603** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:433`
  - Wording: "label: 'Terminal for domestic', value: 'T1' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0613** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:517`
  - Wording: "heading: 'Which MAA terminal applies to your flight?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0614** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:518`
  - Wording: "columns: ['Terminal', 'Use', 'Leave Sri City'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0615** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:520`
  - Wording: "Terminal 1 (T1)', 'Domestic departures', '3 hours before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0616** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:521`
  - Wording: "Terminal 2 (T2)', 'All arrivals — shared kerbside', 'Pickup tracked from actual landing'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0617** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:522`
  - Wording: "Terminal 4 (T4)', 'International departures', '4 hours before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0618** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:525`
  - Wording: "Share the PNR at booking so the driver goes straight to the correct kerbside with no terminal-swap detour.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0629** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:643`
  - Wording: "Share the PNR so the driver goes straight to T1 or T4 with no terminal swap.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0635** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:729`
  - Wording: "MAA is the IATA code for Chennai International Airport, run by the Airports Authority of India and the primary long-haul gateway for the Sri City cluster: Terminal 1 for domestic departures, Terminal 2 for arrivals, Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0642** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:756`
  - Wording: "condition: 'your flight is international', recommendation: 'leave Sri City 4 hours before departure and book to Terminal 4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0643** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:757` +1
  - Wording: "condition: 'your flight is domestic', recommendation: 'leave 3 hours ahead and book to Terminal 1.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0644** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:758` +2
  - Wording: "condition: 'you land at MAA and need a return', recommendation: 'share the flight number — 60 minutes of free waiting is tracked from actual landing at Terminal 2.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0646** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:785`
  - Wording: "condition: 'you arrive at MAA and go straight to the plant', recommendation: 'book meet-and-greet at T2 with the gate pass pre-arranged for the same vehicle.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0650** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:848`
  - Wording: "period: '02:00–04:00', scale: 'hour', pattern: 'Empty highway and empty ORR; the most reliable slot of the day.', advice: 'Best for red-eye international departures from T4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0653** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:861`
  - Wording: "purpose: 'Airport connections', who: 'SEZ executives, expatriate managers, campus travellers and NRI families', typicalTrip: 'Sri City → MAA Terminal 1 / 4, ₹3,200 sedan, 2 hr – 2 hr 15 min' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0654** · P0 · AMBIGUOUS (LOW) · type A · `src/data/reverseRouteContent.ts:864`
  - Wording: "purpose: 'Executive and delegation travel', who: 'Head-office leadership and overseas delegations', typicalTrip: 'MAA meet-and-greet → SEZ gate, day-hire vehicle retained' },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-0656** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:873`
  - Wording: "intent: 'Airport', sampleQuery: 'Sri City to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0663** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:973`
  - Wording: "Chennai International Airport (MAA) terminal drop in 75–90 minutes via NH-16 + Outer Ring Road (ORR)',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0666** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:981`
  - Wording: "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), the OMR / Sholinganallur IT corridor, T-Nagar, Anna Nagar, Central and Egmore railway stations, and the ORR IT parks at Ambattur and Perungalathur."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0668** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1006`
  - Wording: "Yes — Gummidipoondi to MAA terminal drop is ₹2,100 sedan / ₹3,200 SUV, inclusive of NH-16 toll and Outer Ring Road (ORR) approach."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0669** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1006`
  - Wording: "Drivers are familiar with Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0671** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1030`
  - Wording: "Door-to-door from every SIPCOT gate (Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units, Hyundai supplier feeder), Gummidipoondi railway station, Kavaraipettai and Elavur; MAA airport terminal drop (T1 / T2 / T4) included 24×7 via NH-16 and the Chenna"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0672** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1039`
  - Wording: "label: 'MAA airport', value: '62 km · T1 / T2 / T4 all served' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0677** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1070`
  - Wording: "City Cabs Chennai charges a flat ₹2,100 sedan (Swift Dzire, Etios) and ₹3,200 SUV (Innova Crysta, Ertiga), inclusive of NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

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

- **MAA-0684** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1086`
  - Wording: "Gummidipoondi to MAA airport is ₹2,100 for a sedan (Swift Dzire, Etios) and ₹3,200 for an SUV (Innova Crysta, Ertiga) — fully inclusive of NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0686** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1094` +2
  - Wording: "question: 'Which MAA terminal will the driver drop me at?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0687** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1096`
  - Wording: "City Cabs drops directly at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0688** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1096`
  - Wording: "Arrivals from both use the T2 kerbside pickup lane with meet-and-greet included.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0690** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1101`
  - Wording: "Meet-and-greet with a name board is included at T2 arrivals kerb.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0694** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/reverseRouteContent.ts:1126`
  - Wording: "City Cabs Chennai serves Kavaraipettai as an anchored pickup zone under the Gummidipoondi flat-fare structure: ₹1,700 sedan to any Chennai drop and ₹2,000 sedan to MAA airport, both inclusive of NH-16 toll and GST."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0698** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1149`
  - Wording: "City Cabs Chennai operates a Ponneri branch (near the railway station on GNT Road) offering flat sedan drops at ₹1,500 to any Chennai address and ₹1,800 to Chennai International Airport (MAA) — 52 km / 1 hr 10 min via NH-16 south, Redhills, Madhavaram and the "
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0699** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1149`
  - Wording: "SUV (Innova Crysta, Ertiga) to MAA is ₹2,700, all-inclusive of NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0707** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1184`
  - Wording: "The Gummidipoondi to Chennai fare is flat and all-inclusive: NH-16 toll, GST, driver bata and terminal parking are already inside the quoted ₹1,800 sedan / ₹2,800 SUV / ₹7,500 Tempo Traveller price."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0716** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1244`
  - Wording: "heading: 'Which MAA terminal, and how much buffer?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0717** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1245`
  - Wording: "columns: ['Terminal', 'Used for', 'Leave Gummidipoondi'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0718** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1247`
  - Wording: "Terminal 1 (T1)', 'Domestic departures — IndiGo, Air India Express, Akasa, SpiceJet', '2 hr 30 min before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0719** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1248`
  - Wording: "Terminal 2 (T2)', 'International + domestic arrivals, shared kerbside pickup', 'Track flight; driver auto-adjusts'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0720** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1249`
  - Wording: "Terminal 4 (T4)', 'International departures — Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines', '3 hr before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0721** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1252`
  - Wording: "The driver drops directly at T1 or T4 by departure type and uses the T2 kerbside lane with a name board for all arrivals.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0727** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1317`
  - Wording: "whatItIs: 'The road link serving Kattupalli shipyard and container terminal, reached via Ponneri from the NH-16 corridor.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0731** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1351`
  - Wording: "topic: 'Terminal drop accuracy',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0732** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1353`
  - Wording: "Bookings that include the airline or PNR are dropped at the correct terminal on the first approach; bookings without it occasionally require a T1↔T4 re-approach costing 10–15 minutes.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0735** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1401`
  - Wording: "Arrivals are met at the T2 kerbside lane with a name board; do not walk to the multi-level car park.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0737** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1419`
  - Wording: "name: 'Chennai International Airport terminal operations', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0738** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1462` +1
  - Wording: "MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0739** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1480`
  - Wording: "Kattupalli Port is a container terminal and shipyard on the Tiruvallur coast north of Ennore, reached from Gummidipoondi via the Ponneri–Minjur road in about 45 minutes.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0741** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1503`
  - Wording: "condition: 'your flight is international', recommendation: 'leave Gummidipoondi 3 hours before departure and book to Terminal 4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0742** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1504` +1
  - Wording: "condition: 'your flight is domestic', recommendation: 'leave 2 hr 30 min ahead and book to Terminal 1.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0744** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1592`
  - Wording: "purpose: 'Airport connections', who: 'SIPCOT staff, expatriate plant engineers and corridor families', typicalTrip: 'Gummidipoondi → MAA Terminal 1 / 4, sedan, 75–90 minutes' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0746** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1603`
  - Wording: "intent: 'Airport', sampleQuery: 'Gummidipoondi to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0760** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1793`
  - Wording: "Yes — Sullurupeta to MAA terminal drop runs 24x7 and is included in the ₹3,200 sedan / ₹5,500 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0761** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1812`
  - Wording: "Door-to-door from Sullurupeta town, railway station or ISRO SHAR perimeter; MAA airport terminal drop 24x7."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0766** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1849`
  - Wording: "Drivers carry e-permits to clear the AP-TN border in under 5 minutes and hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International).',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0769** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1865`
  - Wording: "Sullurupeta to MAA airport is ₹3,400 sedan (Swift Dzire, Etios) and ₹5,800 SUV (Innova / Crysta / Ertiga) — fully inclusive of AP-TN inter-state permit, NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0771** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:1875`
  - Wording: "City Cabs drops at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0772** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1875` +1
  - Wording: "Arrivals from both use the T2 kerbside pickup lane.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0775** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/reverseRouteContent.ts:1900`
  - Wording: "City Cabs Chennai serves Tada as an anchored pickup zone: ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport — inclusive of AP-TN inter-state permit, toll and GST."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0780** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:1991`
  - Wording: "label: 'Taxi advantage', value: 'Door-to-door, 24×7, terminal-level airport drop' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0784** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2014`
  - Wording: "Pre-booked taxi', '1 hr 45 min – 2 hr 15 min', '₹3,200 sedan (whole car)', 'Yes — terminal kerbside', '24×7'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0786** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2024`
  - Wording: "heading: 'Which MAA terminal do you need?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0787** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2025`
  - Wording: "columns: ['Terminal', 'Use', 'Leave Sullurupeta'],"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0788** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2027`
  - Wording: "Terminal 1', 'Domestic departures', '3 hr before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0789** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2028`
  - Wording: "Terminal 2', 'Arrivals (domestic + international)', 'Driver tracks the flight; 60 min free waiting'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = arrivals / T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0790** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2029`
  - Wording: "Terminal 4', 'International departures', '3 hr 30 min before departure'],"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0791** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2032`
  - Wording: "The driver maps it to the correct terminal kerbside and tracks arrival delays so waiting time is not billed against a stale schedule.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0799** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2144`
  - Wording: "Share the flight number so the driver maps the correct MAA terminal.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0800** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2158`
  - Wording: "entity: 'Chennai International Airport (MAA)', relation: 'terminal drop', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0802** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2227`
  - Wording: "condition: 'your flight is international', recommendation: 'leave Sullurupeta 3 hr 30 min before departure and book a sedan to Terminal 4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0804** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2305`
  - Wording: "purpose: 'Airport connections', who: 'Sri City professionals, ISRO staff, NRI families visiting the corridor', typicalTrip: 'Sullurupeta → MAA Terminal 1 / 4, ₹3,400 sedan, 1 hr 45 min – 2 hr 15 min' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0806** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2316`
  - Wording: "intent: 'Airport', sampleQuery: 'Sullurupeta to Chennai airport cab', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0814** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2447`
  - Wording: "Yes — Nellore to MAA terminal drop is included in the ₹4,000 sedan / ₹6,500 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0816** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2461`
  - Wording: "Door-to-door from Nellore city, Krishnapatnam Port or the medical college; MAA airport terminal drop 24x7.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0823** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2498`
  - Wording: "Because the Nellore leg is long, drivers track the flight throughout the drive and adjust the terminal approach en route.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0826** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2514`
  - Wording: "Nellore to MAA airport is ₹4,300 sedan (Swift Dzire, Etios, Ciaz) and ₹7,000 SUV (Innova / Crysta / Ertiga) — fully inclusive of AP-TN inter-state permit, NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0828** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2524`
  - Wording: "City Cabs drops at Terminal 1 for domestic (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0832** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/reverseRouteContent.ts:2549`
  - Wording: "City Cabs Chennai serves the Naidupeta APSEZ / APIIC industrial park, town centre and bus stand as anchored pickup zones: ₹3,700 sedan to any Chennai drop and ₹3,900 sedan to MAA airport — inclusive of AP-TN permit, toll and GST."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0848** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2700`
  - Wording: "metric: 'Nellore → MAA terminal drive time', value: '3 hr 30 min – 4 hr', basis: 'observed' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0849** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2724`
  - Wording: "Share the flight number so arrivals waiting is tracked from actual landing at Terminal 2.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0850** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2735` +1
  - Wording: "entity: 'Chennai International Airport (MAA)', relation: 'handles Terminal 1, 2 and 4 traffic for this corridor', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0851** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:2786`
  - Wording: "MAA is the IATA code for Chennai International Airport, the nearest full-service international gateway to Nellore, with domestic departures at Terminal 1, arrivals at Terminal 2 and international departures at Terminal 4.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0852** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2795`
  - Wording: "condition: 'your flight is international', recommendation: 'leave Nellore five hours before departure and book to Terminal 4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0853** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2796`
  - Wording: "condition: 'your flight is domestic', recommendation: 'leave 4 hr 30 min ahead and book to Terminal 1.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0854** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2798`
  - Wording: "condition: 'you land at MAA and need the onward leg', recommendation: 'share the flight number — waiting is tracked from actual landing at Terminal 2.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0858** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2873`
  - Wording: "purpose: 'Airport connections', who: 'Nellore business travellers, port staff and families flying from Chennai', typicalTrip: 'Nellore → MAA Terminal 1 / 4, sedan, 3 hr 30 min – 4 hr' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0861** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:2883`
  - Wording: "intent: 'Airport', sampleQuery: 'Nellore to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal guidance', covered: true },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0871** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3011`
  - Wording: "Yes — Tada to MAA terminal drop is included in the ₹3,000 sedan / ₹5,200 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0872** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/reverseRouteContent.ts:3025`
  - Wording: "Door-to-door from Tada town, toll plaza, Tada Falls trekking base and Sri City SEZ entrance; MAA airport terminal drop included 24×7.',"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0880** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3078`
  - Wording: "Tada to MAA airport is ₹3,200 for a sedan (Swift Dzire, Etios) and ₹5,400 for an SUV (Innova Crysta, Ertiga) — inclusive of NH-16 toll, AP-TN inter-state permit, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0882** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3086`
  - Wording: "question: 'Which MAA terminal does the driver drop at for international flights from Tada?',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0883** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:3088`
  - Wording: "Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India and Malaysia Airlines."
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0884** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3088`
  - Wording: "Give the PNR when booking from Tada and the vehicle enters the T4 kerbside lane directly, avoiding a terminal-swap loop.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0892** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3172`
  - Wording: "City Cabs adds a waiting package — ₹800 for three hours — so the same vehicle waits at the trekking base and continues to the Chennai drop or MAA terminal afterwards.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0902** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3275`
  - Wording: "metric: 'Tada → MAA terminal drive time', value: '1 hr 55 min – 2 hr 10 min', basis: 'observed' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0903** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3291`
  - Wording: "Share the PNR so the driver goes straight to Terminal 4 or Terminal 1 without a terminal swap.',"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0904** · P0 · CONTRADICTED (LOW) · type A · `src/data/reverseRouteContent.ts:3362`
  - Wording: "MAA is the IATA code for Chennai International Airport, the arrival and departure point for this corridor, where Terminal 1 handles domestic departures, Terminal 2 all arrivals and Terminal 4 international departures.',"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T2 = arrivals / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0905** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3377`
  - Wording: "condition: 'your flight is international', recommendation: 'leave Tada 3 hr 30 min before departure and book to Terminal 4.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0906** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3380`
  - Wording: "condition: 'you land at MAA and need the return leg', recommendation: 'share the flight number — waiting is tracked from actual landing at Terminal 2.' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0909** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3455`
  - Wording: "purpose: 'Airport connections', who: 'Sri City staff, corridor families and trekkers flying out of Chennai', typicalTrip: 'Tada → MAA Terminal 1 / 4, sedan, about 2 hours' },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0910** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/reverseRouteContent.ts:3464`
  - Wording: "intent: 'Airport', sampleQuery: 'Tada to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal guidance', covered: true },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0920** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/routeContent.ts:69`
  - Wording: "We provide doorstep drop at Coimbatore International Airport (CJB) Terminal entrance."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0937** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/data/routeContent.ts:546`
  - Wording: "Our cabs offer door-to-door pickup from anywhere in Chennai including the airport (MAA), OMR, Anna Nagar, T-Nagar, Tambaram and Velachery, with drop at Tada town, the toll plaza, the trekking base or the Sri City entrance."
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-0976** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/sriCityHubPages.ts:27`
  - Wording: "The 90 km NH-16 run takes 2 hours via Tada and Naidupet, with flight tracking, terminal pickup, and corporate GST invoicing as standard.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-0978** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/sriCityHubPages.ts:37`
  - Wording: "body: "Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez and Krea University travellers book through City Cabs because every airport pickup includes real-time flight tracking, a 45-minute free waiting window after landing, name placards at the arrival gate, a"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-0979** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:40`
  - Wording: "heading: "Pickup zones at Chennai Airport","
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-0980** · P0 · CONTRADICTED (LOW) · type A · `src/data/sriCityHubPages.ts:41`
  - Wording: "body: "We pick up from both Terminal 1 (domestic) and Terminal 4 (international) at the designated taxi bays."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-0981** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:41`
  - Wording: "Pre-paid corporate accounts receive a meet-and-greet at the arrival gate with KREA / Kimberly-Clark / Daikin signage on request.","
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-0999** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/data/sriCityHubPages.ts:80`
  - Wording: "The driver starts from Tada, reaches your SEZ gate or guest house at the scheduled time, and reaches Terminal 4 with at least 2.5 hours of pre-flight buffer.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1007** · P0 · AMBIGUOUS (LOW) · type A · `src/data/sriCityHubPages.ts:182`
  - Wording: "q: "Can you pick up a supplier from Chennai Airport directly to Sri City?", a: "Yes — MAA → Sri City SEZ vendor gate sedan ₹3,000, SUV ₹3,800, with name placard and GST invoice." },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1011** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/data/sriCityHubPages.ts:252`
  - Wording: "Driver greets at arrival gate with name placard, bottled water and phone-charger cable; cabin is wiped down before pickup.","
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1049** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/AirportTransfers.tsx:94`
  - Wording: "Our driver waits at the arrivals exit with a name board."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1054** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:114`
  - Wording: "Flat sedan ₹2,100 and SUV ₹3,200 — inclusive of NH-16 toll, GST, driver bata and terminal parking."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1055** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:114`
  - Wording: "Available 24/7 with flight tracking for both Terminal 1 (Domestic) and Terminal 4 (International).""
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1060** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:125`
  - Wording: "question: "Which Chennai Airport terminal will my Gummidipoondi / Kavaraipettai / Ponneri cab drop me at?","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1061** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:126`
  - Wording: "We drop at Terminal 1 for domestic (IndiGo, Air India Express, Akasa), Terminal 4 for international departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1062** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:126`
  - Wording: "Arrivals from both use the Terminal 2 kerbside pickup lane."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1065** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/AirportTransfers.tsx:133`
  - Wording: "icon: Users, title: "Meet & Greet", desc: "Driver waits at arrivals with your name board" },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1087** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:249`
  - Wording: "description: "MAA airport cab from ₹800 • Flight tracking & meet-greet at Terminal 1/2/4 • Verified drivers • WhatsApp 84282 97982 • Instant confirmation 24/7.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1113** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:469`
  - Wording: "Fares below are inclusive of toll, GST, driver bata and terminal parking; live flight tracking and meet-and-greet at Terminal 2 kerbside are standard."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1117** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:516`
  - Wording: "Terminal-aware drop (T1 domestic / T4 international)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1120** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:523`
  - Wording: "1 hr 20 min door-to-terminal outside peak.</p>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1123** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:530`
  - Wording: "1 hr 10 min door-to-terminal; sedan ₹1,800 all-inclusive.</p>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1124** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:537`
  - Wording: "<h3 className="font-semibold mb-2">MAA terminal quick reference (shared for all three towns)</h3>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1125** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:539`
  - Wording: "<li><strong>Terminal 1 (T1)</strong> — Domestic departures: IndiGo, Air India Express, Akasa Air.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1126** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:540`
  - Wording: "<li><strong>Terminal 2 (T2)</strong> — International + domestic arrivals; shared kerbside pickup lane.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T2 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1127** · P0 · CONTRADICTED (LOW) · type A · `src/pages/AirportTransfers.tsx:541`
  - Wording: "<li><strong>Terminal 4 (T4)</strong> — International departures: Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines.</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1133** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/AirportTransfers.tsx:557`
  - Wording: "Every vehicle is thoroughly sanitized, air-conditioned, and driven by a verified, English-speaking chauffeur who meets you at the arrivals terminal with a personalised name board."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1165** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/BookReliableCabsAlias.tsx:166`
  - Wording: "reports to your pickup point 15 minutes before scheduled time on airport"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1169** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:19`
  - Wording: "const pageTitle = "Chennai Airport Drop Taxi ₹800 | MAA Terminal 1/2/4 · 24/7";"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1171** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:24`
  - Wording: "question: "How much does a Chennai Airport drop taxi cost?", answer: "Airport drop fares depend on pickup zone: ₹800 from Anna Nagar/T.Nagar, ₹699 from Adyar/Velachery, ₹799 from OMR/Sholinganallur, ₹899 from Tambaram, ₹999 from outer Chennai."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1174** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:27`
  - Wording: "question: "Which Chennai airport terminals do you serve?", answer: "We drop at MAA Terminal 1 (international), Terminal 4 (domestic Indigo/Air India/Vistara) and the new Terminal 2 (domestic)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T2 = domestic / T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1175** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:27`
  - Wording: "Inform terminal number while booking — drivers know all entry roads." },"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1181** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:67`
  - Wording: "<meta name="keywords" content="Chennai airport drop taxi, MAA airport drop cab, airport drop Chennai, airport transfer drop, Chennai airport drop fare, taxi to Chennai airport, MAA terminal drop, airport drop service, fixed price airport drop, 24 hour airport "
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1184** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:88`
  - Wording: "<p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Fixed-price airport drop cab from any Chennai locality to MAA Terminal 1, 2 or 4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1192** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportDropTaxi.tsx:133`
  - Wording: "We coordinate departures with terminal-wise traffic patterns — drops to Terminal 1 (international) leave a buffer for security queues, Terminal 4 (domestic Indigo/AI) accounts for forecourt congestion, and Terminal 2 drops use the newer entrance.</p>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international / T4 = domestic. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1205** · P0 · PARTIALLY VERIFIED (MEDIUM) · type C · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:30`
  - Wording: "There is no airport-pickup surcharge, no parking fee added later." },"
  - Action: **VERIFY INTERNALLY** — City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.

- **MAA-1206** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:31`
  - Wording: "Driver waits at the arrivals gate of Terminal 1 (Domestic) or Terminal 4 (International) holding a printed placard with your name."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1226** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:117`
  - Wording: "Free flight tracking, meet-and-greet at arrivals, and 60-minute waiting included for international flights."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1227** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:121`
  - Wording: "<div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Plane className="h-5 w-5 text-primary" /><span className="font-semibold">T1 & T4 pickup</span></div>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1231** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:140`
  - Wording: "Driver waits at the arrivals exit of Terminal 1 (Domestic) or Terminal 4 (International) with a printed name placard, complimentary flight tracking and 60-minute free waiting."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1234** · P0 · AMBIGUOUS (LOW) · type C · `src/pages/ChennaiAirportToPondicherryTaxi.tsx:176`
  - Wording: "No airport entry/parking surcharge."
  - Action: **SCOPE MORE NARROWLY** — Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.

- **MAA-1246** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryOneWay.tsx:36`
  - Wording: "Driver tracks your flight, waits at arrivals with a name placard, free 60-minute waiting included for international flights." },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1252** · P0 · CONTRADICTED (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:212`
  - Wording: "We offer direct airport pickup from Chennai International Airport (MAA) Terminal 1 (Domestic) and Terminal 4 (International)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1253** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryTaxi.tsx:212`
  - Wording: "Our drivers track your flight, wait at the arrivals exit with a name placard, and assist with luggage."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1254** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:257`
  - Wording: "Most offer same-day delivery for birthday bouquets, anniversary décor, wedding floral arrangements, and meet-and-greet welcome bouquets at hotels."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1259** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:823`
  - Wording: "For birthdays, weddings, anniversaries, meet-and-greet welcome bouquets, hotel room décor or corporate events, these reliable florists deliver across Pondicherry:"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1262** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiToPondicherryTaxi.tsx:982`
  - Wording: "<p className="text-sm text-muted-foreground text-justify">Driver tracks your flight, waits at international arrivals (Terminal 4) with name placard."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1263** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/ChennaiToPondicherryTourPackage.tsx:82`
  - Wording: "q: "Can the same package start from Chennai Airport (MAA)?", a: "Yes — we offer direct MAA airport pickup with flight tracking and meet-and-greet at arrivals."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1264** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiToPondicherryTourPackage.tsx:82`
  - Wording: "Add ₹0 for terminal pickup (no surcharge)."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1268** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ChennaiToTrichyLanding.tsx:83`
  - Wording: "We track your flight, provide meet-&-greet at MAA Terminal 1 or 4 arrivals, and bill the same per-km fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1274** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:49`
  - Wording: "For international arrivals, we offer meet & greet service at the terminal exit with name board display."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1277** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:56`
  - Wording: "question: "Do you provide airport transfers for both domestic and international terminals?","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1278** · P0 · CONTRADICTED (LOW) · type A · `src/pages/Contact.tsx:57`
  - Wording: "answer: "Yes, we serve both Domestic Terminal 1 (T1) and International Terminal (T3) at Chennai International Airport (MAA)."
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international / T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1279** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:57`
  - Wording: "Our drivers are familiar with terminal layouts, pickup zones, and airport protocols."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1280** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/Contact.tsx:57`
  - Wording: "For arrivals, we wait at designated pickup points with name boards."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1281** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:57`
  - Wording: "For departures, we drop at the correct terminal entrance based on your airline."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1284** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:89`
  - Wording: "address: "Chennai International Airport (MAA), Terminals T1 , T2, T3 & T4 Meenambakkam, Chennai, Tamil Nadu 600027","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1289** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:260`
  - Wording: "streetAddress": "Chennai International Airport (MAA), Terminals T1 , T2, T3 & T4 Meenambakkam","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1306** · P0 · CONTRADICTED (LOW) · type A · `src/pages/Contact.tsx:753`
  - Wording: "<li className="flex gap-2"><span className="text-primary font-bold">✓</span> Meet & greet at T1 (Domestic) and T3 (International) with name board</li>"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1309** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Contact.tsx:792`
  - Wording: "Chennai · Anna Nagar · T Nagar · Velachery · OMR · Adyar · Guindy · Tambaram · Meenambakkam · MAA Chennai International Airport (T1 & T3) · Gummidipoondi · Ponneri · Tiruvallur · Tada · Sri City · Naidupet · Tirupati · Pondicherry · Mahabalipuram · Vellore · K"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1318** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/DropTaxiChennai.tsx:27`
  - Wording: "We do airport drop taxi pickups with flight tracking — driver waits at arrivals with a name board."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1322** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/DropTaxiChennai.tsx:135`
  - Wording: "We also offer drop taxi services from Chennai Airport (MAA) with flight tracking and meet-and-greet at arrivals — ideal for NRI families, business travellers and tourists heading directly outstation after landing.</p>"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1376** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:92`
  - Wording: "We offer flight tracking, meet-and-greet at arrivals, complimentary 45-minute waiting time, and multilingual driver assistance."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1377** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/LuxuryCarRental.tsx:92`
  - Wording: "Our drop cab service from Chennai airport covers all domestic and international terminals at MAA.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1381** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:156`
  - Wording: "description: "Premium luxury drop taxi service from Chennai International Airport (MAA) with flight tracking, meet-and-greet, and one way cab booking to any destination.","
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1388** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/LuxuryCarRental.tsx:288`
  - Wording: "Simply share your flight details, preferred vehicle, and destination, and our chauffeur will be waiting at the arrivals hall with a name board, ready to assist with luggage and guide you to your vehicle."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1400** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/OneWayCabChennai.tsx:302`
  - Wording: "No confusion at the terminal, no language barriers with our English-speaking chauffeurs, and no surge pricing regardless of when your flight lands."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1406** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/PondicherryToChennaiTaxi.tsx:43`
  - Wording: "q: "Do you drop at Chennai International Airport (MAA)?", a: "Yes — Pondicherry to MAA terminal drop is included in the ₹3,200 sedan / ₹4,500 SUV fare."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1407** · P0 · CONTRADICTED (LOW) · type A · `src/pages/PondicherryToChennaiTaxi.tsx:43`
  - Wording: "Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International) and aim to reach 3 hours before international departures." },"
  - Action: **VERIFY EXTERNALLY** — Site asserts T1 = domestic / T1 = international / T4 = international. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.

- **MAA-1414** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/ReliableCabBookingServiceAlias.tsx:138`
  - Wording: "Flight-tracked pickup at T2/T1, 60 minutes free waiting, meet-and-greet"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1418** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Resources.tsx:33`
  - Wording: "Pickup logistics, terminal locations, night arrivals and how our flight-tracking dispatch works.","
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1419** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/Resources.tsx:35`
  - Wording: "title: "Chennai airport transfer guide", path: "/blog/chennai-airport-transfer-guide", summary: "Terminals, pillars, meet-and-greet, night arrival tips." },"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1455** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/SriCity.tsx:240`
  - Wording: "Our Safe Family Transfer includes verified driver photo, OTP-verified pickup at Platform 1 with name placard, live trip share to family, child seat on request, SOS button and a 24×7 family helpline."
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1458** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/SriCity.tsx:250`
  - Wording: "Our airport-style meet-and-greet at Platform 1 takes 2 hr 15 min door-to-door." },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1460** · P0 · PARTIALLY VERIFIED (LOW) · type B · `src/pages/SriCity.tsx:290`
  - Wording: "Our cab waits at the station with a name placard for passengers arriving by Tirupati / Howrah-bound trains." },"
  - Action: **VERIFY INTERNALLY** — Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A).

- **MAA-1463** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/SriCity.tsx:455`
  - Wording: "<li className="flex gap-2"><Phone className="h-4 w-4 text-primary mt-1" /><span><strong>OTP-verified pickup</strong> at Chennai Central Platform 1 with name placard</span></li>"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1464** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/SriCity.tsx:652`
  - Wording: "<li>• Chennai International Airport (T1/T4)</li>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1473** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/SriCity.tsx:813`
  - Wording: "Tip: For 4–8 AM MAA international departures, book the Sri City pickup by 12:00–3:00 AM so you reach Terminal 4 with a 2.5 hr pre-flight buffer."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1495** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/SriCityCorporateCab.tsx:233`
  - Wording: "meet-and-greet at arrivals, and pre-paid for corporate accounts and overseas visitors."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1504** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Sullurupeta.tsx:59`
  - Wording: "City Cabs Chennai operates a 24×7 standby fleet at Chennai Airport Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1534** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/Sullurupeta.tsx:430`
  - Wording: "If your guest, family member or executive lands at MAA and needs an immediate cab to Sullurupeta, Sri City or Tada, City Cabs maintains a 24×7 standby fleet at Terminals T1, T2, T3 and T4."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1599** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/TravelGuide.tsx:93`
  - Wording: "text": "Exit Chennai International Airport, head to the taxi pickup area, take Old Mahabalipuram Road (OMR) which merges into East Coast Road (ECR), drive past Sholinganallur, Kelambakkam and Kovalam, and arrive at Mahabalipuram in roughly 1 to 1.5 hours cover"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1607** · P0 · AMBIGUOUS (LOW) · type A · `src/pages/TravelGuide.tsx:193`
  - Wording: "answer: "Exit Chennai International Airport, head to the taxi pickup area, take Old Mahabalipuram Road (OMR) which merges into East Coast Road (ECR), drive past Sholinganallur, Kelambakkam and Kovalam, and arrive at Mahabalipuram in roughly 1 to 1.5 hours cove"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-1636** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/routes/ReverseRoutePage.tsx:129`
  - Wording: "// Shared MAA Airport node with terminal-level Place children (additive, referenced by @id)."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1657** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/routes/ReverseRoutePage.tsx:413`
  - Wording: "<h3 className="font-semibold mb-2">MAA terminal disambiguation</h3>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1659** · P0 · PARTIALLY VERIFIED (LOW) · type A · `src/pages/routes/ReverseRoutePage.tsx:416`
  - Wording: "<li key={t.terminal}><strong>{t.terminal}</strong> — {t.use}</li>"
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1676** · P0 · PARTIALLY VERIFIED (LOW) · type A · `public/llms.txt:24`
  - Wording: "- [Chennai Airport Drop Taxi](/chennai-airport-drop-taxi): Fixed zone-based fares from any Chennai locality to MAA Terminal 1/2/4 from ₹800."
  - Action: **VERIFY EXTERNALLY** — Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).

- **MAA-1678** · P0 · AMBIGUOUS (LOW) · type A · `public/llms.txt:35`
  - Wording: "- [Chennai Airport (MAA) to Pondicherry Taxi](/chennai-airport-to-pondicherry-taxi): Airport pickup with flight tracking, meet and greet."
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.

- **MAA-2037** · P0 · AMBIGUOUS (LOW) · type A · `supabase/functions/generate-location-content/index.ts:689`
  - Wording: "- Flight tracking & meet and greet service"
  - Action: **SCOPE MORE NARROWLY** — Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.