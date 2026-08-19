# 11. Airport Verified Facts

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


Only Tier 1 airport-identity facts and owner-scope-consistent operational statements reach VERIFIED / PARTIALLY VERIFIED with MEDIUM+ confidence.

## Authoritative reference statements used in this audit

- **REF-01** (Tier 1 · VERIFIED) — Chennai International Airport (IATA: MAA, ICAO: VOMM) is operated by the Airports Authority of India and located at Meenambakkam / Tirusulam, Chennai, Tamil Nadu.
  - Stable identity fact; no transition risk.
- **REF-02** (Tier 1 · PARTIALLY VERIFIED) — MAA operates a new integrated Terminal 2 alongside the legacy Terminal 1 (domestic), Terminal 3 (international, legacy) and Terminal 4 (domestic, legacy). Terminal allocation has been re-phased more than once since the T2 commissioning.
  - Terminal-to-traffic allocation is the single highest-risk airport fact on this site: it is airline-wise and has changed during the T2 phase-in. Requires a dated AAI/MAA notice or airline advisory captured on the day of publication.
- **REF-03** (Tier 1 · PARTIALLY VERIFIED) — Vehicle entry to the MAA terminal forecourt/parking is governed by the airport operator's published parking tariff. Free grace periods, per-slab parking charges and any pick-up/drop-off charge are set and revised by the airport operator, not by taxi operators.
  - The principle is Tier 1. The specific rupee amount currently stated on this site (₹185) has no dated Tier 1 citation in the repository.
- **REF-04** (Tier 1 · VERIFIED) — AAI/airport-organised kerbside taxi arrangements (prepaid counters, app-cab holding areas, commercial taxi bays) are defined by the airport operator and are distinct from where a private pre-booked operator asks its own customer to meet the driver.
  - Drives the A vs B separation used throughout this register.

## Site claims classified VERIFIED (349)

- **MAA-0024** · P2 · VERIFIED (HIGH) · type A · `src/components/FAQ.tsx:106` +1
  - Wording: "answer: "Yes, we specialize in Chennai Airport (MAA) transfers with reliable pickup and drop services."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0037** · P2 · VERIFIED (HIGH) · type A · `src/components/Footer.tsx:218`
  - Wording: "Chennai International Airport (AAI)"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0050** · P2 · VERIFIED (HIGH) · type A · `src/components/Services.tsx:17`
  - Wording: "title: "Chennai Airport Taxi Service (MAA)","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0053** · P2 · VERIFIED (HIGH) · type A · `src/components/Services.tsx:20`
  - Wording: "fullDescription: "Book hassle-free Chennai Airport cab services with City Cabs for seamless transfers to and from Chennai International Airport (MAA)."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0059** · P2 · VERIFIED (HIGH) · type A · `src/components/Services.tsx:22`
  - Wording: "keywords: "Chennai airport taxi, MAA airport cab, Chennai airport pickup, airport transfer Chennai""
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0086** · P2 · VERIFIED (HIGH) · type A · `src/components/admin/LocationContentEditor.tsx:233`
  - Wording: "placeholder="e.g., Chennai International Airport""
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0117** · P2 · VERIFIED (HIGH) · type A · `src/components/home/ServicePromiseBlock.tsx:30`
  - Wording: "icon: Plane, term: "Airports Served", value: "Chennai (MAA) · Tirupati / Renigunta (TIR)" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0119** · P2 · VERIFIED (HIGH) · type A · `src/components/locality/LocalityAirportDistance.tsx:5`
  - Wording: "// Chennai International Airport (MAA) coordinates"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0122** · P2 · VERIFIED (HIGH) · type A · `src/components/locality/LocalityAirportDistance.tsx:51`
  - Wording: "Distance from {localityName} to Chennai Airport (MAA)"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0129** · P2 · VERIFIED (HIGH) · type A · `src/components/locality/LocalityKnowledgeBlock.tsx:119`
  - Wording: "<div className="flex items-start gap-2"><Plane className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">MAA Airport</div><div>{data.airportDistanceKm} km · {data.airportDriveMin} min</div></div></div>"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0130** · P2 · VERIFIED (HIGH) · type A · `src/components/routes/PondyAirportConnectivity.tsx:7`
  - Wording: "* Chennai Airport (MAA) ↔ Pondicherry connectivity block."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0138** · P2 · VERIFIED (HIGH) · type A · `src/components/routes/PondyAirportConnectivity.tsx:41`
  - Wording: "/** Hide the MAA → Pondicherry deep link when already on that page. */"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0144** · P2 · VERIFIED (HIGH) · type A · `src/components/routes/PondyAirportConnectivity.tsx:63`
  - Wording: "Chennai International Airport (MAA) is <strong>155 km from Pondicherry</strong> and the"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0186** · P2 · VERIFIED (HIGH) · type A · `src/config/seoConfig.ts:188` +1
  - Wording: "Tada railway, Krea University, MAA airport pickup."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01). Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.

- **MAA-0191** · P2 · VERIFIED (HIGH) · type A · `src/data/areaEntities.ts:25`
  - Wording: "name: "Meenambakkam", type: "City", wikipedia: "https://en.wikipedia.org/wiki/Meenambakkam", wikidata: "https://www.wikidata.org/wiki/Q6810085", lat: 12.9810, lng: 80.1632 },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0200** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:260`
  - Wording: "imageAlt: 'Aircraft at Chennai International Airport at sunrise',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0202** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:263`
  - Wording: "Chennai International Airport (IATA: MAA) handles 22 million+ passengers a year across Terminals 1, 2, 3 and 4."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0239** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:560`
  - Wording: "description: 'Fixed cab fares from Chennai Airport (MAA) to every major OMR stop — Tidel Park, Sholinganallur, Navalur, Padur, SIPCOT."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0248** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:580`
  - Wording: "heading: 'Fixed cab fares: MAA Airport → OMR stops', id: 'fares-table', list: ["
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0250** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:599`
  - Wording: "Red-eye business travellers arriving at MAA between 1–4 AM into Sholinganallur or Navalur hotels (Hyatt, Hilton, Radisson Blu Sriperumbudur) commonly book GPS-tracked sedans."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0251** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:602`
  - Wording: "Hosting a visitor flying into MAA for an OMR office meeting?"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0257** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:615`
  - Wording: "We position a chauffeur at MAA Arrivals with a printed name card."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0262** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:661`
  - Wording: "name: 'Chennai International Airport (MAA)', lat: 12.9941, lng: 80.1709, type: 'Airport' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0266** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:707`
  - Wording: "Semester start (August & January): bulk pickups from MGR Central, Egmore and MAA Airport for incoming students with luggage."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0267** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:709`
  - Wording: "Exam-week back-home runs: one-way drops to MGR Central / Egmore / MAA Airport with luggage."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0268** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:711`
  - Wording: "Internship-window airport runs: early-morning MAA pickups for Bangalore/Mumbai/Delhi internships — confirmed driver name + photo SMS 12 hours ahead.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0270** · P2 · VERIFIED (HIGH) · type A · `src/data/blogPosts.ts:754`
  - Wording: "From Chennai International Airport (MAA) it is 65 km, ~1 hour 30 minutes.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0346** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:18`
  - Wording: "Chennai Airport (MAA) to Sri City is 95 km / 2 hr 15 min via ORR + NH-16."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0351** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:51`
  - Wording: "q: "What is the Sri City to Chennai Airport (MAA) distance?", a: "Sri City to Chennai Airport (MAA) is 95 km via NH-16 and Outer Ring Road — 2 hr to 2 hr 15 min."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0352** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:52`
  - Wording: "q: "Which is the nearest airport to Sri City and Krea University?", a: "Chennai International Airport (MAA) is the primary nearest airport — 95 km / 2 hr 15 min via NH-16 with wide domestic and international connectivity."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0354** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:57`
  - Wording: "q: "What is the Gummidipoondi to Chennai Airport distance?", a: "Gummidipoondi to Chennai Airport (MAA) is 62 km / 1 hr 30 min via NH-16 and Outer Ring Road."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0358** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:75`
  - Wording: "q: "What is the Sullurupeta to Chennai Airport distance?", a: "Sullurupeta to Chennai Airport (MAA) is 85 km via NH-16 — 1 hr 45 min to 2 hr 15 min by cab depending on Tada toll and Redhills traffic."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0361** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:85`
  - Wording: "Chennai International Airport (MAA) sits in Meenambakkam, 21 km south-west of T.Nagar."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0373** · P2 · VERIFIED (HIGH) · type A · `src/data/clusterQueryIntent.ts:99`
  - Wording: "q: "What is the Velachery to Chennai Airport distance?", a: "Velachery to Chennai Airport (MAA) is 14 km via 100ft Road and GST Road — 25–35 minutes by cab."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0381** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:102`
  - Wording: "nearestAirport: "Chennai International (MAA) is the practical airport (165 km, 3.5 hrs by cab)."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0384** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:126`
  - Wording: "Allow 4 hours minimum to MAA airport including check-in buffer." },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0393** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:257`
  - Wording: "drivingTime: "1 hr 15 min off-peak; 1 hr 45 min during MAA airport rush","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0396** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:278`
  - Wording: "nearestAirport: "Chennai International (MAA) — 55 km, 1 hr 15 min."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0398** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:298`
  - Wording: "question: "What is the best route from Chennai Airport (MAA) to Sri City?", answer: "MAA → Outer Ring Road → NH16 (Chennai-Kolkata) → Tada exit → Sri City."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0400** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:334`
  - Wording: "nearestAirport: "Chennai International (MAA) — 140 km, 2.5 hrs."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0401** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:399`
  - Wording: "nearestAirport: "Chennai International (MAA) — 72 km, 1.5 hrs.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0402** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:457`
  - Wording: "nearestAirport: "Chennai International (MAA) — 65 km via ECR + Outer Ring Road.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0412** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:754`
  - Wording: "nearestAirport: "Chennai International (MAA) — 240 km, 4.5 hrs.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0416** · P2 · VERIFIED (HIGH) · type A · `src/data/destinationKnowledge.ts:990`
  - Wording: "nearestAirport: "Chennai International (MAA) — 45 km, 1 hr.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0421** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:117`
  - Wording: "airports: ["Chennai International Airport (MAA) — 65 km via GST Road"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0425** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:233`
  - Wording: "airports: ["Chennai International Airport (MAA) — 140 km via NH48 is the primary gateway", "Bengaluru Kempegowda (BLR) — 220 km is the western alternative"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0437** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:529`
  - Wording: "airports: ["Chennai International Airport (MAA) — 40-55 km depending on town, accessed via Outer Ring Road and NH16"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0439** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:573`
  - Wording: "airports: ["Kempegowda International Airport, Bengaluru (BLR) — 85 km from Hosur, primary air gateway", "Chennai International Airport (MAA) — 265 km for eastern district"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0440** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:616`
  - Wording: "airports: ["Puducherry Airport (PNY) — 40 km, limited flights", "Chennai International Airport (MAA) — 145 km, primary gateway"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0441** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:659`
  - Wording: "airports: ["Puducherry Airport (PNY) — 25 km from Cuddalore town, limited flights", "Chennai International Airport (MAA) — 195 km, primary gateway"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0442** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:702`
  - Wording: "airports: ["Tiruchirappalli International Airport (TRZ) — 165 km, primary air gateway", "Chennai International Airport (MAA) — 325 km, alternate"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0450** · P2 · VERIFIED (HIGH) · type A · `src/data/districtKnowledge.ts:960`
  - Wording: "airports: ["Kempegowda International Airport, Bengaluru (BLR) — 165 km, alternate", "Chennai International Airport (MAA) — 245 km, primary gateway"],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0461** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:86`
  - Wording: "Chennai International Airport (MAA) is the arrival point for almost all inbound industrial visitors."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0463** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:145`
  - Wording: "Overnight stays are requested mainly when a visit runs across two working days or when an early departure from MAA follows the visit.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0464** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:179`
  - Wording: "Vendor and audit teams, plant-inspection engineers, corporate visitors arriving at MAA, contractors and supplier delegations","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0465** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:186`
  - Wording: "route: "Chennai / MAA → Outer Ring Road → NH-16 → Redhills → Ponneri bypass → Elavur → Gummidipoondi","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0467** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:210`
  - Wording: "Reached on the same inbound corridor run from Chennai or MAA; the return leg to the airport uses NH-16 south and the Outer Ring Road.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0468** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:218`
  - Wording: "stage: "MAA arrival → hotel", note: "Inbound transfer timed to the flight; visitors landing late take the hotel first and hold the factory visit for the next morning." },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0469** · P2 · VERIFIED (HIGH) · type A · `src/data/forwardRouteKnowledge.ts:222`
  - Wording: "stage: "Hotel → MAA departure", note: "Departure leg planned with a buffer for the Redhills–Madhavaram approach; pre-booked the previous day rather than hailed on the morning." },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0473** · P2 · VERIFIED (HIGH) · type A · `src/data/intentMap.ts:44`
  - Wording: "h1Hint: "Chennai Airport Taxi — MAA Pickup & Drop","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0486** · P2 · VERIFIED (HIGH) · type A · `src/data/knowledgeEvidence.ts:86`
  - Wording: "fact: 'Chennai International Airport carries the IATA code MAA and is operated by the Airports Authority of India.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0491** · P2 · VERIFIED (HIGH) · type A · `src/data/knowledgeEvidence.ts:243`
  - Wording: "fact: 'Tirupati (Renigunta) International Airport is the alternate air gateway for the Sri City corridor, about 120 km north-west, though most long-haul traffic uses Chennai MAA.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0496** · P2 · VERIFIED (HIGH) · type A · `src/data/knowledgeEvidence.ts:506`
  - Wording: "fact: 'Gummidipoondi to MAA takes 75–90 minutes off-peak via NH-16 and the Outer Ring Road, and up to 2 hours during the 08:00–10:00 Redhills–Madhavaram peak.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0502** · P2 · VERIFIED (HIGH) · type A · `src/data/knowledgeEvidence.ts:602`
  - Wording: "fact: 'Pre-dawn departures between 04:00 and 06:00 reach MAA from Sullurupeta in about 100 minutes; the same trip after 08:30 routinely exceeds 2 hr 15 min.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0508** · P2 · VERIFIED (HIGH) · type A · `src/data/localityKnowledge.ts:67` +22
  - Wording: "to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0536** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:26`
  - Wording: "label: "Airport pickup", value: "MAA, no surcharge" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0537** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:33`
  - Wording: "Door-to-door pickup covers all Chennai zones including MAA airport at no extra cost.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0538** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:37`
  - Wording: "The 150 km ECR drive takes 3 to 3.5 hours with door-to-door pickup anywhere in Chennai, including Chennai International Airport."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0539** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:41`
  - Wording: "Add your flight number if the pickup is from MAA airport.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0541** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:111`
  - Wording: "label: "From", value: "Chennai Airport (MAA)" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0550** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:145`
  - Wording: "label: "MAA airport drop", value: "Included, no surcharge" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0551** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:152`
  - Wording: "Chennai International Airport drop is included at no extra charge.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0552** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:158`
  - Wording: "Chennai International Airport drop is included, making it a common choice for early-morning international departures.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0555** · P2 · VERIFIED (HIGH) · type A · `src/data/pondyAiStacks.ts:163`
  - Wording: "Allow 3 hours before international departures from MAA.","
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0562** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:75`
  - Wording: "/** Optional: dedicated MAA airport-transfer section — additive, anchored (#airport-transfer). */"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0566** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:233`
  - Wording: "Pre-dawn (04:00–06:00) departures for early morning flights from MAA — 90-minute clear runs',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0567** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:236`
  - Wording: "Booking a Sri City to Chennai taxi is the most convenient way to travel between the Sri City SEZ (Tirupati district, Andhra Pradesh) and Chennai city or Chennai International Airport (MAA)."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0569** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:238`
  - Wording: "For MAA airport flights, leave Sri City 4 hours before international departures and 3 hours before domestic — pre-dawn (04:00–06:00) drives are the fastest, often clearing Sri City to MAA in under 90 minutes.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0570** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:256`
  - Wording: "Popular for end-of-semester airport drops to MAA.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0571** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:259` +3
  - Wording: "question: 'Do you drop at Chennai International Airport (MAA)?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0577** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:305`
  - Wording: "MAA airport drop takes 2 hr – 2 hr 15 min via NH-16 and the Chennai Outer Ring Road (ORR); leave Sri City 4 hours before international, 3 hours before domestic departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0578** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:311`
  - Wording: "The 100 km corridor connects the Sri City Special Economic Zone — home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax — and Krea University to Chennai International Airport (MAA), OMR, T-Nagar and Central/"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0579** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:314` +3
  - Wording: "Share your flight number so the driver tracks MAA arrivals in real time.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0580** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:316`
  - Wording: "Leave 4 hours before international and 3 hours before domestic MAA departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0581** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:327`
  - Wording: "Sri City to Chennai International Airport (MAA) is 110 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0589** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:346`
  - Wording: "question: 'How long does the Sri City to MAA drive take?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0599** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:399`
  - Wording: "Its daily Chennai traffic is SEZ employees, vendor and audit visitors, executives flying from MAA, and Krea, IIIT and IFMR students and faculty.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0600** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:403`
  - Wording: "label: 'Distance to MAA', value: '110 km via NH-16 + ORR' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0601** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:428`
  - Wording: "Pre-dawn runs between 04:00 and 06:00 reach MAA in about 1 hr 50 min; the same trip after 08:30 routinely exceeds 2 hr 45 min at the Madhavaram entry.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0604** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:452`
  - Wording: "Krea University, IFMR and IIIT Sri City generate semester-start, convocation and internship travel to MAA, Chennai Central and Egmore."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0605** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:473`
  - Wording: "heading: 'Should you use Chennai MAA or Tirupati (Renigunta) airport?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0606** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:475`
  - Wording: "MAA is the default: it is 110 km away with full international connectivity."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0609** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:506`
  - Wording: "heading: 'MAA vs Tirupati (Renigunta) from Sri City',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0611** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:509`
  - Wording: "Chennai MAA', '110 km', '2 hr – 2 hr 15 min', 'Full domestic + international', 'Default for all long-haul travel'],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0612** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:513`
  - Wording: "Choose MAA unless a domestic Renigunta flight saves more than an hour end-to-end.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0621** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:553`
  - Wording: "travelReason: 'MAA airport drops, Chennai Central rail transfers and Alwarpet head-office travel',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0622** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:580`
  - Wording: "whyPeopleTravel: 'Daily employee, vendor, auditor and executive movement between the SEZ and Chennai city or MAA airport.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0623** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:595`
  - Wording: "whyPeopleTravel: 'Placement season, internships, conferences and parent visits routed through MAA and Chennai Central.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0624** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:616`
  - Wording: "topic: 'Pre-dawn advantage', observation: 'Departures between 04:00 and 06:00 reach MAA in about 1 hr 50 min; the same run after 08:30 routinely exceeds 2 hr 45 min.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0625** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:623`
  - Wording: "metric: 'Median Sri City → MAA drive time (off-peak)', value: '2 hr 05 min', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0626** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:624`
  - Wording: "metric: 'Median Sri City → MAA drive time (pre-dawn)', value: '1 hr 50 min', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0631** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:674`
  - Wording: "entity: 'Chennai International Airport (MAA)', relation: 'the corridor’s primary air gateway', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0632** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:680` +2
  - Wording: "name: 'Chennai International Airport', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0634** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:727` +4
  - Wording: "alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0641** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:754` +4
  - Wording: "persona: 'Catching a flight at MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0645** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:759`
  - Wording: "condition: 'your flight is a domestic metro hop', recommendation: 'compare Tirupati (Renigunta) before defaulting to MAA.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0648** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:843`
  - Wording: "MAA at 110 km is nearer than Renigunta at about 120 km, and carries the full international network."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0651** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:849`
  - Wording: "period: '04:00–06:00', scale: 'hour', pattern: 'Clear NH-16 run reaching MAA in about 1 hr 50 min.', advice: 'Best window for early morning flights.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0655** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:865`
  - Wording: "purpose: 'Education travel', who: 'Krea, IFMR, IIIT Sri City, Chinmaya Vidyalaya and Accord School communities', typicalTrip: 'Campus → MAA or Chennai Central; Krea campus → Alwarpet head office' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0658** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:879`
  - Wording: "intent: 'Alternate airport', sampleQuery: 'Sri City to Tirupati Renigunta airport taxi', coveredBy: 'MAA vs Renigunta comparison', covered: true },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0660** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:889`
  - Wording: "destination: 'Chennai city, MAA airport terminals, OMR IT corridor, Central and Egmore stations, Alwarpet (Krea head office), Kattupalli and Krishnapatnam ports',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0661** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:892`
  - Wording: "route: 'Sri City → Tada (AP-TN border) → Sullurupeta bypass → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0665** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:981`
  - Wording: "Booking a Gummidipoondi to Chennai taxi is the fastest way to travel between the Gummidipoondi SIPCOT industrial belt (Tiruvallur district, Tamil Nadu) and Chennai city or Chennai International Airport (MAA)."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0667** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:983`
  - Wording: "For MAA airport flights leave Gummidipoondi 3 hours before international and 2.5 hours before domestic departures; pre-dawn (04:00–06:00) drives often reach MAA in 75 minutes flat.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0670** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1016`
  - Wording: "Pre-book 4 hours ahead for guaranteed driver allocation on late-night MAA departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0673** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1045`
  - Wording: "MAA airport drop takes 1 hr 30 min – 1 hr 45 min via NH-16 south and the Chennai Outer Ring Road (ORR); leave Gummidipoondi 3 hours before international and 2.5 hours before domestic departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0674** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1053`
  - Wording: "The 60 km corridor connects the Gummidipoondi SIPCOT industrial estate — home to Britannia, Saint-Gobain, Yamaha and Ashok Leyland vendor units — along with Kavaraipettai, Elavur and Ponneri to Chennai International Airport (MAA), the OMR IT corridor, T-Nagar "
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0675** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1058`
  - Wording: "Leave 3 hours before international and 2.5 hours before domestic MAA departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0676** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1070`
  - Wording: "Gummidipoondi to Chennai International Airport (MAA) is 62 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport approach."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0685** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1089`
  - Wording: "question: 'How long does the Gummidipoondi to MAA drive take?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0695** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1126`
  - Wording: "Drive to MAA takes 1 hr 20 min via NH-16 south and the Chennai Outer Ring Road (ORR).',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0697** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1137`
  - Wording: "Drive to MAA takes 1 hr 15 min via NH-16 south and the Chennai Outer Ring Road (ORR).',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0700** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1157`
  - Wording: "Four groups dominate this corridor: SIPCOT shift staff and plant engineers heading to Chennai city, corporate visitors flying out of MAA, families travelling for hospital appointments in Chennai, and students commuting to colleges along GNT Road and the OMR be"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0702** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1160`
  - Wording: "label: 'Most requested drop', value: 'MAA airport, followed by OMR / Sholinganallur' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0703** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1165`
  - Wording: "Airport bookings skew heavily pre-dawn because international departures from MAA cluster between 01:00 and 05:00.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0704** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1173`
  - Wording: "Leave 3 hours before an international MAA departure and 2 hr 30 min before a domestic one."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0705** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1175`
  - Wording: "label: 'Fastest observed window', value: '04:00–06:00 · 75 minutes to MAA' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0706** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1176`
  - Wording: "label: 'Slowest window', value: '08:30–10:30 · up to 2 hr 15 min to MAA' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0710** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1197`
  - Wording: "Choose an SUV above three passengers, above two large suitcases, or for any MAA international departure with checked baggage."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0713** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1225`
  - Wording: "Self-drive / own car', '1 hr 15 min + parking', 'Fuel + ₹80–120 toll + MAA parking', 'Full boot', 'Short city trips, not airport departures'],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0715** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1233`
  - Wording: "columns: ['Vehicle', 'Passengers', 'Luggage', 'To Chennai', 'To MAA airport'],"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0725** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1294`
  - Wording: "whyPeopleTravel: 'Rail-to-road handoffs: passengers arriving by suburban train book a taxi onward to MAA or the OMR corridor.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0728** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1318`
  - Wording: "whyPeopleTravel: 'Shipping-line staff, customs agents and marine crew transfers between the port and MAA airport.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0730** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1333`
  - Wording: "Departures between 04:00 and 06:00 consistently reach MAA in about 75 minutes because the Madhavaram and Manali junctions are clear; the same trip after 08:30 routinely takes over two hours.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0733** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1363`
  - Wording: "metric: 'Typical door-to-door time, Gummidipoondi → MAA airport', value: '1 hr 30 min – 1 hr 45 min', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0734** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1364`
  - Wording: "metric: 'Fastest pre-dawn MAA run', value: '75 minutes', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0736** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1413`
  - Wording: "entity: 'Chennai International Airport (MAA)', relation: 'is the airport served by this corridor', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0745** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1596`
  - Wording: "purpose: 'Education travel', who: 'Kavaraipettai engineering-college students, parents and faculty', typicalTrip: 'Campus → Chennai Central or MAA, semester peaks' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0748** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1615`
  - Wording: "destination: 'Chennai city, MAA airport terminals, Central and Egmore stations, OMR IT corridor, Kattupalli and Ennore ports',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0749** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1618`
  - Wording: "route: 'Gummidipoondi → Elavur → Kavaraipettai → Ponneri bypass → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0753** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1681`
  - Wording: "stage: 'Hotel → MAA airport', note: 'Leave 4 hours before an international departure and 3 hours before a domestic one; 75–90 minutes running time off-peak, up to 2 hours in the 08:00–10:00 Redhills–Madhavaram peak.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0757** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1761`
  - Wording: "Chennai airport (MAA) drop in 90–110 minutes',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0758** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1768`
  - Wording: "Most travelers head to Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, or the Central and Egmore railway stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0762** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1820`
  - Wording: "label: 'MAA airport', value: '85 km · Terminals 1 / 2 / 4' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0763** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1827`
  - Wording: "MAA airport drop takes 1 hr 45 min – 2 hr 15 min; leave 3 hours before international and 2.5 hours before domestic departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0764** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1833`
  - Wording: "The 80 km corridor connects Sullurupeta town, ISRO SDSC SHAR gateway and Pulicat Lake to Chennai International Airport (MAA), OMR IT corridor and the Central/Egmore railway stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0765** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1849`
  - Wording: "Sullurupeta to Chennai International Airport (MAA) is 85 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0770** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1868`
  - Wording: "question: 'How long does the Sullurupeta to MAA drive take?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0773** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1883`
  - Wording: "question: 'Can I pick up ISRO SHAR visitors and drop at MAA?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0777** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1951`
  - Wording: "Leave between 04:00 and 06:00 for the fastest run — Sullurupeta to MAA takes about 100 minutes in that window."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0778** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:1953`
  - Wording: "label: 'Fastest window', value: '04:00–06:00 · ~1 hr 40 min to MAA' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0792** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2039`
  - Wording: "travelReason: 'Plant management and vendor visits to Chennai head offices and MAA airport',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0795** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2102`
  - Wording: "topic: 'Pre-dawn advantage', observation: 'Departures between 04:00 and 06:00 reach MAA in about 100 minutes; after 08:30 the same run routinely exceeds 2 hr 15 min.' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0796** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2109`
  - Wording: "metric: 'Median Sullurupeta → MAA drive time (04:00–06:00)', value: '1 hr 40 min', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0797** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2110`
  - Wording: "metric: 'Median Sullurupeta → MAA drive time (08:30–10:00)', value: '2 hr 20 min', basis: 'observed' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0801** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2167`
  - Wording: "name: 'Chennai International Airport terminals', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0805** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2310`
  - Wording: "purpose: 'Education travel', who: 'Krea University and IFMR students, parents and faculty', typicalTrip: 'Krea campus → MAA or Chennai Central, semester and convocation peaks' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0808** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2330`
  - Wording: "destination: 'Chennai city, MAA airport terminals, Central and Egmore stations, OMR IT corridor',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0809** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2333`
  - Wording: "route: 'Sullurupeta → Tada (AP-TN border) → Sri City bypass → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0811** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2410`
  - Wording: "Chennai airport (MAA) drop in 3.5 hours',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0812** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2417`
  - Wording: "Drop destinations include Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, Central and Egmore stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0817** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2469`
  - Wording: "label: 'MAA airport', value: '190 km · Terminals 1 / 2 / 4' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0818** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2476`
  - Wording: "MAA airport drop is 190 km / 3 hr 30 min – 4 hr; leave Nellore 5 hours before international and 4.5 hours before domestic departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0819** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2482`
  - Wording: "The 180 km corridor connects Nellore city, Vedayapalem, Magunta Layout, Nellore Medical College, Sri Venkateswara University and Krishnapatnam Port to Chennai International Airport (MAA), OMR IT corridor and Central/Egmore stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0820** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2485`
  - Wording: "Share flight number so the driver tracks MAA arrivals in real time.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0821** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2486`
  - Wording: "Leave 5 hours before international and 4.5 hours before domestic MAA departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0822** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2498`
  - Wording: "Nellore to Chennai International Airport (MAA) is 190 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0827** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2517`
  - Wording: "question: 'How long does the Nellore to MAA drive take?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0829** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2532`
  - Wording: "question: 'Can I book Krishnapatnam Port to MAA airport?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0830** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2534`
  - Wording: "Krishnapatnam Port (40 km east of Nellore city) to MAA airport is 220 km."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0833** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2549`
  - Wording: "Drive to MAA takes 3 hr via NH-16 south and the Outer Ring Road.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0835** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2572`
  - Wording: "label: 'Distance', value: '180 km (190 km to MAA)' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0839** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2595`
  - Wording: "heading: 'Should a Nellore traveller use Chennai (MAA) or Tirupati (Renigunta)?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0841** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2597`
  - Wording: "Tirupati (Renigunta) is closer for some Nellore addresses but is primarily a domestic airport, so long-haul itineraries and most connecting flights still route through MAA.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0842** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2599`
  - Wording: "label: 'MAA from Nellore', value: '190 km · 3 hr 30 min – 4 hr' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0846** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2651`
  - Wording: "travelReason: 'Business travel to Chennai and MAA departures',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0847** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2672`
  - Wording: "whyPeopleTravel: 'Shipping, logistics and inspection staff connecting to Chennai and MAA.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0859** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2874`
  - Wording: "purpose: 'Port and logistics travel', who: 'Krishnapatnam shipping-line, agency and survey staff', typicalTrip: 'Port gate → Chennai city or MAA, GST-invoiced' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0860** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2876`
  - Wording: "purpose: 'Education travel', who: 'Students and faculty of Nellore medical and university campuses', typicalTrip: 'Campus → Chennai Central or MAA at semester peaks' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0865** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2896`
  - Wording: "destination: 'Chennai city, MAA terminals, Central and Egmore stations, OMR IT corridor, Chennai hospitals',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0866** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2899`
  - Wording: "route: 'Nellore → Naidupeta → Sullurupeta → Tada border → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0869** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2975`
  - Wording: "Chennai airport (MAA) drop in under 2 hours',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0870** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:2982`
  - Wording: "Most travelers head to Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, or the railway stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0873** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3042`
  - Wording: "MAA airport drop is 95 km / 2 hr via NH-16 and the Chennai Outer Ring Road (ORR); leave Tada 3.5 hours before international, 2.5 hours before domestic departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0874** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3046`
  - Wording: "The 85 km southbound corridor spans the AP-TN border, connects the Tada Falls trekking base and the adjoining Sri City Special Economic Zone to Chennai International Airport (MAA), OMR and Central/Egmore stations."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0875** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3051`
  - Wording: "Leave 3 hr 30 min before international and 2 hr 30 min before domestic MAA departures.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0876** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3062`
  - Wording: "Tada to Chennai International Airport (MAA) is 95 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0881** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3081`
  - Wording: "question: 'How long does the Tada to MAA drive take?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0891** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3136`
  - Wording: "label: 'Distance', value: '85 km (95 km to MAA)' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0894** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3181`
  - Wording: "heading: 'Should a Tada traveller fly from Chennai (MAA) or Tirupati (Renigunta)?',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0895** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3183`
  - Wording: "Chennai International Airport is 95 km and about two hours from Tada with full international network coverage."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0896** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3183`
  - Wording: "Tirupati (Renigunta) is a comparable road distance but a mostly domestic airport, so international itineraries almost always route through MAA while short domestic hops may favour Renigunta.',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0897** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3185`
  - Wording: "label: 'MAA from Tada', value: '95 km · 1 hr 55 min – 2 hr 10 min' },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0913** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3477`
  - Wording: "destination: 'Chennai city, MAA terminals, Central and Egmore stations, OMR IT corridor',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0914** · P2 · VERIFIED (HIGH) · type A · `src/data/reverseRouteContent.ts:3480`
  - Wording: "route: 'Tada → AP-TN checkpost → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0936** · P2 · VERIFIED (HIGH) · type A · `src/data/routeContent.ts:513`
  - Wording: "Direct Chennai Airport (MAA) to Sri City corporate transfers with flight-tracking, Innova Crysta and English-speaking drivers."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0942** · P2 · VERIFIED (HIGH) · type A · `src/data/serviceNetworkContent.ts:36`
  - Wording: "label: "Airports Covered", value: "MAA · TRZ · IXM · CJB · TCR · PNY" },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0949** · P2 · VERIFIED (HIGH) · type A · `src/data/serviceNetworkContent.ts:75`
  - Wording: "key: "airport-corridor", label: "Airport Corridor", note: "Chromepet, Pallavaram, Meenambakkam, Tambaram, Guindy." },"
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0965** · P2 · VERIFIED (HIGH) · type A · `src/data/serviceNetworkContent.ts:253`
  - Wording: "The network covers Chennai city, 30+ Chennai localities, 23 Tamil Nadu district hubs, six regional airports (MAA, TRZ, IXM, CJB, TCR, PNY), the major railway junctions of South India, plus industrial, pilgrimage, medical and tourism corridors originating from "
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).

- **MAA-0967** · P2 · VERIFIED (HIGH) · type A · `src/data/serviceNetworkContent.ts:263`
  - Wording: "Chennai (MAA) is the primary hub."
  - Action: **KEEP** — Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).