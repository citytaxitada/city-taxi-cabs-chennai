// Reverse-direction route content (origin → Chennai).
// Mirrors routeContent.ts but for inbound trips from satellite cities INTO Chennai.
// Each entry produces a /{origin}-to-chennai-taxi page with unique 700+ word content,
// reciprocally cross-linked with the forward /chennai-to-{origin}-taxi page.

import type {
  KnowledgeDecisionTree,
  KnowledgeEntityDefinition,
  KnowledgeGap,
  KnowledgeIntentRow,
  KnowledgeMisconception,
  KnowledgeTimelineEntry,
  KnowledgeTravelPurpose,
  KnowledgeTravellerChain,
} from './knowledgeModules';
import type { KnowledgePacks } from './knowledgePacks';

export interface ReverseRouteFaq { question: string; answer: string }

export interface ReverseRouteAiStack {
  quickFacts: Array<{ label: string; value: string }>;
  keyTakeaways: string[];
  summary: string;
  checklist: string[];
}

export interface ReverseRouteAirportSection {
  distance: string;
  duration: string;
  sedanFare: string;
  suvFare: string;
  passage: string;
  terminals: Array<{ terminal: string; use: string }>;
  buffers: { international: string; domestic: string };
  approachRoute: string;
  faqs: ReverseRouteFaq[];
}

export interface ReverseRouteNearbyTown {
  name: string;
  wikipedia?: string;
  wikidata?: string;
  distanceToChennai: string;
  distanceToMAA: string;
  driveToMAA: string;
  sedanFareToChennai: string;
  sedanFareToMAA: string;
  passage: string;
}

export interface ReverseRouteContent {
  slug: string;             // URL path WITHOUT leading slash, e.g. "sricity-to-chennai-taxi"
  from: string;             // Origin city name (display)
  to: string;               // Always "Chennai"
  distance: string;
  duration: string;
  sedanFare: string;        // Comma-formatted number string for title/desc
  suvFare: string;
  maxiCabFare: string;
  tollCharges: string;
  forwardSlug: string;      // Sibling forward route for reciprocal linking
  pickupZones: string[];    // Origin-side pickup landmarks
  highlights: string[];
  routeDescription: string;
  bestTimeToTravel: string;
  popularStops: string[];
  faqs: ReverseRouteFaq[];
  /** Optional: 30–50 word direct answer rendered under H1 for AI Overviews. */
  tldr?: string;
  /** Optional: ISO date (YYYY-MM-DD) piped into WebPage.dateModified. Defaults to build date. */
  dateModified?: string;
  /** Optional: AI Citation Reference Stack payload. */
  aiStack?: ReverseRouteAiStack;
  /** Optional: dedicated MAA airport-transfer section — additive, anchored (#airport-transfer). */
  airportSection?: ReverseRouteAirportSection;
  /** Optional: nearby town coverage (kept as sections, no new URLs). */
  nearbyCoverage?: ReverseRouteNearbyTown[];

  // ---- Knowledge Asset Engineering v3.0 (all optional, additive) ----
  /** Answer-first knowledge sections; each `answer` is self-contained and quotable. */
  knowledgeSections?: KnowledgeSection[];
  /** Decision-support comparison tables ending in a verdict. */
  comparisons?: KnowledgeComparison[];
  /** Industrial ecosystem explanation (who travels and why). */
  industrialEcosystem?: KnowledgeEcosystemNode[];
  /** Landmarks explained, not listed. */
  landmarkIntel?: KnowledgeLandmark[];
  /** First-party operational observations. */
  operationalEvidence?: KnowledgeEvidence[];
  /** Structured operational metrics with an explicit basis marker. */
  operationalMetrics?: KnowledgeMetric[];
  /** Community knowledge layer (traveller / corporate / family tips…). */
  communityTips?: KnowledgeTipGroup[];
  /** Knowledge-graph relationship chain, rendered and mirrored in JSON-LD. */
  entityChain?: KnowledgeEntityChain;
  /** Optional advisory slots — render only when populated. */
  advisories?: KnowledgeAdvisory[];

  // ---- Knowledge Asset Engineering v3.1 (reusable framework modules) ----
  // Every field below is consumed by a generic module in
  // src/components/knowledge/KnowledgeModules.tsx — no route-specific JSX.
  /** Canonical definitions of the entities this page talks about. */
  entityDefinitions?: KnowledgeEntityDefinition[];
  /** If/then decision support per traveller persona. */
  decisionTrees?: KnowledgeDecisionTree[];
  /** Wrong beliefs corrected explicitly. */
  misconceptions?: KnowledgeMisconception[];
  /** Hour-of-day and season-of-year travel patterns. */
  travelTimeline?: KnowledgeTimelineEntry[];
  /** Why people travel this corridor at all. */
  travelPurposes?: KnowledgeTravelPurpose[];
  /** Search-intent coverage checklist (uncovered rows are defects). */
  intentMatrix?: KnowledgeIntentRow[];
  /** Traveller-side relationship chain, complementary to entityChain. */
  travellerChain?: KnowledgeTravellerChain;
  /** IDs into the shared AI Citation Evidence Register. */
  evidenceRefs?: string[];
  /** Knowledge/pack versioning for this page. */
  knowledgeVersion?: KnowledgePacks;
  /** Retrieval test-set gaps tracked as defects (never rendered). */
  knowledgeGaps?: KnowledgeGap[];
}

export interface KnowledgeSection {
  id: string;
  heading: string;
  /** 25–60 word self-contained answer, safe to quote without surrounding context. */
  answer: string;
  /** Verifiable grounding anchors for this section. */
  facts?: Array<{ label: string; value: string }>;
  details?: string[];
}

export interface KnowledgeComparison {
  id: string;
  heading: string;
  columns: string[];
  rows: string[][];
  verdict: string;
}

export interface KnowledgeEcosystemNode {
  zone: string;
  occupants: string;
  travelReason: string;
  bestPickupPoint: string;
  congestion?: string;
}

export interface KnowledgeLandmark {
  name: string;
  wikipedia?: string;
  whatItIs: string;
  whyPeopleTravel: string;
  bestPickupPoint: string;
  nearby?: string;
  facts?: Array<{ label: string; value: string }>;
}

export interface KnowledgeEvidence {
  topic: string;
  observation: string;
}

export interface KnowledgeMetric {
  metric: string;
  value: string;
  /** 'observed' = from dispatch records; 'approximate' = operator estimate. */
  basis: 'observed' | 'approximate';
}

export interface KnowledgeTipGroup {
  audience: string;
  tips: string[];
}

export interface KnowledgeEntityChain {
  /** Ordered relationship chain: Place → Taluk → District → State → Highway → City → Airport → … */
  chain: Array<{ entity: string; relation: string; sameAs?: string }>;
  /** Topics the service demonstrably knows about (mirrored into schema `knowsAbout`). */
  knowsAbout: Array<{ name: string; sameAs?: string }>;
  place: {
    name: string;
    latitude: number;
    longitude: number;
    taluk: string;
    district: string;
    state: string;
    wikipedia?: string;
    wikidata?: string;
  };
}

export interface KnowledgeAdvisory {
  kind: string;
  status: string;
  note: string;
}


export const reverseRouteMap: Record<string, ReverseRouteContent> = {
  'sricity-to-chennai-taxi': {
    slug: 'sricity-to-chennai-taxi',
    from: 'Sri City',
    to: 'Chennai',
    distance: '100 km',
    duration: '2 hours',
    sedanFare: '3,000',
    suvFare: '5,500',
    maxiCabFare: '11,500',
    tollCharges: '₹140-180',
    forwardSlug: 'chennai-to-sricity-taxi',
    pickupZones: [
      'Sri City SEZ Gate-1 (Kimberly-Clark, Daikin, Kobelco, Cadbury, Mondelez)',
      'Sri City Gate-2 (Krea University, Isuzu, PepsiCo, Kellogg’s)',
      'Sri City SEZ Gate-3 (LG Electronics, Panasonic, Havells, Blue Star, Thermax)',
      'Krea University academic and residential blocks',
      'IIIT Sri City Chittoor, IFMR, Chinmaya Vidyalaya, Accord School',
      'Tada township and Tada toll plaza',
      'Sullurupeta railway station and bus stand',
      'Naidupeta industrial zone (15 km north)',
    ],
    highlights: [
      'Door-to-door Sri City SEZ pickup at any factory gate — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax',
      'Krea University Sri City → Krea Chennai HO (Alwarpet) same flat-fare drop with luggage handling',
      'Chennai International Airport (MAA) T1 / T2 / T4 terminal drop available 24×7 via NH-16 + ORR',
      'Corporate billing with GST invoice for Kimberly-Clark, PepsiCo, LG, Daikin, Kellogg’s and other Sri City SEZ tenants',
      'Flat all-inclusive fare — NH-16 toll, AP-TN inter-state permit, GST and driver bata included; no surge',
      'Pre-dawn (04:00–06:00) departures for early morning flights from MAA — 90-minute clear runs',
    ],
    routeDescription:
      'Booking a Sri City to Chennai taxi is the most convenient way to travel between the Sri City SEZ (Tirupati district, Andhra Pradesh) and Chennai city or Chennai International Airport (MAA). The 100 km drive via NH-16 (the Chennai-Kolkata Highway) takes about 2 hours outside rush hour and 2.5 hours during peak traffic. Our drivers know every gate of the Sri City Special Economic Zone — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax, Kobelco, Cadbury, Mondelez, Isuzu — and the Krea University, IIIT Sri City, IFMR, Chinmaya Vidyalaya and Accord School campuses, and offer door-to-door pickup from your factory, hostel, guest house or campus block. Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), T-Nagar, OMR / Sholinganallur IT corridor, Anna Nagar, Egmore and Central railway stations, Kilambakkam bus terminal and the Krea admin office at Alwarpet. The fare is fully transparent: ₹3,000 for a sedan (Swift Dzire, Etios, Ciaz), ₹5,500 for an SUV (Innova Crysta, Ertiga) and ₹11,500 for a Tempo Traveller — all inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Cash, UPI, credit card and corporate invoicing accepted. Same all-inclusive flat rate applies regardless of pickup gate within the Sri City SEZ.',
    bestTimeToTravel:
      'Avoid peak traffic windows of 08:00–10:30 and 17:00–20:00 around Chennai entry points (Madhavaram, Tondiarpet, Manali). For MAA airport flights, leave Sri City 4 hours before international departures and 3 hours before domestic — pre-dawn (04:00–06:00) drives are the fastest, often clearing Sri City to MAA in under 90 minutes.',
    popularStops: [
      'Tada toll plaza',
      'Sullurupeta (Pulicat Lake viewpoint)',
      'Gummidipoondi industrial area',
      'Pulicat Lake bird sanctuary',
      'Ponneri checkpost',
      'Madhavaram Chennai entry',
    ],
    faqs: [
      {
        question: 'What is the taxi fare from Sri City to Chennai?',
        answer:
          'Sri City to Chennai sedan (Swift Dzire, Etios) is ₹3,000 and SUV (Innova Crysta, Ertiga) is ₹5,500 — both fully inclusive of toll, GST and driver bata. Tempo Traveller for groups is ₹11,500. Same flat fare from any Sri City SEZ gate or Krea University.',
      },
      {
        question: 'Can I get pickup from Krea University?',
        answer:
          'Yes. Door-to-door pickup from Krea University academic blocks, hostels and faculty quarters is included in the fare. Drivers know the campus layout and will pick up at the exact block you specify. Popular for end-of-semester airport drops to MAA.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Sri City to MAA terminal drop is included in the ₹3,000 sedan / ₹5,500 SUV fare. Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International). For international departures we recommend leaving Sri City at least 4 hours before flight time.',
      },
      {
        question: 'Is the same flat fare available from all Sri City SEZ factory gates?',
        answer:
          'Yes. The ₹3,000 sedan / ₹5,500 SUV flat fare applies whether pickup is from Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax, Kobelco, Mondelez, Isuzu, Krea University, IIIT Sri City, IFMR or any other Sri City SEZ address — no per-gate surcharge.',
      },
      {
        question: 'Do you offer GST invoice for corporate booking?',
        answer:
          'Yes. We issue a fully GST-compliant tax invoice in your company name (Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Krea University, etc.) usable for travel reimbursement. Corporate accounts also get monthly consolidated billing and a dedicated account manager.',
      },
      {
        question: 'How long does Sri City to Chennai drive take?',
        answer:
          '2 hours on NH-16 outside rush hour. Add 30–60 minutes during 08:00–10:30 morning peak and 17:00–20:00 evening peak around Chennai entry (Madhavaram, Manali). Pre-dawn departures (04:00–06:00) often complete the drive in 90 minutes.',
      },
      {
        question: 'Is there a night surcharge for late-night Sri City pickups?',
        answer:
          'A flat ₹250 night surcharge applies between 22:00 and 06:00 — disclosed upfront at booking and inclusive of any other charges. The base sedan ₹3,000 / SUV ₹5,500 fare is unchanged; pre-book 4 hours ahead for guaranteed driver allocation on red-eye MAA departures.',
      },
      {
        question: 'Can I pay in cash to the driver?',
        answer:
          'Yes. Cash, UPI (PhonePe, Google Pay, Paytm), Visa/Mastercard and corporate invoicing are all accepted. International cards have a transparent 4% gateway fee; UPI and cash are zero-surcharge.',
      },
    ],
    tldr:
      'Sri City to Chennai taxi is a 100 km, 2-hour flat-fare drop via NH-16. Sedan ₹3,000, SUV ₹5,500, Tempo Traveller ₹11,500 — inclusive of toll, GST and driver bata. Door-to-door from any Sri City SEZ gate (Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg’s, Panasonic, Havells) and Krea University; MAA airport terminal drop included 24×7.',
    dateModified: '2026-07-22',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '100 km via NH-16' },
        { label: 'Drive time', value: '1 hr 55 min – 2 hr 15 min' },
        { label: 'Sedan (flat)', value: '₹3,000' },
        { label: 'SUV (flat)', value: '₹5,500' },
        { label: 'Tempo Traveller', value: '₹11,500' },
        { label: 'MAA airport', value: 'T1 / T2 / T4 all served' },
        { label: 'Toll (NH-16)', value: '₹140–180 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked · AP-TN permit included' },
      ],
      keyTakeaways: [
        'Flat ₹3,000 sedan / ₹5,500 SUV from any Sri City SEZ gate — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax — or Krea University to any Chennai drop point.',
        'MAA airport drop takes 2 hr – 2 hr 15 min via NH-16 and the Chennai Outer Ring Road (ORR); leave Sri City 4 hours before international, 3 hours before domestic departures.',
        'Krea University Sri City campus pickups connect directly with the Krea admin office at Alwarpet, Chennai — same flat fare, no per-address surcharge.',
        'IIIT Sri City, IFMR, Chinmaya Vidyalaya and Accord School are supported campus pickup zones at the standard flat corridor rate.',
        'GST-compliant tax invoices for corporate booking accepted by all major Sri City SEZ tenants and Krea University finance office.',
      ],
      summary:
        'City Cabs Chennai operates a 24×7 flat-fare drop taxi between Sri City (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 100 km corridor connects the Sri City Special Economic Zone — home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax — and Krea University to Chennai International Airport (MAA), OMR, T-Nagar and Central/Egmore stations. Sedan is ₹3,000, SUV ₹5,500 and Tempo Traveller ₹11,500, fully inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata.',
      checklist: [
        'Note SEZ gate number, company name and pickup landmark (or Krea block) before booking.',
        'Share your flight number so the driver tracks MAA arrivals in real time.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Leave 4 hours before international and 3 hours before domestic MAA departures.',
        'Request a GST invoice at booking time for corporate reimbursement.',
        'AP-TN inter-state e-permit is pre-arranged — no border delay.',
      ],
    },
    airportSection: {
      distance: '110 km',
      duration: '2 hr – 2 hr 15 min',
      sedanFare: '3,200',
      suvFare: '5,800',
      passage:
        'Sri City to Chennai International Airport (MAA) is 110 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport. Door-to-door drive time is 2 hr – 2 hr 15 min outside peak. City Cabs Chennai charges a flat ₹3,200 sedan and ₹5,800 SUV, inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Sri City 4 hours before international departure (2 hr 15 min drive + buffer + 1 hr check-in / immigration).',
        domestic: 'Leave Sri City 3 hours before domestic departure (2 hr drive + 60 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Tada → Sullurupeta → Gummidipoondi → Redhills → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. Fastest window is 22:00–07:00; bypasses inner Chennai entirely.',
      faqs: [
        {
          question: 'How much does a Sri City to Chennai Airport taxi cost?',
          answer:
            'Sri City to MAA airport is ₹3,200 for a sedan (Swift Dzire, Etios) and ₹5,800 for an SUV (Innova Crysta, Ertiga) — inclusive of NH-16 toll, AP-TN inter-state permit, GST, driver bata and terminal parking. No surge pricing; the fare is fixed at booking.',
        },
        {
          question: 'How long does the Sri City to MAA drive take?',
          answer:
            '2 hr – 2 hr 15 min outside rush hour via NH-16 and the Chennai Outer Ring Road (ORR). Pre-dawn (04:00–06:00) drives often finish in 1 hr 50 min. Add 30–60 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal does the driver drop at for international flights from Sri City?',
          answer:
            'Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines and most long-haul carriers. Share your PNR at booking and the driver drops directly at the T4 kerbside — no terminal-swap detour.',
        },
        {
          question: 'Is the airport fare the same from Krea University and every Sri City SEZ gate?',
          answer:
            'Yes. The ₹3,200 sedan / ₹5,800 SUV airport fare applies uniformly from Krea University, IIIT Sri City, IFMR, and any SEZ tenant address including Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star or Thermax — no per-gate surcharge.',
        },
        {
          question: 'Do you track my incoming flight for Sri City airport pickup?',
          answer:
            'Yes. Share your flight number at booking and the driver monitors live AAI status. Pickup time auto-adjusts for delays with no extra waiting charge. Meet-and-greet with name board is included at T2 arrivals kerb.',
        },
      ],
    },
    nearbyCoverage: [
      {
        name: 'Tada',
        wikipedia: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
        wikidata: 'https://www.wikidata.org/wiki/Q3982577',
        distanceToChennai: '85 km',
        distanceToMAA: '95 km',
        driveToMAA: '2 hr',
        sedanFareToChennai: '3,000',
        sedanFareToMAA: '3,200',
        passage:
          'Tada is a mandal headquarters in Tirupati district, Andhra Pradesh, adjoining Sri City on NH-16. City Cabs Chennai serves Tada as an anchored pickup zone at ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport, inclusive of toll, AP-TN permit and GST. The Tada Falls (Ubbalamadugu Falls) trekking base and Tada toll plaza are covered pickup zones.',
      },
      {
        name: 'Sullurupeta',
        wikipedia: 'https://en.wikipedia.org/wiki/Sullurpeta',
        wikidata: 'https://www.wikidata.org/wiki/Q3528006',
        distanceToChennai: '80 km',
        distanceToMAA: '90 km',
        driveToMAA: '1 hr 55 min',
        sedanFareToChennai: '2,600',
        sedanFareToMAA: '2,900',
        passage:
          'Sullurupeta is a Tirupati-district town on NH-16, 15 km south of Sri City and the nearest railway station for Sri City SEZ passengers. City Cabs Chennai serves Sullurupeta at ₹2,600 sedan to any Chennai drop and ₹2,900 sedan to MAA airport, inclusive of NH-16 toll, AP-TN permit and GST. Sullurupeta railway station, bus stand and the ISRO SHAR access road (Sriharikota) are covered pickup zones.',
      },
    ],
  },

  'gummidipoondi-to-chennai-taxi': {
    slug: 'gummidipoondi-to-chennai-taxi',
    from: 'Gummidipoondi',
    to: 'Chennai',
    distance: '60 km',
    duration: '1.5 hours',
    sedanFare: '1,800',
    suvFare: '2,800',
    maxiCabFare: '7,500',
    tollCharges: '₹80-120',
    forwardSlug: 'chennai-to-gummidipoondi-taxi',
    pickupZones: [
      'Gummidipoondi SIPCOT Phase-1 & Phase-2 (Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units)',
      'Gummidipoondi railway station (Chennai Suburban line)',
      'Gummidipoondi bus stand and town Panchayat area',
      'GNT Road / NH-16 service road hotels and lodges',
      'Kavaraipettai SIPCOT extension and BHEL vendor blocks',
      'Elavur industrial cluster and Ponneri bypass',
      'Nearby Hyundai supplier park (Sriperumbudur feeder route)',
    ],
    highlights: [
      'Door-to-door pickup from any Gummidipoondi SIPCOT factory gate — Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units',
      'Chennai International Airport (MAA) terminal drop in 75–90 minutes via NH-16 + Outer Ring Road (ORR)',
      'Flat all-inclusive fare — toll, GST and driver bata included; no surge',
      'GST corporate billing accepted by SIPCOT tenants and Hyundai vendor units',
      'Monthly commute contracts for daily SIPCOT–OMR / Sholinganallur travellers',
      'Tempo Traveller (12-seat) for factory shift-batch and vendor delegation transport',
      '24×7 dispatch for shift-change pickups and pre-dawn MAA departures',
    ],
    routeDescription:
      'Booking a Gummidipoondi to Chennai taxi is the fastest way to travel between the Gummidipoondi SIPCOT industrial belt (Tiruvallur district, Tamil Nadu) and Chennai city or Chennai International Airport (MAA). The 60 km drive via NH-16 (the Chennai-Kolkata Highway) takes about 1 hr 15 min – 1 hr 30 min outside rush hour and up to 2 hours during peak. Our drivers know every SIPCOT gate — Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units and the Hyundai supplier feeder — and offer door-to-door pickup from your factory, railway station, bus stand or residence. Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), the OMR / Sholinganallur IT corridor, T-Nagar, Anna Nagar, Central and Egmore railway stations, and the ORR IT parks at Ambattur and Perungalathur. The fare is transparent: ₹1,800 for a sedan (Swift Dzire, Etios, Ciaz), ₹2,800 for an SUV (Innova Crysta, Ertiga) and ₹7,500 for a Tempo Traveller — all inclusive of NH-16 toll, GST and driver bata. Cash, UPI, credit card and corporate invoicing all accepted. Same flat rate applies from Gummidipoondi, Kavaraipettai and Elavur pickup zones.',
    bestTimeToTravel:
      'Off-peak windows 06:30–07:30 and 14:00–16:00 are quickest — the Redhills / Madhavaram approach clears in 30 minutes. Avoid 08:30–10:30 and 17:30–20:00 when Chennai entry traffic at Madhavaram and Manali junction backs up 45–60 minutes. For MAA airport flights leave Gummidipoondi 3 hours before international and 2.5 hours before domestic departures; pre-dawn (04:00–06:00) drives often reach MAA in 75 minutes flat.',
    popularStops: [
      'Kavaraipettai SIPCOT gate',
      'Elavur industrial junction',
      'Ponneri bypass (GNT Road)',
      'Redhills lake viewpoint',
      'Madhavaram Chennai entry',
      'Manali junction (ORR feeder)',
    ],
    faqs: [
      {
        question: 'What is the cab fare from Gummidipoondi to Chennai?',
        answer:
          'Gummidipoondi to Chennai sedan (Swift Dzire, Etios, Ciaz) is ₹1,800 and SUV (Innova Crysta, Ertiga) is ₹2,800 — fully inclusive of NH-16 toll, GST and driver bata. Tempo Traveller for groups is ₹7,500. Same flat fare from any SIPCOT factory gate, Gummidipoondi railway station, Kavaraipettai or Elavur.',
      },
      {
        question: 'Can I get pickup from Gummidipoondi SIPCOT factories?',
        answer:
          'Yes. Door-to-door pickup from every SIPCOT Phase-1 and Phase-2 gate — Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units, Hyundai supplier feeder — is included in the fare. Drivers are briefed on the SIPCOT layout and can reach specific units for shift-end drops, executive transfers and vendor visits.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Gummidipoondi to MAA terminal drop is ₹2,100 sedan / ₹3,200 SUV, inclusive of NH-16 toll and Outer Ring Road (ORR) approach. Drive time is 1 hr 30 min – 1 hr 45 min. Drivers are familiar with Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures).',
      },
      {
        question: 'Is there a fixed monthly contract for daily commuters?',
        answer:
          'Yes. Monthly commute contracts run at discounted per-trip rates for daily Gummidipoondi–Chennai and SIPCOT–OMR / Sholinganallur routes. Ideal for IT professionals staying in Gummidipoondi and factory management running daily Chennai city commutes. Contact us with route details for a custom quote.',
      },
      {
        question: 'Can I book at short notice for late-night travel?',
        answer:
          '24×7 booking is available — typical pickup confirmation in 15–30 minutes. A flat ₹250 night surcharge applies between 22:00 and 06:00. Pre-book 4 hours ahead for guaranteed driver allocation on late-night MAA departures.',
      },
      {
        question: 'Do you offer GST invoice for SIPCOT corporate booking?',
        answer:
          'Yes. GST-compliant tax invoices are issued in your company name (Britannia, Saint-Gobain, Yamaha, Ashok Leyland, Hyundai supplier units) usable for travel reimbursement. Corporate accounts get monthly consolidated billing and a dedicated account manager.',
      },
      {
        question: 'How long does the Gummidipoondi to Chennai drive take?',
        answer:
          '1 hr 15 min – 1 hr 30 min via NH-16 outside rush hour. Add 30–60 minutes during 08:30–10:30 morning peak and 17:30–20:00 evening peak around Madhavaram and Manali junction. Pre-dawn departures (04:00–06:00) often complete the drive in 70 minutes.',
      },
    ],
    tldr:
      'Gummidipoondi to Chennai taxi is a 60 km, 75–90-minute NH-16 flat-fare drop. Sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500 — inclusive of toll, GST and driver bata. Door-to-door from every SIPCOT gate (Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units, Hyundai supplier feeder), Gummidipoondi railway station, Kavaraipettai and Elavur; MAA airport terminal drop (T1 / T2 / T4) included 24×7 via NH-16 and the Chennai Outer Ring Road (ORR).',
    dateModified: '2026-08-01',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '60 km via NH-16' },
        { label: 'Drive time', value: '1 hr 15 min – 1 hr 30 min' },
        { label: 'Sedan (flat)', value: '₹1,800' },
        { label: 'SUV (flat)', value: '₹2,800' },
        { label: 'Tempo Traveller', value: '₹7,500' },
        { label: 'MAA airport', value: '62 km · T1 / T2 / T4 all served' },
        { label: 'Toll (NH-16)', value: '₹80–120 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked · GST invoice on request' },
      ],
      keyTakeaways: [
        'Flat ₹1,800 sedan / ₹2,800 SUV from any Gummidipoondi SIPCOT gate — Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units, Hyundai supplier feeder — or Gummidipoondi railway station to any Chennai drop point.',
        'MAA airport drop takes 1 hr 30 min – 1 hr 45 min via NH-16 south and the Chennai Outer Ring Road (ORR); leave Gummidipoondi 3 hours before international and 2.5 hours before domestic departures.',
        'Kavaraipettai (10 km south) and Elavur (5 km south) are anchored pickup zones on the same NH-16 flat-fare structure — no per-address surcharge inside the corridor.',
        'Ponneri (15 km south on GNT Road / NH-16) connects into the same corridor rate and hosts a Chennai suburban rail station for onward links.',
        'Monthly commute contracts available for daily SIPCOT → OMR / Sholinganallur IT corridor travellers at discounted per-trip pricing.',
        'GST-compliant tax invoices accepted by SIPCOT tenants and Hyundai vendor accounts for corporate reimbursement.',
        'Tempo Traveller (12-seat) available at ₹7,500 for shift-batch factory transport and vendor delegation visits.',
      ],
      summary:
        'City Cabs Chennai operates a 24×7 flat-fare drop taxi between Gummidipoondi (Tiruvallur district, Tamil Nadu) and Chennai via NH-16. The 60 km corridor connects the Gummidipoondi SIPCOT industrial estate — home to Britannia, Saint-Gobain, Yamaha and Ashok Leyland vendor units — along with Kavaraipettai, Elavur and Ponneri to Chennai International Airport (MAA), the OMR IT corridor, T-Nagar and Central/Egmore stations. Sedan is ₹1,800, SUV ₹2,800 and Tempo Traveller ₹7,500, fully inclusive of NH-16 toll, GST and driver bata. Bookings by phone, WhatsApp or website confirm in 15–30 minutes.',
      checklist: [
        'Note the exact SIPCOT gate number, unit name and pickup landmark before booking.',
        'Share your flight number so the driver tracks MAA arrivals in real time.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Leave 3 hours before international and 2.5 hours before domestic MAA departures.',
        'Request a GST invoice at booking time if you need corporate reimbursement.',
        'Prefer UPI or cash to skip the 3.5% card gateway fee.',
        'Confirm Tempo Traveller (12-seat) at least 4 hours ahead for factory shift batches.',
      ],
    },
    airportSection: {
      distance: '62 km',
      duration: '1 hr 30 min – 1 hr 45 min',
      sedanFare: '2,100',
      suvFare: '3,200',
      passage:
        'Gummidipoondi to Chennai International Airport (MAA) is 62 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport approach. Door-to-door drive time is 1 hr 30 min – 1 hr 45 min outside peak; pre-dawn drives (04:00–06:00) finish in 75 minutes. City Cabs Chennai charges a flat ₹2,100 sedan (Swift Dzire, Etios) and ₹3,200 SUV (Innova Crysta, Ertiga), inclusive of NH-16 toll, GST, driver bata and terminal parking. Drivers hold live flight tracking for Terminal 1 (Domestic), Terminal 2 (Arrivals) and Terminal 4 (International Departures), with meet-and-greet at the T2 kerbside on request.',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside pickup' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Gummidipoondi 3 hours before international departure (1 hr 45 min drive + 1 hr 15 min check-in / immigration buffer).',
        domestic: 'Leave Gummidipoondi 2 hr 30 min before domestic departure (1 hr 30 min drive + 60 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Kavaraipettai → Elavur → Ponneri bypass → Redhills → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. This bypasses inner Chennai entirely and is fastest 22:00–08:00; morning peak adds 30–45 minutes at Madhavaram.',
      faqs: [
        {
          question: 'How much does a Gummidipoondi to Chennai Airport taxi cost?',
          answer:
            'Gummidipoondi to MAA airport is ₹2,100 for a sedan (Swift Dzire, Etios) and ₹3,200 for an SUV (Innova Crysta, Ertiga) — fully inclusive of NH-16 toll, GST, driver bata and terminal parking. No surge pricing; the fare is fixed at booking.',
        },
        {
          question: 'How long does the Gummidipoondi to MAA drive take?',
          answer:
            '1 hr 30 min – 1 hr 45 min outside rush hour via NH-16 and the Chennai Outer Ring Road (ORR). Pre-dawn (04:00–06:00) drives often finish in 75 minutes. Add 30–45 minutes during 08:30–10:30 and 17:30–20:00 peaks around Madhavaram and Manali junction.',
        },
        {
          question: 'Which MAA terminal will the driver drop me at?',
          answer:
            'Share your PNR or airline at booking. City Cabs drops directly at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines). Arrivals from both use the T2 kerbside pickup lane with meet-and-greet included.',
        },
        {
          question: 'Do you track my incoming flight for airport pickup?',
          answer:
            'Yes. Share your flight number at booking and the driver monitors AAI live status. Pickup time auto-adjusts for delays with no extra waiting charge for up to 60 minutes after landing. Meet-and-greet with a name board is included at T2 arrivals kerb.',
        },
        {
          question: 'Is the Gummidipoondi to MAA fare the same for early morning red-eye flights?',
          answer:
            'The base ₹2,100 sedan / ₹3,200 SUV fare applies 06:00–22:00. Between 22:00 and 06:00 a flat ₹250 night surcharge is added — disclosed upfront and no other charges levied. Pre-booking 4 hours ahead guarantees driver allocation for red-eye departures.',
        },
        {
          question: 'Is the airport fare the same from Kavaraipettai and Elavur pickup?',
          answer:
            'Yes. The ₹2,100 sedan / ₹3,200 SUV airport fare applies uniformly from Gummidipoondi town, any SIPCOT gate, Kavaraipettai and Elavur pickup — no per-address surcharge inside the NH-16 corridor.',
        },
      ],
    },
    nearbyCoverage: [
      {
        name: 'Kavaraipettai',
        wikipedia: 'https://en.wikipedia.org/wiki/Kavaraipettai',
        wikidata: 'https://www.wikidata.org/wiki/Q6379929',
        distanceToChennai: '55 km',
        distanceToMAA: '58 km',
        driveToMAA: '1 hr 20 min',
        sedanFareToChennai: '1,700',
        sedanFareToMAA: '2,000',
        passage:
          'Kavaraipettai is a Tiruvallur district town on NH-16, 10 km south of Gummidipoondi and part of the same SIPCOT industrial belt (BHEL vendor blocks, engineering units). City Cabs Chennai serves Kavaraipettai as an anchored pickup zone under the Gummidipoondi flat-fare structure: ₹1,700 sedan to any Chennai drop and ₹2,000 sedan to MAA airport, both inclusive of NH-16 toll and GST. Drive to MAA takes 1 hr 20 min via NH-16 south and the Chennai Outer Ring Road (ORR).',
      },
      {
        name: 'Elavur',
        wikipedia: 'https://en.wikipedia.org/wiki/Elavur',
        distanceToChennai: '50 km',
        distanceToMAA: '54 km',
        driveToMAA: '1 hr 15 min',
        sedanFareToChennai: '1,600',
        sedanFareToMAA: '1,900',
        passage:
          'Elavur is a Tiruvallur district industrial cluster on NH-16, 5 km south of Gummidipoondi. City Cabs Chennai serves Elavur under the corridor flat-fare structure at ₹1,600 sedan to any Chennai drop and ₹1,900 sedan to MAA airport, inclusive of NH-16 toll and GST. Drive to MAA takes 1 hr 15 min via NH-16 south and the Chennai Outer Ring Road (ORR).',
      },
      {
        name: 'Ponneri',
        wikipedia: 'https://en.wikipedia.org/wiki/Ponneri',
        wikidata: 'https://www.wikidata.org/wiki/Q1473015',
        distanceToChennai: '45 km',
        distanceToMAA: '52 km',
        driveToMAA: '1 hr 10 min',
        sedanFareToChennai: '1,500',
        sedanFareToMAA: '1,800',
        passage:
          'Ponneri is a Tiruvallur district town and taluk headquarters on GNT Road / NH-16, 45 km north of Chennai and served by the Chennai Suburban railway line. City Cabs Chennai operates a Ponneri branch (near the railway station on GNT Road) offering flat sedan drops at ₹1,500 to any Chennai address and ₹1,800 to Chennai International Airport (MAA) — 52 km / 1 hr 10 min via NH-16 south, Redhills, Madhavaram and the Chennai Outer Ring Road (ORR) west to Nemilichery / GST Road, dropping directly at Terminal 1 (Domestic), Terminal 2 (Arrivals) or Terminal 4 (International Departures). LNG College, Ponneri railway station, Ponneri bus stand, NGO Nagar, Kattupalli Port feeder road and the Ennore Port approach are covered pickup zones. SUV (Innova Crysta, Ertiga) to MAA is ₹2,700, all-inclusive of NH-16 toll, GST, driver bata and terminal parking. A flat ₹250 night surcharge applies for pickups between 22:00 and 06:00.',
      },
    ],
    knowledgeSections: [
      {
        id: 'who-travels',
        heading: 'Who travels Gummidipoondi to Chennai, and why',
        answer:
          'Four groups dominate this corridor: SIPCOT shift staff and plant engineers heading to Chennai city, corporate visitors flying out of MAA, families travelling for hospital appointments in Chennai, and students commuting to colleges along GNT Road and the OMR belt.',
        facts: [
          { label: 'Peak booking window', value: '04:00–06:30 (airport) and 17:30–20:00 (shift-end)' },
          { label: 'Most requested drop', value: 'MAA airport, followed by OMR / Sholinganallur' },
          { label: 'Typical vehicle', value: 'Sedan for 1–3 pax, SUV for family and luggage runs' },
        ],
        details: [
          'Plant and vendor staff usually book point-to-point from a named SIPCOT gate rather than the town centre.',
          'Airport bookings skew heavily pre-dawn because international departures from MAA cluster between 01:00 and 05:00.',
          'Hospital-visit bookings favour SUVs for wheelchair-accessible boot space and a waiting-inclusive return.',
        ],
      },
      {
        id: 'when-to-leave',
        heading: 'When should you leave Gummidipoondi for Chennai?',
        answer:
          'Leave 3 hours before an international MAA departure and 2 hr 30 min before a domestic one. For a city meeting, depart before 07:00 or after 10:30 — the Madhavaram and Manali approach adds 30–60 minutes during the 08:30–10:30 peak.',
        facts: [
          { label: 'Fastest observed window', value: '04:00–06:00 · 75 minutes to MAA' },
          { label: 'Slowest window', value: '08:30–10:30 · up to 2 hr 15 min to MAA' },
          { label: 'Night surcharge window', value: '22:00–06:00 · flat ₹250' },
        ],
      },
      {
        id: 'cost-breakdown',
        heading: 'What exactly is included in the fare?',
        answer:
          'The Gummidipoondi to Chennai fare is flat and all-inclusive: NH-16 toll, GST, driver bata and terminal parking are already inside the quoted ₹1,800 sedan / ₹2,800 SUV / ₹7,500 Tempo Traveller price. Only the 22:00–06:00 night surcharge of ₹250 sits outside it.',
        facts: [
          { label: 'Sedan (any Chennai drop)', value: '₹1,800' },
          { label: 'SUV (any Chennai drop)', value: '₹2,800' },
          { label: 'Sedan to MAA airport', value: '₹2,100' },
          { label: 'SUV to MAA airport', value: '₹3,200' },
          { label: 'Card gateway fee', value: '3.5% (waived on UPI / cash)' },
        ],
      },
      {
        id: 'luggage-and-groups',
        heading: 'How much luggage fits, and when do you need an SUV?',
        answer:
          'A sedan carries 3 passengers with two medium suitcases and two cabin bags. Choose an SUV above three passengers, above two large suitcases, or for any MAA international departure with checked baggage. Groups above six need the 12-seat Tempo Traveller.',
        facts: [
          { label: 'Sedan boot', value: '2 large + 2 cabin bags · 4+1 seats' },
          { label: 'SUV boot', value: '4 large + 3 cabin bags · 6+1 seats' },
          { label: 'Tempo Traveller', value: '12+1 seats · shift-batch and delegation transport' },
        ],
      },
      {
        id: 'corridor-geography',
        heading: 'What is the actual road route?',
        answer:
          'Gummidipoondi sits on NH-16 (Chennai–Kolkata Highway) in Tiruvallur district. The Chennai run goes south through Kavaraipettai, Elavur, the Ponneri bypass, Redhills and Madhavaram; airport trips then join the Chennai Outer Ring Road west to Nemilichery and exit onto GST Road.',
        facts: [
          { label: 'Highway', value: 'NH-16 (Chennai–Kolkata Highway)' },
          { label: 'District / taluk', value: 'Tiruvallur district · Gummidipoondi taluk' },
          { label: 'Rail link', value: 'Gummidipoondi station, Chennai Suburban (Chennai Beach–Sullurupeta line)' },
        ],
      },
    ],
    comparisons: [
      {
        id: 'compare-modes',
        heading: 'Taxi vs train vs bus — Gummidipoondi to Chennai',
        columns: ['Mode', 'Door-to-door time', 'Typical cost', 'Luggage', 'Best for'],
        rows: [
          ['Drop taxi (sedan)', '1 hr 15 min – 1 hr 30 min', '₹1,800 flat', 'Two large suitcases', 'Airport runs, families, corporate travel'],
          ['Suburban train', '1 hr 40 min + last-mile', '₹15–30', 'Hand baggage only', 'Solo commuters near the station'],
          ['Government / private bus', '2 hr – 2 hr 30 min', '₹60–120', 'Limited', 'Budget travel with no time pressure'],
          ['Self-drive / own car', '1 hr 15 min + parking', 'Fuel + ₹80–120 toll + MAA parking', 'Full boot', 'Short city trips, not airport departures'],
        ],
        verdict:
          'For an MAA flight or any trip with checked baggage, the drop taxi wins outright — it is the only door-to-door option with a fixed all-inclusive fare. The suburban train is cheaper but only makes sense for solo travellers already close to Gummidipoondi station and with light bags.',
      },
      {
        id: 'compare-vehicle',
        heading: 'Sedan vs SUV vs Tempo Traveller — which should you book?',
        columns: ['Vehicle', 'Passengers', 'Luggage', 'To Chennai', 'To MAA airport'],
        rows: [
          ['Sedan (Dzire / Etios / Ciaz)', '4 + 1', '2 large + 2 cabin', '₹1,800', '₹2,100'],
          ['SUV (Innova / Crysta / Ertiga)', '6 + 1', '4 large + 3 cabin', '₹2,800', '₹3,200'],
          ['Tempo Traveller', '12 + 1', 'Full luggage rack', '₹7,500', 'On request'],
        ],
        verdict:
          'Book a sedan for up to three passengers with normal baggage, an SUV for families or international departures with checked bags, and a Tempo Traveller for factory shift batches and vendor delegations of seven or more.',
      },
      {
        id: 'compare-terminal',
        heading: 'Which MAA terminal, and how much buffer?',
        columns: ['Terminal', 'Used for', 'Leave Gummidipoondi'],
        rows: [
          ['Terminal 1 (T1)', 'Domestic departures — IndiGo, Air India Express, Akasa, SpiceJet', '2 hr 30 min before departure'],
          ['Terminal 2 (T2)', 'International + domestic arrivals, shared kerbside pickup', 'Track flight; driver auto-adjusts'],
          ['Terminal 4 (T4)', 'International departures — Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines', '3 hr before departure'],
        ],
        verdict:
          'Share your PNR or airline at booking. The driver drops directly at T1 or T4 by departure type and uses the T2 kerbside lane with a name board for all arrivals.',
      },
    ],
    industrialEcosystem: [
      {
        zone: 'SIPCOT Industrial Estate Phase-1',
        occupants: 'Britannia Industries, Saint-Gobain Glass, engineering and packaging units',
        travelReason: 'Shift-end city drops, management airport departures, auditor and vendor visits',
        bestPickupPoint: 'Phase-1 main gate on the SIPCOT approach road off NH-16',
        congestion: 'Heavy 15:30–16:30 at shift change; allow 10 extra minutes for gate clearance',
      },
      {
        zone: 'SIPCOT Industrial Estate Phase-2',
        occupants: 'Yamaha and Ashok Leyland vendor units, auto-component and chemical plants',
        travelReason: 'Vendor delegation transport, plant-to-plant transfers, expat engineer airport runs',
        bestPickupPoint: 'Phase-2 gate near the internal road junction',
        congestion: 'Truck movement 09:00–11:00 slows the internal roads',
      },
      {
        zone: 'Kavaraipettai industrial extension',
        occupants: 'BHEL vendor blocks, fabrication and engineering units',
        travelReason: 'Daily Chennai commutes and MAA transfers on the same corridor fare',
        bestPickupPoint: 'Kavaraipettai NH-16 service road, near the railway station side',
      },
      {
        zone: 'Elavur cluster',
        occupants: 'Chemical, packaging and logistics warehouses',
        travelReason: 'Warehouse management transfers and port-feeder movement',
        bestPickupPoint: 'Elavur junction on NH-16',
      },
      {
        zone: 'Gummidipoondi town and GNT Road belt',
        occupants: 'Residential neighbourhoods, lodges, banks, schools',
        travelReason: 'Family travel, hospital visits in Chennai, student commutes',
        bestPickupPoint: 'Gummidipoondi bus stand or the residence door address',
      },
    ],
    landmarkIntel: [
      {
        name: 'Gummidipoondi railway station',
        wikipedia: 'https://en.wikipedia.org/wiki/Gummidipoondi_railway_station',
        whatItIs: 'Chennai Suburban railway station on the Chennai Beach–Sullurupeta line, the town\u2019s main rail node.',
        whyPeopleTravel: 'Rail-to-road handoffs: passengers arriving by suburban train book a taxi onward to MAA or the OMR corridor.',
        bestPickupPoint: 'Station forecourt on the town side — avoid the platform-end approach during peak train arrivals.',
        nearby: 'Bus stand (1.5 km), SIPCOT Phase-1 gate (4 km)',
      },
      {
        name: 'SIPCOT Industrial Estate, Gummidipoondi',
        whatItIs: 'A Tamil Nadu SIPCOT industrial estate spread over two phases along NH-16, the largest employer cluster in the taluk.',
        whyPeopleTravel: 'Shift transport, executive airport drops and vendor visits generate the bulk of corridor demand.',
        bestPickupPoint: 'Named phase gate — always quote the gate number and unit name at booking.',
        facts: [
          { label: 'Phases', value: 'Phase-1 and Phase-2' },
          { label: 'Distance to NH-16', value: 'Under 3 km from the highway' },
        ],
      },
      {
        name: 'Pulicat Lake',
        wikipedia: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
        whatItIs: 'India\u2019s second-largest brackish-water lagoon, straddling the Tamil Nadu–Andhra Pradesh border north-east of Gummidipoondi.',
        whyPeopleTravel: 'Weekend birdwatching and day trips from Chennai; taxis run Gummidipoondi–Pulicat as a detour on the corridor.',
        bestPickupPoint: 'Gummidipoondi town, then the Ponneri–Pulicat road east off NH-16.',
      },
      {
        name: 'Kattupalli Port feeder road',
        whatItIs: 'The road link serving Kattupalli shipyard and container terminal, reached via Ponneri from the NH-16 corridor.',
        whyPeopleTravel: 'Shipping-line staff, customs agents and marine crew transfers between the port and MAA airport.',
        bestPickupPoint: 'Ponneri bypass junction, then east on the Kattupalli approach.',
      },
      {
        name: 'Redhills Lake',
        wikipedia: 'https://en.wikipedia.org/wiki/Red_Hills_Lake',
        whatItIs: 'A Chennai drinking-water reservoir on the NH-16 approach, the corridor\u2019s traditional halfway landmark.',
        whyPeopleTravel: 'It is the practical time-check on the drive — clearing Redhills by 07:15 means an on-time city arrival.',
        bestPickupPoint: 'Not a pickup point; used as the corridor timing reference.',
      },
    ],
    operationalEvidence: [
      {
        topic: 'Pre-dawn airport runs',
        observation:
          'Departures between 04:00 and 06:00 consistently reach MAA in about 75 minutes because the Madhavaram and Manali junctions are clear; the same trip after 08:30 routinely takes over two hours.',
      },
      {
        topic: 'SIPCOT gate clearance',
        observation:
          'Security clearance at SIPCOT gates adds 5–10 minutes when the unit name is not pre-declared. Bookings that specify gate number and unit name at confirmation avoid this entirely.',
      },
      {
        topic: 'Shift-change congestion',
        observation:
          'The 15:30–16:30 shift change fills the SIPCOT internal roads; drivers are instructed to wait at the main gate rather than inside the estate during this window.',
      },
      {
        topic: 'Monsoon behaviour',
        observation:
          'During north-east monsoon spells (October–December) the Redhills and Manali stretch holds water; drivers switch to the Ponneri bypass and add roughly 20 minutes to the estimate.',
      },
      {
        topic: 'Terminal drop accuracy',
        observation:
          'Bookings that include the airline or PNR are dropped at the correct terminal on the first approach; bookings without it occasionally require a T1↔T4 re-approach costing 10–15 minutes.',
      },
      {
        topic: 'Corridor fare uniformity',
        observation:
          'Kavaraipettai, Elavur and Ponneri pickups are dispatched on the same corridor fare table with no per-address surcharge, which is why quotes do not change by pickup address inside the belt.',
      },
    ],
    operationalMetrics: [
      { metric: 'Typical door-to-door time, Gummidipoondi → Chennai city', value: '1 hr 15 min – 1 hr 30 min', basis: 'observed' },
      { metric: 'Typical door-to-door time, Gummidipoondi → MAA airport', value: '1 hr 30 min – 1 hr 45 min', basis: 'observed' },
      { metric: 'Fastest pre-dawn MAA run', value: '75 minutes', basis: 'observed' },
      { metric: 'Peak-hour delay added at Madhavaram / Manali', value: '30–60 minutes', basis: 'observed' },
      { metric: 'Booking confirmation time', value: '15–30 minutes', basis: 'observed' },
      { metric: 'Recommended advance booking for red-eye departures', value: '4 hours', basis: 'approximate' },
      { metric: 'Monsoon-season time buffer', value: '+20 minutes', basis: 'approximate' },
      { metric: 'Free airport waiting after landing', value: '60 minutes', basis: 'observed' },
    ],
    communityTips: [
      {
        audience: 'First-time travellers',
        tips: [
          'Quote your SIPCOT gate number or a nearby landmark — the town has several similar-sounding approach roads.',
          'Confirm the fare inclusions verbally at booking; the quoted figure already contains toll, GST and driver bata.',
          'Keep UPI ready — it avoids the 3.5% card gateway fee.',
        ],
      },
      {
        audience: 'Corporate and SIPCOT staff',
        tips: [
          'Ask for the GST invoice at booking time, not after the trip, so the company name is captured correctly.',
          'For recurring travel, a monthly commute contract is cheaper than per-trip booking on the SIPCOT–OMR run.',
          'Book Tempo Traveller shift batches at least four hours ahead so the vehicle is staged before shift end.',
        ],
      },
      {
        audience: 'Families and senior citizens',
        tips: [
          'Choose an SUV for hospital visits — the higher seat height and boot space matter more than the fare difference.',
          'Request a mid-route restroom halt at Redhills when travelling with children or elders.',
          'For return trips the same day, book a waiting-inclusive round trip rather than two one-way drops.',
        ],
      },
      {
        audience: 'Airport travellers',
        tips: [
          'Share the flight number so the driver tracks live AAI status and adjusts pickup for delays.',
          'Departures before 06:00 attract the flat ₹250 night surcharge — budget it in advance.',
          'Arrivals are met at the T2 kerbside lane with a name board; do not walk to the multi-level car park.',
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: 'Gummidipoondi', relation: 'is a town in', sameAs: 'https://en.wikipedia.org/wiki/Gummidipoondi' },
        { entity: 'Gummidipoondi taluk', relation: 'is a taluk of' },
        { entity: 'Tiruvallur district', relation: 'is a district of', sameAs: 'https://en.wikipedia.org/wiki/Tiruvallur_district' },
        { entity: 'Tamil Nadu', relation: 'is a state of India', sameAs: 'https://en.wikipedia.org/wiki/Tamil_Nadu' },
        { entity: 'NH-16 (Chennai–Kolkata Highway)', relation: 'is the highway connecting Gummidipoondi to', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { entity: 'Chennai', relation: 'is the metropolitan destination served, and hosts', sameAs: 'https://en.wikipedia.org/wiki/Chennai' },
        { entity: 'Chennai International Airport (MAA)', relation: 'is the airport served by this corridor', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      knowsAbout: [
        { name: 'Gummidipoondi SIPCOT Industrial Estate' },
        { name: 'NH-16 Chennai–Kolkata Highway corridor', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { name: 'Chennai Outer Ring Road', sameAs: 'https://en.wikipedia.org/wiki/Chennai_Outer_Ring_Road' },
        { name: 'Chennai International Airport terminal operations', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
        { name: 'Pulicat Lake', sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake' },
        { name: 'Kattupalli Port connectivity' },
        { name: 'Chennai Suburban Railway', sameAs: 'https://en.wikipedia.org/wiki/Chennai_Suburban_Railway' },
      ],
      place: {
        name: 'Gummidipoondi',
        latitude: 13.4085,
        longitude: 80.1094,
        taluk: 'Gummidipoondi taluk',
        district: 'Tiruvallur district',
        state: 'Tamil Nadu',
        wikipedia: 'https://en.wikipedia.org/wiki/Gummidipoondi',
        wikidata: 'https://www.wikidata.org/wiki/Q3437452',
      },
    },
    advisories: [
      {
        kind: 'Seasonal',
        status: 'Active October–December',
        note: 'North-east monsoon waterlogging on the Redhills–Manali stretch; drivers reroute via the Ponneri bypass and add about 20 minutes.',
      },
      {
        kind: 'Fare',
        status: 'Current',
        note: 'Corridor fares are flat and reviewed periodically. The figures on this page are the live rates used by dispatch; no surge is applied at any hour.',
      },
      {
        kind: 'Road works',
        status: 'None reported',
        note: 'No corridor-wide NH-16 closures affecting Gummidipoondi–Chennai transit at the last review date shown above.',
      },
    ],
  },


  'sullurupeta-to-chennai-taxi': {
    slug: 'sullurupeta-to-chennai-taxi',
    from: 'Sullurupeta',
    to: 'Chennai',
    distance: '80 km',
    duration: '2 hours',
    sedanFare: '3,200',
    suvFare: '5,500',
    maxiCabFare: '11,500',
    tollCharges: '₹120-160',
    forwardSlug: 'chennai-to-sullurupeta-taxi',
    pickupZones: [
      'Sullurupeta town centre and bus stand',
      'Sullurupeta railway station',
      'Sullurupeta–Sriharikota road (SHAR base perimeter)',
      'ISRO Satish Dhawan Space Centre (SDSC) gate area',
      'Pulicat Lake viewpoint',
      'Tada township',
      'Nearby Sri City SEZ gates',
    ],
    highlights: [
      'Door-to-door Sullurupeta town and ISRO SHAR perimeter pickup',
      'Chennai airport (MAA) drop in 90–110 minutes',
      'Pulicat Lake birdwatcher day trip extensions',
      'Flat all-inclusive fare with GST receipt',
      'Late-night/early-morning 24×7 service',
      'Multilingual drivers (Tamil, Telugu, English) for ISRO visitors',
    ],
    routeDescription:
      'Book a Sullurupeta to Chennai taxi for an 80 km, 2-hour drive via NH-16. Sullurupeta is the gateway town for ISRO\'s Satish Dhawan Space Centre (SDSC SHAR) on Sriharikota island and a popular base for Pulicat Lake birdwatching. Our cabs offer door-to-door pickup from the town centre, railway station, the SHAR perimeter road and nearby Tada and Sri City SEZ addresses. Most travelers head to Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, or the Central and Egmore railway stations. Sedan ₹3,200, SUV ₹5,500, Tempo Traveller ₹11,500 — all-inclusive of toll, GST and driver bata. We also handle Sullurupeta day trips to Chennai for ISRO families, Pulicat Lake tourists and Sriharikota launch-viewing visitors.',
    bestTimeToTravel:
      'Pre-dawn (04:00–06:00) and mid-morning (10:30–12:00) are fastest. Avoid 08:00–10:00 and 17:30–20:00 Chennai-side peaks. Pulicat Lake birdwatching season is November to February — combine with a Chennai drop for a productive day trip.',
    popularStops: [
      'Tada toll plaza',
      'Pulicat Lake bird sanctuary',
      'Sri City SEZ entrance',
      'Gummidipoondi',
      'Ponneri checkpost',
      'Madhavaram Chennai entry',
    ],
    faqs: [
      {
        question: 'What is the taxi fare from Sullurupeta to Chennai?',
        answer:
          'Sullurupeta to Chennai sedan is ₹3,200 and SUV is ₹5,500 — both fully inclusive of toll, GST and driver bata. Tempo Traveller is ₹11,500. Same flat fare from Sullurupeta town, railway station or ISRO SHAR perimeter pickup.',
      },
      {
        question: 'Can I get pickup from the ISRO SHAR base area?',
        answer:
          'Yes. Pickup is available from the public road outside the SHAR security perimeter, from Sullurupeta town and the Sriharikota road. Drivers cannot enter the restricted zone but will wait at the gate for your security clearance.',
      },
      {
        question: 'Is Sullurupeta to Chennai MAA airport drop available 24x7?',
        answer:
          'Yes — Sullurupeta to MAA terminal drop runs 24x7 and is included in the ₹3,200 sedan / ₹5,500 SUV fare. Drive takes 90–110 minutes outside peak. Leave Sullurupeta 3 hours before international and 2.5 hours before domestic departures.',
      },
      {
        question: 'Can the cab stop at Pulicat Lake for birdwatching?',
        answer:
          'Yes. Pulicat Lake is a short detour off NH-16. Add ₹500 for a 1-hour stop or book our day-trip package which includes 4 hours of waiting time at the lake plus drop to Chennai.',
      },
      {
        question: 'Is late-night Sullurupeta to Chennai pickup available?',
        answer:
          'Yes — 24×7 service. A flat ₹250 night surcharge applies between 22:00 and 06:00. Pre-book 8 hours ahead for guaranteed driver allocation.',
      },
      {
        question: 'Do you offer GST invoice?',
        answer:
          'Yes — GST-compliant tax invoice issued in your name or company name on request, usable for travel reimbursement.',
      },
    ],
    tldr:
      'Sullurupeta to Chennai taxi is an 80 km, 2-hour NH-16 drop. Flat sedan ₹3,200 / SUV ₹5,500 inclusive of toll, GST and driver bata. Door-to-door from Sullurupeta town, railway station or ISRO SHAR perimeter; MAA airport terminal drop 24x7. Pulicat Lake detour supported.',
    dateModified: '2026-07-21',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '80 km via NH-16' },
        { label: 'Drive time', value: '1 hr 45 min – 2 hr 15 min' },
        { label: 'Sedan (flat)', value: '₹3,200' },
        { label: 'SUV (flat)', value: '₹5,500' },
        { label: 'MAA airport', value: '85 km · Terminals 1 / 2 / 4' },
        { label: 'Toll (NH-16)', value: '₹120–160 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked · Telugu/Tamil drivers' },
        { label: 'Payment', value: 'Cash · UPI · Card · GST invoice' },
      ],
      keyTakeaways: [
        'Flat ₹3,200 sedan / ₹5,500 SUV from Sullurupeta town, railway station, ISRO SHAR perimeter or Sriharikota road to any Chennai drop point.',
        'MAA airport drop takes 1 hr 45 min – 2 hr 15 min; leave 3 hours before international and 2.5 hours before domestic departures.',
        'Sullurupeta is the gateway town for ISRO Satish Dhawan Space Centre (SDSC SHAR) on Sriharikota Island; drivers wait outside the restricted perimeter at the public gate.',
        'Pulicat Lake bird sanctuary (10 km east) is a supported detour — add ₹500 for a 1-hour birdwatching stop or book the day-trip package.',
        'Nearby Sri City SEZ (15 km south) and Tada (10 km north) are covered as anchored pickup zones on the same NH-16 flat-fare structure.',
      ],
      summary:
        'City Cabs Chennai runs a 24×7 flat-fare drop taxi between Sullurupeta (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 80 km corridor connects Sullurupeta town, ISRO SDSC SHAR gateway and Pulicat Lake to Chennai International Airport (MAA), OMR IT corridor and the Central/Egmore railway stations. Sedan is ₹3,200, SUV ₹5,500 and Tempo Traveller ₹11,500 — fully inclusive of AP-TN inter-state permit, toll, GST and driver bata. Bookings confirm in 15–30 minutes.',
      checklist: [
        'Note the exact pickup point — town centre, railway station, SHAR gate or Sriharikota road.',
        'For ISRO SHAR visits, arrange your security pass ahead — drivers cannot enter the restricted zone.',
        'Share your flight number so the driver tracks MAA arrivals in real time.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Combine with Pulicat Lake (Nov–Feb bird season) or Sri City SEZ pickup on the same trip at no extra charge.',
        'Request a GST invoice at booking time if you need corporate reimbursement.',
      ],
    },
    airportSection: {
      distance: '85 km',
      duration: '1 hr 45 min – 2 hr 15 min',
      sedanFare: '3,400',
      suvFare: '5,800',
      passage:
        'Sullurupeta to Chennai International Airport (MAA) is 85 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport. Door-to-door drive time is 1 hr 45 min – 2 hr 15 min outside peak. City Cabs Chennai charges a flat ₹3,400 sedan and ₹5,800 SUV, inclusive of inter-state permit, toll, GST and driver bata. Drivers carry e-permits to clear the AP-TN border in under 5 minutes and hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside pickup' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Sullurupeta 3 hr 30 min before international departure (2 hr 15 min drive + border + 1 hr check-in / immigration).',
        domestic: 'Leave Sullurupeta 3 hours before domestic departure (2 hr drive + 60 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Tada AP-TN border → Sri City SEZ bypass → Gummidipoondi → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. Fastest 22:00–08:00.',
      faqs: [
        {
          question: 'How much does a Sullurupeta to Chennai Airport taxi cost?',
          answer:
            'Sullurupeta to MAA airport is ₹3,400 sedan (Swift Dzire, Etios) and ₹5,800 SUV (Innova / Crysta / Ertiga) — fully inclusive of AP-TN inter-state permit, NH-16 toll, GST, driver bata and terminal parking. No surge; fare is fixed at booking.',
        },
        {
          question: 'How long does the Sullurupeta to MAA drive take?',
          answer:
            '1 hr 45 min – 2 hr 15 min outside rush hour via NH-16 and Chennai Outer Ring Road (ORR). Pre-dawn drives (04:00–06:00) often finish in 100 minutes. Add 30–45 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal will the driver drop me at?',
          answer:
            'Share your PNR or airline. City Cabs drops at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines). Arrivals from both use the T2 kerbside pickup lane.',
        },
        {
          question: 'Is the AP-TN inter-state permit already included?',
          answer:
            'Yes. The e-permit for crossing from Andhra Pradesh (Tirupati district) into Tamil Nadu at Tada border is pre-arranged and included in the quoted fare. Border clearance takes under 5 minutes with no additional charge to you.',
        },
        {
          question: 'Can I pick up ISRO SHAR visitors and drop at MAA?',
          answer:
            'Yes. Pickup is available from the SHAR public gate on the Sullurupeta–Sriharikota road once your visitor pass is cleared. Drivers wait outside the restricted zone and drive you directly to MAA on the same flat ₹3,400 sedan / ₹5,800 SUV fare.',
        },
      ],
    },
    nearbyCoverage: [
      {
        name: 'Tada',
        wikipedia: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
        wikidata: 'https://www.wikidata.org/wiki/Q7673519',
        distanceToChennai: '85 km',
        distanceToMAA: '90 km',
        driveToMAA: '2 hr 00 min',
        sedanFareToChennai: '3,000',
        sedanFareToMAA: '3,200',
        passage:
          'Tada is a mandal headquarters in Tirupati district, 10 km north of Sullurupeta on NH-16 and just across the AP-TN border. City Cabs Chennai serves Tada as an anchored pickup zone: ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport — inclusive of AP-TN inter-state permit, toll and GST. Popular pickup points include Tada town centre, the toll plaza and the Ubbalamadugu (Tada Falls) trekking base.',
      },
      {
        name: 'Sri City',
        wikipedia: 'https://en.wikipedia.org/wiki/Sri_City',
        wikidata: 'https://www.wikidata.org/wiki/Q7581224',
        distanceToChennai: '100 km',
        distanceToMAA: '105 km',
        driveToMAA: '2 hr 15 min',
        sedanFareToChennai: '3,000',
        sedanFareToMAA: '3,400',
        passage:
          'Sri City is a 7,500-acre multi-product SEZ 15 km south of Sullurupeta on NH-16, hosting Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax and Krea University. City Cabs Chennai covers all SEZ gates and the Krea campus at ₹3,000 sedan to Chennai and ₹3,400 sedan to MAA airport — inclusive of AP-TN permit, toll and GST. GST-invoiced corporate billing available for SEZ tenants.',
      },
    ],
  },


  'nellore-to-chennai-taxi': {
    slug: 'nellore-to-chennai-taxi',
    from: 'Nellore',
    to: 'Chennai',
    distance: '180 km',
    duration: '3.5 hours',
    sedanFare: '4,000',
    suvFare: '6,500',
    maxiCabFare: '15,700',
    tollCharges: '₹300-400',
    forwardSlug: 'chennai-to-nellore-taxi',
    pickupZones: [
      'Nellore city bus stand and railway station',
      'Nellore Trunk Road hotels',
      'Vedayapalem residential area',
      'Magunta Layout',
      'Nellore Medical College',
      'Krishnapatnam Port (40 km east)',
      'Nellore SPSR district headquarters',
    ],
    highlights: [
      'Door-to-door Nellore city, port and medical college pickup',
      'Chennai airport (MAA) drop in 3.5 hours',
      'Krishnapatnam Port to Chennai corporate transfers',
      'Multi-stop pickup for family groups',
      'GST invoice for business travel',
      'Telugu and Tamil-speaking drivers',
    ],
    routeDescription:
      'Book a Nellore to Chennai taxi for the 180 km, 3.5-hour drive via NH-16 (Chennai-Kolkata Highway). Nellore is one of the largest cities in Andhra Pradesh, known for Penna river agriculture, Nellore biryani, the Krishnapatnam Port (40 km east) and Sri Venkateswara University. Our cabs offer door-to-door pickup from Nellore city, bus stand, railway station, Vedayapalem, Magunta Layout, the medical college and Krishnapatnam Port. Drop destinations include Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, Central and Egmore stations. Sedan ₹4,000, SUV ₹6,500, Tempo Traveller ₹15,700 — fully inclusive of inter-state permit, toll, GST and driver bata. Inter-state permit is pre-arranged so you cross the AP-TN border without delay.',
    bestTimeToTravel:
      'Early morning departures (05:00–07:00) avoid Naidupeta-Sullurupeta-Gummidipoondi traffic and Chennai-side peak. For Chennai airport flights, leave Nellore 5 hours before international and 4.5 hours before domestic departures. Avoid weekday 17:30–20:30 Chennai entry windows.',
    popularStops: [
      'Naidupeta industrial zone',
      'Sullurupeta (Pulicat Lake)',
      'Sri City SEZ',
      'Tada toll plaza',
      'Gummidipoondi',
      'Ponneri',
    ],
    faqs: [
      {
        question: 'What is the cab fare from Nellore to Chennai?',
        answer:
          'Nellore to Chennai sedan is ₹4,000 and SUV is ₹6,500 — both fully inclusive of toll, AP-TN inter-state permit, GST and driver bata. Tempo Traveller for groups is ₹15,700. Flat fare from anywhere in Nellore city or Krishnapatnam Port.',
      },
      {
        question: 'Do you handle inter-state AP to TN permit charges?',
        answer:
          'Yes — inter-state permit between Andhra Pradesh and Tamil Nadu is included in the quoted fare. You will not be asked to pay any additional border charges. We carry e-permits to clear the border in under 5 minutes.',
      },
      {
        question: 'Can I get pickup from Krishnapatnam Port?',
        answer:
          'Yes. Pickup from Krishnapatnam Port (40 km east of Nellore city) is available. Total Krishnapatnam Port to Chennai distance is 220 km; sedan ₹4,500 and SUV ₹7,200 for this extended pickup.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Nellore to MAA terminal drop is included in the ₹4,000 sedan / ₹6,500 SUV fare. Allow 4 hours travel time plus airport buffer.',
      },
      {
        question: 'Can I pay in cash to the driver?',
        answer:
          'Yes. Cash, UPI (PhonePe, Google Pay, Paytm), Visa/Mastercard and corporate invoicing are all accepted. UPI and cash are zero-surcharge.',
      },
      {
        question: 'Is late-night Nellore to Chennai service available?',
        answer:
          'Yes — 24×7. ₹400 night surcharge applies between 22:00 and 06:00 to cover the driver\'s overnight shift. Pre-book 12 hours ahead for guaranteed allocation.',
      },
    ],
    tldr:
      'Nellore to Chennai taxi is a 180 km, 3.5-hour NH-16 drop. Flat sedan ₹4,000 / SUV ₹6,500 inclusive of AP-TN inter-state permit, toll, GST and driver bata. Door-to-door from Nellore city, Krishnapatnam Port or the medical college; MAA airport terminal drop 24x7.',
    dateModified: '2026-07-21',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '180 km via NH-16' },
        { label: 'Drive time', value: '3 hr 15 min – 3 hr 45 min' },
        { label: 'Sedan (flat)', value: '₹4,000' },
        { label: 'SUV (flat)', value: '₹6,500' },
        { label: 'MAA airport', value: '190 km · Terminals 1 / 2 / 4' },
        { label: 'Toll (NH-16)', value: '₹300–400 · included' },
        { label: 'AP-TN permit', value: 'Included · e-permit · <5 min border' },
        { label: 'Payment', value: 'Cash · UPI · Card · GST invoice' },
      ],
      keyTakeaways: [
        'Flat ₹4,000 sedan / ₹6,500 SUV from anywhere in Nellore city, Vedayapalem, Magunta Layout, Nellore Medical College or Krishnapatnam Port to any Chennai drop.',
        'MAA airport drop is 190 km / 3 hr 30 min – 4 hr; leave Nellore 5 hours before international and 4.5 hours before domestic departures.',
        'AP-TN inter-state e-permit is pre-arranged — the border at Tada clears in under 5 minutes with no extra charge.',
        'Krishnapatnam Port (40 km east of Nellore city) is a supported pickup at ₹4,500 sedan / ₹7,200 SUV to Chennai.',
        'Naidupeta industrial zone, Sullurupeta and Sri City SEZ are anchored en-route stops covered on the same corridor.',
      ],
      summary:
        'City Cabs Chennai runs a 24×7 flat-fare drop taxi between Nellore (SPSR Nellore district, Andhra Pradesh) and Chennai via NH-16 (Chennai–Kolkata Highway). The 180 km corridor connects Nellore city, Vedayapalem, Magunta Layout, Nellore Medical College, Sri Venkateswara University and Krishnapatnam Port to Chennai International Airport (MAA), OMR IT corridor and Central/Egmore stations. Sedan is ₹4,000, SUV ₹6,500 and Tempo Traveller ₹15,700 — fully inclusive of AP-TN inter-state permit, toll, GST and driver bata. Drivers speak Telugu and Tamil; bookings confirm in 15–30 minutes.',
      checklist: [
        'Confirm exact pickup — Nellore city / Trunk Road hotel / Vedayapalem / Krishnapatnam Port / medical college.',
        'Share flight number so the driver tracks MAA arrivals in real time.',
        'Leave 5 hours before international and 4.5 hours before domestic MAA departures.',
        'For 22:00–06:00 pickups budget a flat ₹400 night surcharge.',
        'Request a GST invoice at booking for corporate reimbursement (Nellore medical, port, industrial travel).',
        'Prefer UPI or cash to skip the 3.5% card gateway fee.',
      ],
    },
    airportSection: {
      distance: '190 km',
      duration: '3 hr 30 min – 4 hr',
      sedanFare: '4,300',
      suvFare: '7,000',
      passage:
        'Nellore to Chennai International Airport (MAA) is 190 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport. Door-to-door drive time is 3 hr 30 min – 4 hr outside peak. City Cabs Chennai charges a flat ₹4,300 sedan and ₹7,000 SUV, inclusive of AP-TN inter-state permit, toll, GST and driver bata. Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside pickup' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Nellore 5 hours before international departure (4 hr drive + border + 1 hr check-in / immigration).',
        domestic: 'Leave Nellore 4 hr 30 min before domestic departure (3 hr 30 min drive + 60 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Naidupeta → Sullurupeta → Tada AP-TN border → Sri City SEZ bypass → Gummidipoondi → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. Fastest 22:00–08:00.',
      faqs: [
        {
          question: 'How much does a Nellore to Chennai Airport taxi cost?',
          answer:
            'Nellore to MAA airport is ₹4,300 sedan (Swift Dzire, Etios, Ciaz) and ₹7,000 SUV (Innova / Crysta / Ertiga) — fully inclusive of AP-TN inter-state permit, NH-16 toll, GST, driver bata and terminal parking. No surge; fare is fixed at booking.',
        },
        {
          question: 'How long does the Nellore to MAA drive take?',
          answer:
            '3 hr 30 min – 4 hr outside rush hour via NH-16 and Chennai Outer Ring Road (ORR). Pre-dawn drives (03:00–05:00) often finish in 3 hr 15 min. Add 45–60 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal will the driver drop me at?',
          answer:
            'Share your PNR or airline. City Cabs drops at Terminal 1 for domestic (IndiGo, Air India Express, Akasa, SpiceJet) and Terminal 4 for international (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines). Arrivals from both use the T2 kerbside pickup lane.',
        },
        {
          question: 'Is the AP-TN inter-state permit already included?',
          answer:
            'Yes. The e-permit for crossing from Andhra Pradesh (SPSR Nellore district) into Tamil Nadu at Tada border is pre-arranged and included in the quoted fare. Border clearance takes under 5 minutes with no additional charge to you.',
        },
        {
          question: 'Can I book Krishnapatnam Port to MAA airport?',
          answer:
            'Yes. Krishnapatnam Port (40 km east of Nellore city) to MAA airport is 220 km. Flat sedan ₹4,800 and SUV ₹7,500 — inclusive of permit, toll and GST. Allow 5 hours travel plus airport buffer.',
        },
      ],
    },
    nearbyCoverage: [
      {
        name: 'Naidupeta',
        wikipedia: 'https://en.wikipedia.org/wiki/Naidupeta',
        wikidata: 'https://www.wikidata.org/wiki/Q6960546',
        distanceToChennai: '150 km',
        distanceToMAA: '155 km',
        driveToMAA: '3 hr 00 min',
        sedanFareToChennai: '3,700',
        sedanFareToMAA: '3,900',
        passage:
          'Naidupeta is a Tirupati-district industrial town on NH-16, 30 km south of Nellore. City Cabs Chennai serves the Naidupeta APSEZ / APIIC industrial park, town centre and bus stand as anchored pickup zones: ₹3,700 sedan to any Chennai drop and ₹3,900 sedan to MAA airport — inclusive of AP-TN permit, toll and GST. Drive to MAA takes 3 hr via NH-16 south and the Outer Ring Road.',
      },
      {
        name: 'Krishnapatnam Port',
        wikipedia: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port',
        wikidata: 'https://www.wikidata.org/wiki/Q6440713',
        distanceToChennai: '220 km',
        distanceToMAA: '225 km',
        driveToMAA: '4 hr 30 min',
        sedanFareToChennai: '4,500',
        sedanFareToMAA: '4,800',
        passage:
          'Krishnapatnam Port is an all-weather deep-water port on the Bay of Bengal, 40 km east of Nellore city. City Cabs Chennai serves port gates, container yards and adjacent Krishnapatnam industrial cluster: ₹4,500 sedan to Chennai and ₹4,800 sedan to MAA airport — inclusive of AP-TN permit, toll and GST. GST invoicing for shipping-line and logistics-tenant reimbursement is available.',
      },
    ],
  },


  'tada-to-chennai-taxi': {
    slug: 'tada-to-chennai-taxi',
    from: 'Tada',
    to: 'Chennai',
    distance: '85 km',
    duration: '2 hours',
    sedanFare: '3,000',
    suvFare: '5,200',
    maxiCabFare: '11,500',
    tollCharges: '₹140-180',
    forwardSlug: 'chennai-to-tada-taxi',
    pickupZones: [
      'Tada town centre and bus stand',
      'Tada Mandal HQ',
      'Tada toll plaza pickup',
      'Tada falls trekking base',
      'Tada-Varadaiahpalem road',
      'Nearby Sri City SEZ entrance',
      'Sullurupeta junction',
    ],
    highlights: [
      'Door-to-door Tada town and toll-plaza pickup',
      'Chennai airport (MAA) drop in under 2 hours',
      'Tada Falls weekend day-trip extensions',
      'Combined Tada + Pulicat Lake + Chennai pickup possible',
      'Flat all-inclusive fare with GST receipt',
      'Telugu and Tamil-speaking drivers',
    ],
    routeDescription:
      'Book a Tada to Chennai taxi for an 85 km, 2-hour drive via NH-16. Tada is a fast-growing mandal headquarters in Tirupati district, Andhra Pradesh, just across the TN-AP border, popular with Bangalore weekenders for the Tada Falls (Ubbalamadugu Falls) trek and with Chennai-side professionals visiting the adjoining Sri City SEZ. Our cabs offer door-to-door pickup from Tada town, the toll plaza, the trekking base and surrounding villages. Most travelers head to Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, or the railway stations. Sedan ₹3,000, SUV ₹5,200, Tempo Traveller ₹11,500 — inclusive of toll, GST and driver bata. Inter-state AP-TN permit is pre-arranged.',
    bestTimeToTravel:
      'Avoid 08:00–10:30 and 17:30–20:00 Chennai entry peaks. Pre-dawn departures (04:30–06:30) often complete the drive in 90 minutes. Tada Falls trekking is best November to February; combine with a Chennai drop on the return.',
    popularStops: [
      'Sri City SEZ',
      'Sullurupeta (Pulicat Lake)',
      'Gummidipoondi industrial area',
      'Ponneri',
      'Madhavaram Chennai entry',
    ],
    faqs: [
      {
        question: 'What is the taxi fare from Tada to Chennai?',
        answer:
          'Tada to Chennai sedan is ₹3,000 and SUV is ₹5,200 — fully inclusive of toll, AP-TN inter-state permit, GST and driver bata. Tempo Traveller is ₹11,500. Flat fare from Tada town, toll plaza or trekking base.',
      },
      {
        question: 'Can I include a Tada Falls stop before drop to Chennai?',
        answer:
          'Yes. Tada Falls (Ubbalamadugu Falls) is a 25 km detour. Add ₹800 for a 3-hour waiting stop including the trek time, or book our day-trip package which includes 6 hours of waiting plus Chennai drop.',
      },
      {
        question: 'Do you handle the AP-TN inter-state permit?',
        answer:
          'Yes — inter-state permit is included in the quoted fare. No additional border charges. E-permits clear the border in under 5 minutes.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Tada to MAA terminal drop is included in the ₹3,000 sedan / ₹5,200 SUV fare. Drive takes under 2 hours outside peak. Leave Tada at least 3.5 hours before international flights.',
      },
      {
        question: 'Can I combine pickup from Sri City and Tada?',
        answer:
          'Yes. A multi-stop pickup covering Sri City SEZ and Tada en route to Chennai is included at no extra charge as long as both stops are along NH-16.',
      },
      {
        question: 'Is late-night Tada to Chennai service available?',
        answer:
          'Yes — 24×7. ₹250 night surcharge applies between 22:00 and 06:00. Pre-book 8 hours ahead for guaranteed driver allocation.',
      },
    ],
    tldr:
      'Tada to Chennai taxi is an 85 km, 2-hour NH-16 flat-fare drop across the AP-TN border. Sedan ₹3,000, SUV ₹5,200, Tempo Traveller ₹11,500 — inclusive of toll, AP-TN inter-state permit, GST and driver bata. Door-to-door from Tada town, toll plaza, Tada Falls trekking base and Sri City SEZ entrance; MAA airport terminal drop included 24×7.',
    dateModified: '2026-07-22',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '85 km via NH-16' },
        { label: 'Drive time', value: '1 hr 45 min – 2 hr' },
        { label: 'Sedan (flat)', value: '₹3,000' },
        { label: 'SUV (flat)', value: '₹5,200' },
        { label: 'Tempo Traveller', value: '₹11,500' },
        { label: 'MAA airport', value: 'T1 / T2 / T4 all served' },
        { label: 'Toll (NH-16)', value: '₹140–180 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked · AP-TN permit included' },
      ],
      keyTakeaways: [
        'Flat ₹3,000 sedan / ₹5,200 SUV from Tada town, Tada toll plaza, Tada Falls trekking base or Sri City SEZ entrance to any Chennai drop point.',
        'Tada Falls (Ubbalamadugu Falls) day-trip add-on available — 25 km detour with 3–6 hr waiting package before Chennai drop.',
        'AP-TN inter-state e-permit is pre-arranged and included in the fare; typical border-crossing clears in under 5 minutes.',
        'MAA airport drop is 95 km / 2 hr via NH-16 and the Chennai Outer Ring Road (ORR); leave Tada 3.5 hours before international, 2.5 hours before domestic departures.',
        'Multi-stop pickup combining Tada + Sri City SEZ + Sullurupeta on the same NH-16 corridor is included at no extra charge.',
      ],
      summary:
        'City Cabs Chennai operates a 24×7 flat-fare drop taxi between Tada (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 85 km southbound corridor spans the AP-TN border, connects the Tada Falls trekking base and the adjoining Sri City Special Economic Zone to Chennai International Airport (MAA), OMR and Central/Egmore stations. Sedan is ₹3,000, SUV ₹5,200 and Tempo Traveller ₹11,500 — fully inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Telugu- and Tamil-speaking drivers.',
      checklist: [
        'Note Tada pickup landmark (town, toll plaza or falls trekking base) at booking time.',
        'Share your flight number so the driver tracks MAA arrivals in real time.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Leave 3 hr 30 min before international and 2 hr 30 min before domestic MAA departures.',
        'Request a GST invoice at booking time for corporate reimbursement.',
        'For Tada Falls day-trip add-on request a 3-hr or 6-hr waiting package upfront.',
      ],
    },
    airportSection: {
      distance: '95 km',
      duration: '1 hr 55 min – 2 hr 10 min',
      sedanFare: '3,200',
      suvFare: '5,400',
      passage:
        'Tada to Chennai International Airport (MAA) is 95 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport. Door-to-door drive time is 1 hr 55 min – 2 hr 10 min outside peak. City Cabs Chennai charges a flat ₹3,200 sedan and ₹5,400 SUV, inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Tada 3 hr 30 min before international departure (2 hr 10 min drive + 1 hr 20 min check-in / immigration).',
        domestic: 'Leave Tada 2 hr 30 min before domestic departure (1 hr 55 min drive + 35 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Sullurupeta → Gummidipoondi → Redhills → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. Fastest between 22:00 and 07:00; bypasses inner Chennai entirely.',
      faqs: [
        {
          question: 'How much does a Tada to Chennai Airport taxi cost?',
          answer:
            'Tada to MAA airport is ₹3,200 for a sedan (Swift Dzire, Etios) and ₹5,400 for an SUV (Innova Crysta, Ertiga) — inclusive of NH-16 toll, AP-TN inter-state permit, GST, driver bata and terminal parking. No surge pricing; the fare is fixed at booking.',
        },
        {
          question: 'How long does the Tada to MAA drive take?',
          answer:
            '1 hr 55 min – 2 hr 10 min outside rush hour via NH-16 and the Chennai Outer Ring Road (ORR). Pre-dawn (04:00–06:00) drives often finish in 1 hr 45 min. Add 30–45 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal does the driver drop at for international flights from Tada?',
          answer:
            'Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India and Malaysia Airlines. Share your PNR at booking and the driver drops directly at the T4 kerbside — no terminal-swap detour.',
        },
        {
          question: 'Is the AP-TN border permit included in the Tada airport fare?',
          answer:
            'Yes. AP-TN inter-state e-permit is pre-arranged and included in the quoted ₹3,200 sedan / ₹5,400 SUV airport fare. Typical border crossing at the Tada-Gummidipoondi checkpost clears in under 5 minutes.',
        },
        {
          question: 'Can I combine a Tada Falls stop before airport drop?',
          answer:
            'Yes on daytime departures. Add ₹800 for a 3-hour waiting package covering the Tada Falls (Ubbalamadugu Falls) trek before the airport drop. Ensure total buffer allows 3 hr 30 min before an international departure or 2 hr 30 min before a domestic departure.',
        },
      ],
    },
    nearbyCoverage: [
      {
        name: 'Sri City',
        wikipedia: 'https://en.wikipedia.org/wiki/Sri_City',
        wikidata: 'https://www.wikidata.org/wiki/Q7585107',
        distanceToChennai: '100 km',
        distanceToMAA: '110 km',
        driveToMAA: '2 hr 10 min',
        sedanFareToChennai: '3,000',
        sedanFareToMAA: '3,200',
        passage:
          'Sri City is a multi-product Special Economic Zone adjoining Tada, home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax and Krea University. City Cabs Chennai serves Sri City at ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport, inclusive of NH-16 toll, AP-TN permit and GST. Every SEZ gate, Krea University, IIIT Sri City and IFMR are covered pickup zones at the same flat rate.',
      },
      {
        name: 'Sullurupeta',
        wikipedia: 'https://en.wikipedia.org/wiki/Sullurpeta',
        wikidata: 'https://www.wikidata.org/wiki/Q3528006',
        distanceToChennai: '80 km',
        distanceToMAA: '90 km',
        driveToMAA: '1 hr 55 min',
        sedanFareToChennai: '2,600',
        sedanFareToMAA: '2,900',
        passage:
          'Sullurupeta lies 5 km south of Tada on NH-16 and is the nearest broad-gauge railway station for Tada and Sri City passengers. City Cabs Chennai serves Sullurupeta at ₹2,600 sedan to any Chennai drop and ₹2,900 sedan to MAA airport, inclusive of NH-16 toll and GST. Sullurupeta railway station, bus stand, Pulicat Lake viewpoint and the ISRO SHAR access road (Sriharikota) are covered pickup zones.',
      },
    ],
  },
};

export const reverseRouteSlugs = Object.keys(reverseRouteMap);
