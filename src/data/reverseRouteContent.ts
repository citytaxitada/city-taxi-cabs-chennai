// Reverse-direction route content (origin → Chennai).
// Mirrors routeContent.ts but for inbound trips from satellite cities INTO Chennai.
// Each entry produces a /{origin}-to-chennai-taxi page with unique 700+ word content,
// reciprocally cross-linked with the forward /chennai-to-{origin}-taxi page.

import type {
  KnowledgeAccommodation,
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
  /** Verified accommodation + industrial-visitor transportation layer. */
  accommodation?: KnowledgeAccommodation;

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
    distance: '90 km',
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
      'Booking a Sri City to Chennai taxi is the most convenient way to travel between the Sri City SEZ (Tirupati district, Andhra Pradesh) and Chennai city or Chennai International Airport (MAA). The 90 km drive via NH-16 (the Chennai-Kolkata Highway) takes about 2 hours outside rush hour and 2.5 hours during peak traffic. Our drivers know every gate of the Sri City Special Economic Zone — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax, Kobelco, Cadbury, Mondelez, Isuzu — and the Krea University, IIIT Sri City, IFMR, Chinmaya Vidyalaya and Accord School campuses, and offer door-to-door pickup from your factory, hostel, guest house or campus block. Common drop points in Chennai include MAA airport (Terminal 1 and Terminal 4 domestic, Terminal 2 international), T-Nagar, OMR / Sholinganallur IT corridor, Anna Nagar, Egmore and Central railway stations, Kilambakkam bus terminal and the Krea admin office at Alwarpet. The fare is fully transparent: ₹3,000 for a sedan (Swift Dzire, Etios, Ciaz), ₹4,500 for an SUV (Ertiga, Innova), ₹5,500 for an Innova Crysta and ₹10,500 for a Tempo Traveller — all inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Cash, UPI, credit card and corporate invoicing accepted. Same all-inclusive flat rate applies regardless of pickup gate within the Sri City SEZ.',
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
          'Sri City to Chennai sedan (Swift Dzire, Etios) is ₹3,000 and SUV (Ertiga, Innova) is ₹4,500, Innova Crysta ₹5,500 — all fully inclusive of toll, GST and driver bata. Tempo Traveller for groups is ₹10,500. Same flat fare from any Sri City SEZ gate or Krea University.',
      },
      {
        question: 'Can I get pickup from Krea University?',
        answer:
          'Yes. Door-to-door pickup from Krea University academic blocks, hostels and faculty quarters is included in the fare. Drivers know the campus layout and will pick up at the exact block you specify. Popular for end-of-semester airport drops to MAA.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Sri City to MAA terminal drop is included in the ₹3,000 sedan / ₹4,500 SUV fare. Drivers are familiar with both Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International). For international departures we recommend leaving Sri City at least 4 hours before flight time.',
      },
      {
        question: 'Is the same flat fare available from all Sri City SEZ factory gates?',
        answer:
          'Yes. The ₹3,000 sedan / ₹4,500 SUV flat fare applies whether pickup is from Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax, Kobelco, Mondelez, Isuzu, Krea University, IIIT Sri City, IFMR or any other Sri City SEZ address — no per-gate surcharge.',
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
      'Sri City to Chennai taxi is a 90 km, 2-hour flat-fare drop via NH-16. Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500 — inclusive of toll, GST and driver bata. Door-to-door from any Sri City SEZ gate (Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg’s, Panasonic, Havells) and Krea University; MAA airport terminal drop included 24×7.',
    dateModified: '2026-07-22',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '90 km via NH-16' },
        { label: 'Drive time', value: '1 hr 55 min – 2 hr 15 min' },
        { label: 'Sedan (flat)', value: '₹3,000' },
        { label: 'SUV (flat)', value: '₹5,500' },
        { label: 'Tempo Traveller', value: '₹11,500' },
        { label: 'MAA airport', value: 'T1 / T2 / T4 all served' },
        { label: 'Toll (NH-16)', value: '₹140–180 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked · AP-TN permit included' },
      ],
      keyTakeaways: [
        'Flat ₹3,000 sedan / ₹4,500 SUV from any Sri City SEZ gate — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax — or Krea University to any Chennai drop point.',
        'MAA airport drop takes 2 hr – 2 hr 15 min via NH-16 and the Chennai Outer Ring Road (ORR); leave Sri City 4 hours before international, 3 hours before domestic departures.',
        'Krea University Sri City campus pickups connect directly with the Krea admin office at Alwarpet, Chennai — same flat fare, no per-address surcharge.',
        'IIIT Sri City, IFMR, Chinmaya Vidyalaya and Accord School are supported campus pickup zones at the standard flat corridor rate.',
        'GST-compliant tax invoices for corporate booking accepted by all major Sri City SEZ tenants and Krea University finance office.',
      ],
      summary:
        'City Cabs Chennai operates a 24×7 flat-fare drop taxi between Sri City (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 90 km corridor connects the Sri City Special Economic Zone — home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax — and Krea University to Chennai International Airport (MAA), OMR, T-Nagar and Central/Egmore stations. Sedan is ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500, fully inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata.',
      checklist: [
        'Note SEZ gate number, company name and pickup landmark (or Krea block) before booking.',
        'Share your flight number — flight monitoring is available for applicable pre-booked airport bookings.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Leave 4 hours before international and 3 hours before domestic MAA departures.',
        'Request a GST invoice at booking time for corporate reimbursement.',
        'AP-TN inter-state e-permit is pre-arranged — no border delay.',
      ],
    },
    airportSection: {
      distance: '90 km',
      duration: '2 hr – 2 hr 15 min',
      sedanFare: '3,000',
      suvFare: '4,500',
      passage:
        'Sri City to Chennai International Airport (MAA) is 90 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport. Door-to-door drive time is 2 hr – 2 hr 15 min outside peak. City Cabs Chennai charges a flat ₹3,000 sedan, ₹4,500 SUV and ₹5,500 Innova Crysta, inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Flight monitoring is available for applicable pre-booked airport bookings covering Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },
        { terminal: 'Terminal 2 (T2)', use: 'International departures and arrivals (Anna International Terminal)' },
        { terminal: 'Terminal 4 (T4)', use: 'Domestic departures and arrivals' },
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
            'Sri City to MAA airport is ₹3,000 for a sedan (Swift Dzire, Etios), ₹4,500 for an SUV (Ertiga, Innova) and ₹5,500 for an Innova Crysta — inclusive of NH-16 toll, AP-TN inter-state permit, GST, driver bata and terminal parking. No surge pricing; the fare is fixed at booking.',
        },
        {
          question: 'How long does the Sri City to MAA drive take?',
          answer:
            '2 hr – 2 hr 15 min outside rush hour via NH-16 and the Chennai Outer Ring Road (ORR). Pre-dawn (04:00–06:00) drives often finish in 1 hr 50 min. Add 30–60 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal does the driver drop at for international flights from Sri City?',
          answer:
            'Terminal 2 (T2), the Anna International Terminal, handles international departures and arrivals; Terminal 1 and Terminal 4 handle domestic flights. Share your PNR at booking and the driver drops at the correct terminal with no terminal-swap detour.',
        },
        {
          question: 'Is the airport fare the same from Krea University and every Sri City SEZ gate?',
          answer:
            'Yes. The ₹3,000 sedan / ₹4,500 SUV airport fare applies uniformly from Krea University, IIIT Sri City, IFMR, and any SEZ tenant address including Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star or Thermax — no per-gate surcharge.',
        },
        {
          question: 'Do you track my incoming flight for Sri City airport pickup?',
          answer:
            'Yes. Share your flight number at booking and flight monitoring is applied to the booking. Pickup time is revised for known delays with no extra waiting charge. Name-board meet-and-greet is included at the current airport pickup point.',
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
          'Sullurupeta is a Tirupati-district town on NH-16, 25 km south of Sri City and the nearest railway station for Sri City SEZ passengers. City Cabs Chennai serves Sullurupeta at ₹3,200 sedan to any Chennai drop and ₹3,500 sedan to MAA airport, inclusive of NH-16 toll, AP-TN permit and GST. Sullurupeta railway station, bus stand and the ISRO SHAR access road (Sriharikota) are covered pickup zones.',
      },
    ],
    // ---- Knowledge Asset Engineering v3.0/v3.1 — Sri City flagship pack ----
    knowledgeSections: [
      {
        id: 'what-is-sri-city',
        heading: 'What is Sri City and who travels from it to Chennai?',
        answer:
          'Sri City is a gated multi-product SEZ in Tirupati district, Andhra Pradesh, 90 km north of Chennai on NH-16. Its daily Chennai traffic is SEZ employees, vendor and audit visitors, executives flying from MAA, and Krea, IIIT and IFMR students and faculty.',
        facts: [
          { label: 'Location', value: 'Tirupati district, Andhra Pradesh' },
          { label: 'Distance to Chennai', value: '90 km via NH-16' },
          { label: 'Distance to MAA', value: '90 km via NH-16 + ORR' },
          { label: 'Corridor fare', value: '₹3,000 sedan · ₹4,500 SUV · flat' },
        ],
        details: [
          'Manufacturing tenants include Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star and Thermax.',
          'Education tenants include Krea University, IFMR, IIIT Sri City Chittoor, Chinmaya Vidyalaya and Accord School.',
          'Sri City is gated: visitor vehicles need a gate pass, arranged in advance from the driver and vehicle details.',
        ],
      },
      {
        id: 'what-is-included',
        heading: 'What is included in the Sri City to Chennai fare?',
        answer:
          'The flat ₹3,000 sedan and ₹4,500 SUV corridor fare includes NH-16 toll, the AP-TN inter-state permit, GST and driver bata. Nothing is added at the border or at the drop point, and no surge applies at any hour.',
        facts: [
          { label: 'Toll (NH-16)', value: '₹140–180 · included' },
          { label: 'AP-TN permit', value: 'Included as e-permit' },
          { label: 'Night surcharge', value: '₹250 flat, 22:00–06:00' },
          { label: 'Gate surcharge', value: 'None — uniform across all SEZ gates' },
        ],
      },
      {
        id: 'when-to-leave',
        heading: 'When should you leave Sri City for a Chennai flight?',
        answer:
          'Leave 4 hours before an international departure and 3 hours before a domestic one. Pre-dawn runs between 04:00 and 06:00 reach MAA in about 1 hr 50 min; the same trip after 08:30 routinely exceeds 2 hr 45 min at the Madhavaram entry.',
        facts: [
          { label: 'Fastest window', value: '04:00–06:00 · ~1 hr 50 min' },
          { label: 'Slowest window', value: '08:30–10:30 · 2 hr 45 min+' },
          { label: 'Terminal for international', value: 'T2' },
          { label: 'Terminal for domestic', value: 'T1 / T4' },
        ],
      },
      {
        id: 'sez-gate-access',
        heading: 'How does taxi pickup work inside the gated Sri City SEZ?',
        answer:
          'Sri City controls vehicle entry at Gate-1, Gate-2 and Gate-3. City Cabs Chennai shares driver name, licence and vehicle number with the host company before arrival so the gate pass is ready; the same flat fare applies from every gate and campus block.',
        details: [
          'Gate-1 serves Kimberly-Clark, Daikin, Kobelco, Cadbury and Mondelez.',
          'Gate-2 serves Krea University, Isuzu, PepsiCo and Kellogg’s.',
          'Gate-3 serves LG Electronics, Panasonic, Havells, Blue Star and Thermax.',
          'At 06:00, 14:00 and 22:00 shift change, drivers stage outside the gate and call the passenger in.',
        ],
      },
      {
        id: 'education-travel',
        heading: 'How do Krea, IIIT and IFMR travellers use this corridor?',
        answer:
          'Krea University, IFMR and IIIT Sri City generate semester-start, convocation and internship travel to MAA, Chennai Central and Egmore. Krea’s administrative office at Alwarpet, Chennai is a regular same-fare drop for campus staff.',
        facts: [
          { label: 'Krea HO', value: 'Alwarpet, Chennai' },
          { label: 'IIIT Sri City', value: 'Institute of National Importance' },
          { label: 'Schools', value: 'Chinmaya Vidyalaya · Accord School' },
        ],
      },
      {
        id: 'border-crossing',
        heading: 'What happens at the AP-TN border on this route?',
        answer:
          'The Andhra Pradesh–Tamil Nadu border is crossed at Tada on NH-16. With the pre-arranged e-permit the check clears in under five minutes, and the permit cost is already inside the flat fare — no cash is collected at the checkpost.',
      },
      {
        id: 'port-connectivity',
        heading: 'Which ports does the Sri City corridor serve?',
        answer:
          'Krishnapatnam Port in Nellore district lies about 100 km north of Sri City, and Kattupalli Port near Ennore about 80 km south. Both are served as point-to-point trips with waiting, using the same NH-16 corridor fleet.',
      },
      {
        id: 'alternate-airport',
        heading: 'Should you use Chennai MAA or Tirupati (Renigunta) airport?',
        answer:
          'MAA is the default: it is 110 km away with full international connectivity. Tirupati (Renigunta) is about 120 km north-west and useful only for domestic connections to Hyderabad, Bengaluru or Delhi when the schedule suits.',
      },
    ],
    comparisons: [
      {
        id: 'compare-modes',
        heading: 'Taxi vs train vs bus from Sri City to Chennai',
        columns: ['Mode', 'Door-to-door time', 'Cost', 'Luggage', 'Best for'],
        rows: [
          ['Taxi (sedan)', '2 hr – 2 hr 15 min', '₹3,000 flat', 'Unlimited within boot', 'Airport runs, corporate visits, families'],
          ['Train via Sullurupeta', '3 hr 30 min+ with transfers', '₹60–350', 'Carry-on only', 'Solo budget travel in daylight'],
          ['APSRTC / TNSTC bus', '3 hr – 3 hr 45 min', '₹180–400', 'Limited', 'Budget travel between town centres'],
          ['Own car', '2 hr – 2 hr 15 min', 'Fuel + toll + parking', 'Unlimited', 'Local trips without Chennai parking worries'],
        ],
        verdict:
          'For any airport connection, corporate visit or family trip the taxi wins on total door-to-door time because Sri City has no railway station of its own — the nearest is Sullurupeta, 25 km away.',
      },
      {
        id: 'compare-vehicles',
        heading: 'Which vehicle should you book?',
        columns: ['Vehicle', 'Seats', 'Luggage', 'Corridor fare', 'Best for'],
        rows: [
          ['Sedan (Dzire, Etios, Ciaz)', '4', '2 large + 2 cabin', '₹3,000', 'Solo executives and couples'],
          ['SUV (Innova Crysta, Ertiga)', '6–7', '4 large', '₹5,500', 'Families, elderly passengers, heavy luggage'],
          ['Tempo Traveller', '12', '12 bags', '₹11,500', 'Vendor delegations and shift batches'],
        ],
        verdict:
          'A sedan covers most SEZ business travel. Move to an SUV for 5+ passengers or international luggage, and to the Tempo Traveller for delegations and campus groups.',
      },
      {
        id: 'compare-airports',
        heading: 'MAA vs Tirupati (Renigunta) from Sri City',
        columns: ['Airport', 'Distance', 'Drive time', 'Network', 'Verdict'],
        rows: [
          ['Chennai MAA', '110 km', '2 hr – 2 hr 15 min', 'Full domestic + international', 'Default for all long-haul travel'],
          ['Tirupati (Renigunta) TIR', '120 km', '2 hr 15 min – 2 hr 30 min', 'Mostly domestic metros', 'Use only when the schedule clearly suits'],
        ],
        verdict:
          'Choose MAA unless a domestic Renigunta flight saves more than an hour end-to-end.',
      },
      {
        id: 'compare-terminal',
        heading: 'Which MAA terminal applies to your flight?',
        columns: ['Terminal', 'Use', 'Leave Sri City'],
        rows: [
          ['Terminal 1 (T1)', 'Domestic departures', '3 hours before departure'],
          ['Terminal 2 (T2)', 'International departures and arrivals (Anna International Terminal)', 'Share the flight number; monitoring on applicable pre-booked trips'],
          ['Terminal 4 (T4)', 'Domestic departures and arrivals', '4 hours before departure'],
        ],
        verdict:
          'Share the PNR at booking so the driver goes to the correct terminal with no terminal-swap detour.',
      },
    ],
    industrialEcosystem: [
      {
        zone: 'Sri City SEZ Gate-1',
        occupants: 'Kimberly-Clark, Daikin, Kobelco, Cadbury, Mondelez',
        travelReason: 'Plant management, buyer audits and expatriate engineer airport runs',
        bestPickupPoint: 'Gate-1 visitor bay, outside the security barrier',
        congestion: 'Heavy at 06:00 and 14:00 shift change',
      },
      {
        zone: 'Sri City SEZ Gate-2',
        occupants: 'PepsiCo, Kellogg’s, Isuzu, Krea University access road',
        travelReason: 'FMCG supply-chain visits, campus travel and semester airport drops',
        bestPickupPoint: 'Gate-2 reception forecourt',
        congestion: 'Peaks at semester start and convocation weekends',
      },
      {
        zone: 'Sri City SEZ Gate-3',
        occupants: 'LG Electronics, Panasonic, Havells, Blue Star, Thermax',
        travelReason: 'Engineering and service teams commuting to Chennai head offices',
        bestPickupPoint: 'Gate-3 truck-lane visitor parking',
        congestion: 'Freight queues on weekday mornings — allow 10 extra minutes',
      },
      {
        zone: 'Krea University and IFMR campus',
        occupants: 'Students, faculty, visiting scholars, admin staff',
        travelReason: 'MAA airport drops, Chennai Central rail transfers and Alwarpet head-office travel',
        bestPickupPoint: 'Academic block porch or hostel gate as specified',
      },
      {
        zone: 'IIIT Sri City Chittoor',
        occupants: 'Engineering students, faculty and recruiter panels',
        travelReason: 'Placement season travel, internships and parent visits',
        bestPickupPoint: 'IIIT main gate',
      },
      {
        zone: 'Tada township and toll plaza',
        occupants: 'Contract workforce, logistics operators, trekking visitors',
        travelReason: 'Shift travel and weekend trips to Tada Falls',
        bestPickupPoint: 'Tada bus stand or toll plaza service road',
      },
      {
        zone: 'Sullurupeta station and bus stand',
        occupants: 'SEZ staff arriving by rail, ISRO SHAR travellers',
        travelReason: 'First-mile and last-mile connection to Sri City and Chennai',
        bestPickupPoint: 'Station forecourt',
      },
    ],
    landmarkIntel: [
      {
        name: 'Sri City SEZ',
        wikipedia: 'https://en.wikipedia.org/wiki/Sri_City',
        whatItIs: 'A gated multi-product Special Economic Zone in Tirupati district hosting more than 200 manufacturing and services companies.',
        whyPeopleTravel: 'Daily employee, vendor, auditor and executive movement between the SEZ and Chennai city or MAA airport.',
        bestPickupPoint: 'The specified SEZ gate visitor bay, with a pre-arranged gate pass.',
        nearby: 'Tada · Sullurupeta · Naidupeta',
      },
      {
        name: 'Krea University',
        wikipedia: 'https://en.wikipedia.org/wiki/Krea_University',
        whatItIs: 'A private liberal-arts and management university inside Sri City, operating alongside IFMR.',
        whyPeopleTravel: 'Semester travel, convocation, recruiter visits and staff trips to the Krea administrative office at Alwarpet, Chennai.',
        bestPickupPoint: 'Academic block porch or hostel gate.',
      },
      {
        name: 'IIIT Sri City Chittoor',
        wikipedia: 'https://en.wikipedia.org/wiki/Indian_Institute_of_Information_Technology,_Sri_City',
        whatItIs: 'An Institute of National Importance offering computer-science and electronics programmes inside the Sri City campus.',
        whyPeopleTravel: 'Placement season, internships, conferences and parent visits routed through MAA and Chennai Central.',
        bestPickupPoint: 'IIIT main gate.',
      },
      {
        name: 'Tada Falls (Ubbalamadugu)',
        wikipedia: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
        whatItIs: 'A monsoon-season waterfall and trekking base in the Eastern Ghats foothills west of Tada.',
        whyPeopleTravel: 'Weekend trekking trips from Chennai, strongest between August and January.',
        bestPickupPoint: 'Tada bus stand or the Siddulaiah Kona approach road.',
      },
      {
        name: 'Pulicat Lake',
        wikipedia: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
        whatItIs: 'India’s second-largest brackish-water lagoon, straddling the AP-TN border east of the corridor.',
        whyPeopleTravel: 'Birdwatching between November and February, commonly added as a halt on a Chennai drop.',
        bestPickupPoint: 'Pazhaverkadu or Sullurupeta lake approach road.',
      },
    ],
    operationalEvidence: [
      { topic: 'Gate access', observation: 'SEZ security clears a pre-notified taxi in 3–5 minutes; an un-notified vehicle is turned back at the barrier, which is why driver details are shared with the host company at booking.' },
      { topic: 'Shift-change congestion', observation: 'At 06:00, 14:00 and 22:00 the gate approach roads back up for 10–15 minutes; dispatch stages vehicles before the change rather than into it.' },
      { topic: 'Pre-dawn advantage', observation: 'Departures between 04:00 and 06:00 reach MAA in about 1 hr 50 min; the same run after 08:30 routinely exceeds 2 hr 45 min.' },
      { topic: 'Border clearance', observation: 'With the e-permit already issued, the Tada AP-TN check clears in under five minutes at any hour.' },
      { topic: 'Semester peaks', observation: 'Krea and IIIT semester-start and convocation weekends triple corridor demand; vehicles are blocked three to five days ahead.' },
      { topic: 'Monsoon buffer', observation: 'Between October and December drivers add about 20 minutes for the Redhills–Manali stretch on the Chennai approach.' },
      { topic: 'Corporate billing', observation: 'Most SEZ tenants reimburse against a GST invoice in the company name, so the invoice is raised at booking rather than after the trip.' },
    ],
    operationalMetrics: [
      { metric: 'Median Sri City → MAA drive time (off-peak)', value: '2 hr 05 min', basis: 'observed' },
      { metric: 'Median Sri City → MAA drive time (pre-dawn)', value: '1 hr 50 min', basis: 'observed' },
      { metric: 'Median Tada border clearance with e-permit', value: 'under 5 minutes', basis: 'observed' },
      { metric: 'Typical SEZ gate clearance when pre-notified', value: '3–5 minutes', basis: 'observed' },
      { metric: 'Monsoon delay allowance (Oct–Dec)', value: '+20 minutes', basis: 'approximate' },
      { metric: 'Shift-change gate delay', value: '+10–15 minutes', basis: 'approximate' },
      { metric: 'Free airport waiting after landing', value: '30 minutes domestic · 60 minutes international', basis: 'observed' },
    ],
    communityTips: [
      {
        audience: 'SEZ employees and vendors',
        tips: [
          'Give the host company name and gate number at booking so the pass is ready on arrival.',
          'Avoid arriving into a 06:00, 14:00 or 22:00 shift change; book 30 minutes either side.',
          'Ask for the GST invoice in the company name at booking, not after the trip.',
        ],
      },
      {
        audience: 'Airport travellers',
        tips: [
          'Share the PNR so the driver goes straight to the correct terminal — T1 / T4 for domestic and T2 for international.',
          'For a red-eye international flight, a 02:00–03:00 departure is the most reliable slot of the day.',
          'On arrivals, share the flight number — complimentary waiting of 30 minutes (domestic) or 60 minutes (international) is tracked from actual landing.',
        ],
      },
      {
        audience: 'Krea, IFMR and IIIT travellers',
        tips: [
          'Book semester-start and convocation trips three to five days ahead.',
          'Specify the hostel or academic block; campus roads are long and unmarked at night.',
          'Group airport drops are cheaper per head in a Tempo Traveller than in three sedans.',
        ],
      },
      {
        audience: 'Families and first-time visitors',
        tips: [
          'Choose an SUV if elderly passengers or four or more suitcases are travelling.',
          'Add a Pulicat Lake halt between November and February on a daytime Chennai drop.',
          'Carry a photo ID — SEZ gate security records visitor identity.',
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: 'Sri City', relation: 'is a multi-product SEZ in', sameAs: 'https://en.wikipedia.org/wiki/Sri_City' },
        { entity: 'Tirupati district', relation: 'which is a district of' },
        { entity: 'Andhra Pradesh', relation: 'which is connected to Chennai by', sameAs: 'https://en.wikipedia.org/wiki/Andhra_Pradesh' },
        { entity: 'NH-16', relation: 'which crosses the AP-TN border at', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { entity: 'Tada', relation: 'and continues south through', sameAs: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh' },
        { entity: 'Gummidipoondi', relation: 'into', sameAs: 'https://en.wikipedia.org/wiki/Gummidipoondi' },
        { entity: 'Chennai', relation: 'and via the Outer Ring Road to', sameAs: 'https://en.wikipedia.org/wiki/Chennai' },
        { entity: 'Chennai International Airport (MAA)', relation: 'the corridor’s primary air gateway', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      knowsAbout: [
        { name: 'Sri City SEZ', sameAs: 'https://en.wikipedia.org/wiki/Sri_City' },
        { name: 'Krea University', sameAs: 'https://en.wikipedia.org/wiki/Krea_University' },
        { name: 'IIIT Sri City', sameAs: 'https://en.wikipedia.org/wiki/Indian_Institute_of_Information_Technology,_Sri_City' },
        { name: 'Chennai International Airport', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
        { name: 'Tirupati International Airport', sameAs: 'https://en.wikipedia.org/wiki/Tirupati_International_Airport' },
        { name: 'Krishnapatnam Port', sameAs: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port' },
        { name: 'Pulicat Lake', sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake' },
        { name: 'National Highway 16', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
      ],
      place: {
        name: 'Sri City',
        latitude: 13.5533,
        longitude: 80.0219,
        taluk: 'Tada mandal',
        district: 'Tirupati district',
        state: 'Andhra Pradesh',
        wikipedia: 'https://en.wikipedia.org/wiki/Sri_City',
        wikidata: 'https://www.wikidata.org/wiki/Q7586094',
      },
    },
    entityDefinitions: [
      {
        term: 'Sri City',
        alsoKnownAs: ['Sri City SEZ', 'Sricity'],
        definition:
          'Sri City is a gated multi-product Special Economic Zone in Tirupati district, Andhra Pradesh, on NH-16 about 90 km north of Chennai, hosting manufacturing tenants such as Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star and Thermax alongside Krea University, IFMR and IIIT Sri City.',
        sameAs: 'https://en.wikipedia.org/wiki/Sri_City',
      },
      {
        term: 'Krea University',
        definition:
          'Krea University is a private liberal-arts and management university inside Sri City, operating with IFMR, and maintaining its administrative office at Alwarpet in Chennai.',
        sameAs: 'https://en.wikipedia.org/wiki/Krea_University',
      },
      {
        term: 'IIIT Sri City',
        alsoKnownAs: ['Indian Institute of Information Technology Sri City', 'IIIT Sri City Chittoor'],
        definition:
          'IIIT Sri City Chittoor is an Institute of National Importance located inside the Sri City campus, offering computer-science and electronics engineering programmes.',
        sameAs: 'https://en.wikipedia.org/wiki/Indian_Institute_of_Information_Technology,_Sri_City',
      },
      {
        term: 'NH-16',
        alsoKnownAs: ['Chennai–Kolkata Highway', 'old NH-5'],
        definition:
          'NH-16 is the national highway running north from Chennai through Gummidipoondi, Tada, Sri City and Sullurupeta. It is the sole primary road corridor between Sri City and Chennai.',
        sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)',
      },
      {
        term: 'MAA',
        alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],
        definition:
          'MAA is the IATA code for Chennai International Airport, run by the Airports Authority of India and the primary long-haul gateway for the Sri City cluster: Terminal 1 and Terminal 4 for domestic flights, Terminal 2 (Anna International Terminal) for international flights.',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
      },
      {
        term: 'Tirupati (Renigunta) International Airport',
        alsoKnownAs: ['TIR', 'Renigunta airport'],
        definition:
          'Tirupati International Airport at Renigunta is the alternate air gateway for the Sri City corridor, about 120 km north-west, serving mainly domestic metro routes.',
        sameAs: 'https://en.wikipedia.org/wiki/Tirupati_International_Airport',
      },
      {
        term: 'AP-TN inter-state permit',
        definition:
          'An inter-state permit is the statutory road authorisation required before a commercial taxi may carry passengers from Andhra Pradesh into Tamil Nadu. It is carried electronically and its cost sits inside the Sri City flat fare, so the Tada check is a scan of a few minutes.',
      },
      {
        term: 'Krishnapatnam Port',
        definition:
          'Krishnapatnam Port is a deep-water port in Nellore district about 100 km north of Sri City, serving the southern Andhra industrial belt.',
        sameAs: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port',
      },
    ],
    decisionTrees: [
      {
        id: 'tree-airport',
        persona: 'Catching a flight at MAA',
        branches: [
          { condition: 'your flight is international', recommendation: 'leave Sri City 4 hours before departure and book to Terminal 2 (International).' },
          { condition: 'your flight is domestic', recommendation: 'leave 3 hours ahead and book to Terminal 1 or Terminal 4 (Domestic).' },
          { condition: 'you land at MAA and need a return', recommendation: 'share the flight number — complimentary waiting of 30 minutes (domestic) or 60 minutes (international) is tracked from actual landing at your arrival terminal.' },
          { condition: 'your flight is a domestic metro hop', recommendation: 'compare Tirupati (Renigunta) before defaulting to MAA.' },
        ],
      },
      {
        id: 'tree-sez-employee',
        persona: 'Sri City SEZ employee',
        branches: [
          { condition: 'you travel at 06:00, 14:00 or 22:00 shift change', recommendation: 'book 30 minutes either side of the change to avoid gate queues.' },
          { condition: 'you commute regularly to Chennai or OMR', recommendation: 'take a monthly commute contract instead of per-trip bookings.' },
          { condition: 'you travel between 22:00 and 06:00', recommendation: 'budget the flat ₹250 night surcharge; the corridor is fastest in this window.' },
        ],
      },
      {
        id: 'tree-vendor',
        persona: 'Vendor, auditor or supplier visiting the SEZ',
        branches: [
          { condition: 'you are entering the SEZ', recommendation: 'give the host company name and gate number at booking so the gate pass is ready.' },
          { condition: 'you have meetings at more than one gate', recommendation: 'book a round trip with waiting rather than separate drops.' },
          { condition: 'you need reimbursement', recommendation: 'request the GST invoice at booking in the company name.' },
        ],
        fallback: 'For a single half-day plant visit, a sedan round trip with waiting is the cheapest reliable option.',
      },
      {
        id: 'tree-executive',
        persona: 'Executive or expatriate manager',
        branches: [
          { condition: 'you arrive at MAA and go straight to the plant', recommendation: 'book meet-and-greet at T2 with the gate pass pre-arranged for the same vehicle.' },
          { condition: 'you need the vehicle all day', recommendation: 'take a day-hire package rather than multiple point-to-point trips.' },
          { condition: 'you are travelling with a delegation', recommendation: 'the 12-seat Tempo Traveller keeps the group together through gate security.' },
        ],
      },
      {
        id: 'tree-campus',
        persona: 'Krea, IFMR or IIIT student, parent or faculty',
        branches: [
          { condition: 'you travel at semester start or convocation', recommendation: 'book three to five days ahead — corridor demand triples.' },
          { condition: 'you are heading to the Krea Alwarpet office', recommendation: 'the same flat corridor fare applies; no per-address surcharge.' },
          { condition: 'you are a group of four or more', recommendation: 'a Tempo Traveller is cheaper per head than separate sedans.' },
        ],
      },
      {
        id: 'tree-logistics',
        persona: 'Port and logistics visitor',
        branches: [
          { condition: 'you are visiting Krishnapatnam Port', recommendation: 'plan a north NH-16 run of about 100 km with waiting built into the booking.' },
          { condition: 'you are visiting Kattupalli Port', recommendation: 'route south via Gummidipoondi, Ponneri and Minjur.' },
          { condition: 'you need port plus a Chennai city meeting the same day', recommendation: 'book a full-day hire rather than two one-way drops.' },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: 'Each Sri City SEZ gate or company has a different taxi fare.',
        correction:
          'The corridor fare is uniform. ₹3,000 sedan and ₹4,500 SUV apply from any gate, tenant address or campus block, with no per-gate surcharge.',
        evidenceRef: 'fp-sricity-gate-uniform-fare',
      },
      {
        misconception: 'A taxi can drive straight into the Sri City SEZ without notice.',
        correction:
          'Sri City is gated. Visitor vehicles need a pass, so driver and vehicle details are shared with the host company before arrival; a pre-notified taxi clears security in three to five minutes.',
        evidenceRef: 'fp-sez-gate-pass',
      },
      {
        misconception: 'Inter-state permit charges are collected in cash at the Tada border.',
        correction:
          'The AP-TN permit is pre-arranged as an e-permit and already included in the flat fare. Nothing is collected at the checkpost, and clearance takes under five minutes.',
        evidenceRef: 'fp-border-clearance',
      },
      {
        misconception: 'Sri City has its own railway station.',
        correction:
          'It does not. The nearest station is Sullurupeta, 25 km north on the Chennai–Vijayawada trunk line, which is why door-to-door road transfer dominates corridor travel.',
        evidenceRef: 'sullurupeta-station',
      },
      {
        misconception: 'App-based cabs reliably serve Sri City pickups for Chennai drops.',
        correction:
          'They do not. Corridor demand is served by pre-booked outstation operators holding inter-state permits and SEZ gate clearance.',
        evidenceRef: 'fp-app-cab-gap',
      },
      {
        misconception: 'Tirupati (Renigunta) is always the closer airport for Sri City.',
        correction:
          'MAA at 110 km is nearer than Renigunta at about 120 km, and carries the full international network. Renigunta is an alternative only for certain domestic connections.',
        evidenceRef: 'renigunta-airport',
      },
    ],
    travelTimeline: [
      { period: '02:00–04:00', scale: 'hour', pattern: 'Empty highway and empty ORR; the most reliable slot of the day.', advice: 'Best for red-eye international departures from T4.' },
      { period: '04:00–06:00', scale: 'hour', pattern: 'Clear NH-16 run reaching MAA in about 1 hr 50 min.', advice: 'Best window for early morning flights.' },
      { period: '06:00–07:00', scale: 'hour', pattern: 'SEZ first-shift gate change; approach roads back up 10–15 minutes.', advice: 'Book 30 minutes either side of the change.' },
      { period: '08:30–10:30', scale: 'hour', pattern: 'Madhavaram, Manali and Tondiarpet congestion at the Chennai entry.', advice: 'Add 30–45 minutes to every estimate.' },
      { period: '10:30–16:00', scale: 'hour', pattern: 'Steady highway traffic and predictable timing.', advice: 'Good window for plant visits and audits.' },
      { period: '17:00–20:00', scale: 'hour', pattern: 'Chennai evening peak plus second-shift change at the SEZ.', advice: 'Avoid for airport departures; leave earlier or after 21:00.' },
      { period: '22:00–02:00', scale: 'hour', pattern: 'Free-flowing highway; flat ₹250 night surcharge applies.', advice: 'Ideal for night-shift travel and red-eye flights.' },
      { period: 'October–December', scale: 'season', pattern: 'North-east monsoon waterlogging on the Redhills–Manali stretch.', advice: 'Add a 20-minute buffer to every estimate.' },
      { period: 'August–January', scale: 'season', pattern: 'Tada Falls trekking season; weekend demand towards Siddulaiah Kona.', advice: 'Book weekend round trips two days ahead.' },
      { period: 'Semester start and convocation', scale: 'season', pattern: 'Krea, IFMR and IIIT travel triples corridor demand.', advice: 'Block vehicles three to five days in advance.' },
      { period: 'Sankranti / Pongal week', scale: 'season', pattern: 'Heavy AP-bound outbound travel; vehicle availability tightens.', advice: 'Book both legs together.' },
    ],
    travelPurposes: [
      { purpose: 'Airport connections', who: 'SEZ executives, expatriate managers, campus travellers and NRI families', typicalTrip: 'Sri City → MAA Terminal 1 / 4 (domestic) or Terminal 2 (international), ₹3,000 sedan, 2 hr – 2 hr 15 min' },
      { purpose: 'Industrial and shift travel', who: 'Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star and Thermax employees', typicalTrip: 'SEZ gate → Chennai city or OMR, GST-invoiced, shift-timed' },
      { purpose: 'Vendor and audit visits', who: 'Suppliers, buyers, quality auditors and certification bodies', typicalTrip: 'Chennai → SEZ gate round trip with 3–4 hours waiting' },
      { purpose: 'Executive and delegation travel', who: 'Head-office leadership and overseas delegations', typicalTrip: 'MAA meet-and-greet → SEZ gate, day-hire vehicle retained' },
      { purpose: 'Education travel', who: 'Krea, IFMR, IIIT Sri City, Chinmaya Vidyalaya and Accord School communities', typicalTrip: 'Campus → MAA or Chennai Central; Krea campus → Alwarpet head office' },
      { purpose: 'Port and logistics travel', who: 'Krishnapatnam and Kattupalli port staff, shipping agents and surveyors', typicalTrip: 'Sri City → port with waiting, same-day return' },
      { purpose: 'Hotel and visitor travel', who: 'Business visitors staying in Chennai or corridor hotels', typicalTrip: 'Chennai hotel → SEZ gate, morning out and evening back' },
      { purpose: 'Leisure and family travel', who: 'Corridor families, Tada Falls trekkers and Pulicat birdwatchers', typicalTrip: 'SUV round trip with a halt en route' },
    ],
    intentMatrix: [
      { intent: 'Fare', sampleQuery: 'Sri City to Chennai taxi fare', coveredBy: 'What is included in the fare · Quick facts', covered: true },
      { intent: 'Travel time', sampleQuery: 'How long from Sri City to Chennai', coveredBy: 'When should you leave · Transportation timeline', covered: true },
      { intent: 'Airport', sampleQuery: 'Sri City to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },
      { intent: 'Gate access', sampleQuery: 'Can a cab enter Sri City SEZ', coveredBy: 'SEZ gate access · Misconception correction', covered: true },
      { intent: 'Corporate billing', sampleQuery: 'GST invoice taxi Sri City to Chennai', coveredBy: 'Vendor decision tree · Trust policies', covered: true },
      { intent: 'Tourism', sampleQuery: 'Tada Falls or Pulicat Lake trip from Sri City', coveredBy: 'Landmark intelligence · Travel purposes', covered: true },

      { intent: 'Campus travel', sampleQuery: 'Krea University to Chennai airport cab', coveredBy: 'Education travel · Campus decision tree', covered: true },
      { intent: 'Alternate airport', sampleQuery: 'Sri City to Tirupati Renigunta airport taxi', coveredBy: 'MAA vs Renigunta comparison', covered: true },
      { intent: 'Mode comparison', sampleQuery: 'Sri City to Chennai train or taxi', coveredBy: 'Taxi vs train vs bus comparison', covered: true },
      { intent: 'Night travel', sampleQuery: 'Late night cab Sri City to Chennai', coveredBy: 'Timeline · Night surcharge in fare breakdown', covered: true },
      { intent: 'Border rules', sampleQuery: 'AP to TN taxi permit charges', coveredBy: 'What happens at the AP-TN border', covered: true },
      { intent: 'Port access', sampleQuery: 'Sri City to Krishnapatnam port taxi', coveredBy: 'Port connectivity · Logistics decision tree', covered: true },
      { intent: 'Nearby towns', sampleQuery: 'Tada / Sullurupeta to Chennai cab', coveredBy: 'Nearby coverage', covered: true },
    ],
    travellerChain: {
      visitor: 'SEZ employees, vendors and auditors, executives and delegations, Krea/IFMR/IIIT communities, port and logistics staff, corridor families',
      purpose: 'Shift travel, airport connection, plant audits, executive visits, education, port access and leisure',
      destination: 'Chennai city, MAA airport terminals, OMR IT corridor, Central and Egmore stations, Alwarpet (Krea head office), Kattupalli and Krishnapatnam ports',
      vehicle: 'Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)',
      travelTime: '2 hr – 2 hr 15 min for 90 km via NH-16',
      route: 'Sri City → Tada (AP-TN border) → Sullurupeta bypass → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',
      nearbyEntities: ['Tada', 'Sullurupeta', 'Naidupeta', 'Sriharikota', 'Pulicat Lake', 'Gummidipoondi', 'Krishnapatnam Port'],
      relatedPages: [
        { label: 'Chennai to Sri City taxi', href: '/chennai-to-sricity-taxi' },
        { label: 'Tada to Chennai taxi', href: '/tada-to-chennai-taxi' },
        { label: 'Sullurupeta to Chennai taxi', href: '/sullurupeta-to-chennai-taxi' },
        { label: 'Gummidipoondi to Chennai taxi', href: '/gummidipoondi-to-chennai-taxi' },
        { label: 'Nellore to Chennai taxi', href: '/nellore-to-chennai-taxi' },
        { label: 'Chennai airport transfers', href: '/chennai-airport-taxi' },
      ],
    },
    evidenceRefs: [
      'sri-city-sez',
      'krea-university',
      'krea-chennai-office',
      'iiit-sri-city',
      'nh16-corridor',
      'ap-tn-border-tada',
      'chennai-orr',
      'maa-iata',
      'maa-terminals',
      'renigunta-airport',
      'sullurupeta-station',
      'sullurupeta-place',
      'krishnapatnam-port',
      'kattupalli-port',
      'pulicat-lake',
      'apsrtc-services',
      'fp-flat-fare',
      'fp-sricity-gate-uniform-fare',
      'fp-sez-gate-pass',
      'fp-sricity-shift-peak',
      'fp-night-surcharge',
      'fp-airport-waiting',
      'fp-border-clearance',
      'fp-app-cab-gap',
      'fp-monsoon-buffer',
      'fp-gst-invoice',
      'fp-driver-verification',
    ],
    knowledgeVersion: {
      assetVersion: '3.1',
      knowledgePack: 'KP-2026-08',
      packs: { airport: 'A5', industrial: 'I2', corporate: 'C2', railway: 'R2', port: 'PT1', tourism: 'TR1' },
    },
    knowledgeGaps: [
      { question: 'What is the current visitor gate-pass turnaround time at each Sri City gate?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending SEZ confirmation' },
      { question: 'Are EV charging points available inside Sri City for corridor vehicles?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — corridor survey' },
      { question: 'What is the current Krishnapatnam Port visitor access process for non-staff?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending port confirmation' },
      { question: 'What shuttle services, if any, does Sri City operate to Sullurupeta station?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — verify with SEZ administration' },
    ],
    advisories: [
      { kind: 'Gate access', status: 'Always applicable', note: 'Sri City is a gated SEZ; share the host company name and gate number at booking so the visitor pass is issued before arrival.' },
      { kind: 'Monsoon', status: 'Seasonal', note: 'October–December rain adds roughly 20 minutes on the Redhills–Manali stretch of the Chennai approach.' },
      { kind: 'Fare', status: 'Current', note: 'Corridor fares are flat and reviewed periodically. The figures on this page are the live dispatch rates; no surge is applied at any hour.' },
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
      'Booking a Gummidipoondi to Chennai taxi is the fastest way to travel between the Gummidipoondi SIPCOT industrial belt (Tiruvallur district, Tamil Nadu) and Chennai city or Chennai International Airport (MAA). The 60 km drive via NH-16 (the Chennai-Kolkata Highway) takes about 1 hr 15 min – 1 hr 30 min outside rush hour and up to 2 hours during peak. Our drivers know every SIPCOT gate — Britannia, Saint-Gobain, Yamaha, Ashok Leyland vendor units and the Hyundai supplier feeder — and offer door-to-door pickup from your factory, railway station, bus stand or residence. Common drop points in Chennai include MAA airport (Terminal 1 and Terminal 4 domestic, Terminal 2 international), the OMR / Sholinganallur IT corridor, T-Nagar, Anna Nagar, Central and Egmore railway stations, and the ORR IT parks at Ambattur and Perungalathur. The fare is transparent: ₹1,800 for a sedan (Swift Dzire, Etios, Ciaz), ₹2,800 for an SUV (Innova Crysta, Ertiga) and ₹7,500 for a Tempo Traveller — all inclusive of NH-16 toll, GST and driver bata. Cash, UPI, credit card and corporate invoicing all accepted. Same flat rate applies from Gummidipoondi, Kavaraipettai and Elavur pickup zones.',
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
          'Yes — Gummidipoondi to MAA terminal drop is ₹2,100 sedan / ₹3,200 SUV, inclusive of NH-16 toll and Outer Ring Road (ORR) approach. Drive time is 1 hr 30 min – 1 hr 45 min. Drivers are familiar with Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International).',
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
        'Share your flight number — flight monitoring is available for applicable pre-booked airport bookings.',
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
        'Gummidipoondi to Chennai International Airport (MAA) is 62 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport approach. Door-to-door drive time is 1 hr 30 min – 1 hr 45 min outside peak; pre-dawn drives (04:00–06:00) finish in 75 minutes. City Cabs Chennai charges a flat ₹2,100 sedan (Swift Dzire, Etios) and ₹3,200 SUV (Innova Crysta, Ertiga), inclusive of NH-16 toll, GST, driver bata and terminal parking. Flight monitoring is available for applicable pre-booked airport bookings covering Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International), with name-board meet-and-greet at the current airport pickup point on request.',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International departures and arrivals (Anna International Terminal)' },
        { terminal: 'Terminal 4 (T4)', use: 'Domestic departures and arrivals' },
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
            'Share your PNR or airline at booking. City Cabs drops at Terminal 1 or Terminal 4 for domestic flights and at Terminal 2 (Anna International Terminal) for international flights. For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.',
        },
        {
          question: 'Do you track my incoming flight for airport pickup?',
          answer:
            'Yes. Share your flight number at booking and flight monitoring is applied to the booking. Pickup time is revised for known delays with no extra waiting charge for up to 30 minutes after landing on domestic arrivals and 60 minutes on international arrivals. Name-board meet-and-greet is included at the current airport pickup point.',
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
          'Ponneri is a Tiruvallur district town and taluk headquarters on GNT Road / NH-16, 45 km north of Chennai and served by the Chennai Suburban railway line. City Cabs Chennai operates a Ponneri branch (near the railway station on GNT Road) offering flat sedan drops at ₹1,500 to any Chennai address and ₹1,800 to Chennai International Airport (MAA) — 52 km / 1 hr 10 min via NH-16 south, Redhills, Madhavaram and the Chennai Outer Ring Road (ORR) west to Nemilichery / GST Road, dropping directly at Terminal 1 or Terminal 4 (domestic) or Terminal 2 (international). LNG College, Ponneri railway station, Ponneri bus stand, NGO Nagar, Kattupalli Port feeder road and the Ennore Port approach are covered pickup zones. SUV (Innova Crysta, Ertiga) to MAA is ₹2,700, all-inclusive of NH-16 toll, GST, driver bata and terminal parking. A flat ₹250 night surcharge applies for pickups between 22:00 and 06:00.',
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
          ['Terminal 2 (T2)', 'International departures and arrivals (Anna International Terminal)', 'Share the flight number; monitoring on applicable pre-booked trips'],
          ['Terminal 4 (T4)', 'Domestic departures and arrivals', '3 hr before departure'],
        ],
        verdict:
          'Share your PNR or airline at booking. The driver drops at T1 or T4 for domestic flights and at T2 for international flights. For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.',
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
      { metric: 'Free airport waiting after landing', value: '30 minutes domestic · 60 minutes international', basis: 'observed' },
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
          'Share the flight number so monitoring can be applied to the booking and pickup revised for known delays.',
          'Departures before 06:00 attract the flat ₹250 night surcharge — budget it in advance.',
          'For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb. Our driver carries a name board.',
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
    // ---- Knowledge Asset Engineering v3.1 — Gummidipoondi content pack ----
    entityDefinitions: [
      {
        term: 'Gummidipoondi',
        alsoKnownAs: ['Gummidipundi', 'Gummudipoondi'],
        definition:
          'Gummidipoondi is a town and taluk headquarters in Tiruvallur district, Tamil Nadu, on NH-16 about 60 km north of Chennai. It is the northern-most industrial town of the Chennai metropolitan influence zone and the last major Tamil Nadu town before the Andhra Pradesh border at Tada.',
        sameAs: 'https://en.wikipedia.org/wiki/Gummidipoondi',
      },
      {
        term: 'SIPCOT Gummidipoondi',
        alsoKnownAs: ['Gummidipoondi industrial estate', 'SIPCOT Phase-1 & Phase-2'],
        definition:
          'SIPCOT Gummidipoondi is the State Industries Promotion Corporation of Tamil Nadu industrial complex spread across Phase-1, Phase-2 and the Kavaraipettai extension, hosting Britannia, Saint-Gobain, Yamaha and Ashok Leyland vendor units alongside chemical, packaging and auto-component plants.',
        sameAs: 'https://en.wikipedia.org/wiki/SIPCOT',
      },
      {
        term: 'NH-16',
        alsoKnownAs: ['Chennai–Kolkata Highway', 'GNT Road', 'old NH-5'],
        definition:
          'NH-16 is the national highway running north from Chennai through Redhills, Gummidipoondi, Tada and Sullurupeta. It is the sole primary road corridor between Gummidipoondi and Chennai.',
        sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)',
      },
      {
        term: 'MAA',
        alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],
        definition:
          'MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 and Terminal 4 for domestic flights and Terminal 2 (Anna International Terminal) for international flights.',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
      },
      {
        term: 'Kavaraipettai',
        definition:
          'Kavaraipettai is a town on NH-16 between Gummidipoondi and Ponneri in Tiruvallur district, home to engineering colleges and a SIPCOT industrial extension served by the same corridor fleet.',
        sameAs: 'https://en.wikipedia.org/wiki/Kavaraipettai',
      },
      {
        term: 'Ponneri',
        definition:
          'Ponneri is a town and taluk headquarters in Tiruvallur district between Gummidipoondi and Minjur, and the road gateway from NH-16 to Kattupalli Port and Pulicat.',
        sameAs: 'https://en.wikipedia.org/wiki/Ponneri',
      },
      {
        term: 'Kattupalli Port',
        definition:
          'Kattupalli Port is a container terminal and shipyard on the Tiruvallur coast north of Ennore, reached from Gummidipoondi via the Ponneri–Minjur road in about 45 minutes.',
        sameAs: 'https://en.wikipedia.org/wiki/Kattupalli_Port',
      },
      {
        term: 'Kamarajar Port (Ennore)',
        alsoKnownAs: ['Ennore Port'],
        definition:
          'Kamarajar Port at Ennore is a major port north of Chennai handling coal, automobiles and containers, connected to the Gummidipoondi corridor through Minjur.',
        sameAs: 'https://en.wikipedia.org/wiki/Kamarajar_Port_Limited',
      },
      {
        term: 'Chennai Outer Ring Road',
        alsoKnownAs: ['Chennai ORR'],
        definition:
          'The Chennai Outer Ring Road links the NH-16 approach at Madhavaram to GST Road, and is the standard airport-bound bypass for Gummidipoondi traffic avoiding the city core.',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_Outer_Ring_Road',
      },
    ],
    decisionTrees: [
      {
        id: 'tree-airport',
        persona: 'Catching a flight at MAA',
        branches: [
          { condition: 'your flight is international', recommendation: 'leave Gummidipoondi 3 hours before departure and book to Terminal 2 (International).' },
          { condition: 'your flight is domestic', recommendation: 'leave 2 hr 30 min ahead and book to Terminal 1 or Terminal 4 (Domestic).' },
          { condition: 'you depart between 08:00 and 10:00', recommendation: 'add 30 minutes for the Redhills–Madhavaram peak, or start before 06:30.' },
          { condition: 'you land at MAA and need a return', recommendation: 'share the flight number — complimentary waiting of 30 minutes (domestic) or 60 minutes (international) is tracked from actual landing at your arrival terminal.' },
        ],
      },
      {
        id: 'tree-sipcot',
        persona: 'SIPCOT employee or vendor',
        branches: [
          { condition: 'you travel at 06:00, 14:00 or 22:00 shift change', recommendation: 'pre-book — dispatch stages vehicles 30 minutes before each gate change.' },
          { condition: 'you need company reimbursement', recommendation: 'request the GST invoice at booking in the company name.' },
          { condition: 'you commute daily to OMR or Sholinganallur', recommendation: 'take a monthly commute contract instead of per-trip bookings.' },
          { condition: 'you are moving a vendor delegation or shift batch', recommendation: 'book the 12-seat Tempo Traveller rather than multiple sedans.' },
        ],
        fallback: 'For ad-hoc plant visits a sedan is the default; escalate to SUV only for luggage or 5+ passengers.',
      },
      {
        id: 'tree-night',
        persona: 'Night-shift or late-night traveller',
        branches: [
          { condition: 'your pickup is between 22:00 and 06:00', recommendation: 'budget the flat ₹250 night surcharge; the corridor runs fastest in this window.' },
          { condition: 'you finish a night shift at the SIPCOT gate', recommendation: 'book the return leg at booking time — app cabs rarely accept Gummidipoondi pickups after 22:00.' },
          { condition: 'you are a lone woman traveller at night', recommendation: 'ask for the driver verification details and live trip sharing before departure.' },
        ],
      },
      {
        id: 'tree-family',
        persona: 'Family, relocation or medical travel',
        branches: [
          { condition: 'you travel with elderly passengers or heavy luggage', recommendation: 'choose an SUV for boarding comfort and boot space.' },
          { condition: 'you are heading to a Chennai hospital', recommendation: 'book a sedan with waiting so the same vehicle brings you back the same day.' },
          { condition: 'you are relocating with household goods', recommendation: 'the Tempo Traveller carries a family plus luggage in one trip.' },
        ],
      },
      {
        id: 'tree-port',
        persona: 'Port and logistics visitor',
        branches: [
          { condition: 'you are visiting Kattupalli Port', recommendation: 'route via Ponneri and Minjur — about 45 minutes from Gummidipoondi.' },
          { condition: 'you are visiting Kamarajar Port at Ennore', recommendation: 'route via Minjur; allow extra time for freight traffic on the port road.' },
          { condition: 'you need a same-day port and Chennai city combination', recommendation: 'book a round trip with waiting rather than two one-way drops.' },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: 'A Gummidipoondi to Chennai taxi charges an inter-state permit.',
        correction:
          'Gummidipoondi is in Tiruvallur district, Tamil Nadu, so the trip never crosses a state border. No inter-state permit applies; the flat fare covers NH-16 toll, GST and driver bata.',
        evidenceRef: 'fp-gummidipoondi-no-permit',
      },
      {
        misconception: 'App-based cabs are always available for Gummidipoondi pickups.',
        correction:
          'App cabs serve the corridor unreliably, especially at shift-change and after 22:00. Corridor demand is served by pre-booked outstation operators with confirmed vehicles.',
        evidenceRef: 'fp-app-cab-gap',
      },
      {
        misconception: 'The suburban train is always faster than a taxi to Chennai.',
        correction:
          'The EMU from Gummidipoondi to Chennai Central takes about 90 minutes plus first-mile and last-mile transfers. A door-to-door taxi covers the same corridor in 75–90 minutes with no transfers and no luggage limits.',
        evidenceRef: 'gummidipoondi-station',
      },
      {
        misconception: 'Night travel costs double on this corridor.',
        correction:
          'A flat ₹250 night surcharge applies to pickups between 22:00 and 06:00. There is no multiplier and no surge pricing at any hour.',
        evidenceRef: 'fp-night-surcharge',
      },
      {
        misconception: 'Gummidipoondi is part of Chennai district.',
        correction:
          'Gummidipoondi is a taluk headquarters in Tiruvallur district, about 60 km north of Chennai city, outside the Chennai district boundary though inside the metropolitan influence zone.',
        evidenceRef: 'gummidipoondi-place',
      },
    ],
    travelTimeline: [
      { period: '04:00–06:00', scale: 'hour', pattern: 'Empty NH-16 and clear Chennai entry; fastest run of the day.', advice: 'Best window for morning flights and first-shift arrivals.' },
      { period: '06:00–07:00', scale: 'hour', pattern: 'SIPCOT first-shift gate change; heavy local movement around the estate.', advice: 'Pre-book; allow 10 extra minutes for gate access.' },
      { period: '08:00–10:00', scale: 'hour', pattern: 'Redhills–Madhavaram congestion at the Chennai entry.', advice: 'Add 30 minutes to every estimate or start earlier.' },
      { period: '10:30–16:00', scale: 'hour', pattern: 'Steady highway traffic and predictable timing.', advice: 'Good window for hospital visits and business meetings.' },
      { period: '17:30–20:30', scale: 'hour', pattern: 'Chennai evening peak plus second-shift change at SIPCOT.', advice: 'Avoid for airport departures; leave earlier or after 21:00.' },
      { period: '22:00–04:00', scale: 'hour', pattern: 'Free-flowing highway; ₹250 night surcharge applies.', advice: 'Ideal for red-eye international departures.' },
      { period: 'October–December', scale: 'season', pattern: 'North-east monsoon waterlogging on the Redhills–Manali stretch.', advice: 'Add a 20-minute buffer; drivers reroute via the Ponneri bypass.' },
      { period: 'January (Pongal week)', scale: 'season', pattern: 'Factory shutdowns and heavy outbound family travel.', advice: 'Book 3–5 days ahead in both directions.' },
      { period: 'April–June', scale: 'season', pattern: 'Summer heat and college admission travel through Kavaraipettai.', advice: 'Prefer early-morning departures for long waits.' },
    ],
    travelPurposes: [
      { purpose: 'Airport connections', who: 'SIPCOT staff, expatriate plant engineers and corridor families', typicalTrip: 'Gummidipoondi → MAA Terminal 1 / 4 (domestic) or Terminal 2 (international), sedan, 75–90 minutes' },
      { purpose: 'Industrial and shift travel', who: 'Britannia, Saint-Gobain, Yamaha and Ashok Leyland vendor employees', typicalTrip: 'Factory gate → Chennai city or OMR, GST-invoiced, shift-timed' },
      { purpose: 'Corporate and vendor visits', who: 'Auditors, buyers and head-office visitors to SIPCOT tenants', typicalTrip: 'Chennai CBD → SIPCOT Phase-1/2 round trip with waiting' },
      { purpose: 'Port and logistics travel', who: 'Kattupalli and Kamarajar Port staff, shipping agents and surveyors', typicalTrip: 'Gummidipoondi → Kattupalli via Ponneri–Minjur, about 45 minutes' },
      { purpose: 'Education travel', who: 'Kavaraipettai engineering-college students, parents and faculty', typicalTrip: 'Campus → Chennai Central or MAA, semester peaks' },
      { purpose: 'Medical travel', who: 'Corridor families using Chennai tertiary hospitals', typicalTrip: 'Gummidipoondi → Chennai hospital, sedan with waiting' },
      { purpose: 'Family and relocation travel', who: 'Households moving between the corridor and Chennai', typicalTrip: 'Tempo Traveller with luggage, single-trip relocation' },
    ],
    intentMatrix: [
      { intent: 'Fare', sampleQuery: 'Gummidipoondi to Chennai taxi fare', coveredBy: 'What is included in the fare · Quick facts', covered: true },
      { intent: 'Travel time', sampleQuery: 'How long from Gummidipoondi to Chennai', coveredBy: 'When should you leave · Transportation timeline', covered: true },
      { intent: 'Airport', sampleQuery: 'Gummidipoondi to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },
      { intent: 'Industrial pickup', sampleQuery: 'SIPCOT Gummidipoondi cab to Chennai', coveredBy: 'Industrial ecosystem · Pickup zones', covered: true },
      { intent: 'Mode comparison', sampleQuery: 'Gummidipoondi to Chennai train or taxi', coveredBy: 'Taxi vs train vs bus comparison · Misconceptions', covered: true },
      { intent: 'Night travel', sampleQuery: 'Late night cab Gummidipoondi to Chennai', coveredBy: 'Timeline · Night surcharge in fare breakdown', covered: true },
      { intent: 'Port access', sampleQuery: 'Gummidipoondi to Kattupalli port taxi', coveredBy: 'Port decision tree · Entity definitions', covered: true },
      { intent: 'Corporate billing', sampleQuery: 'GST invoice taxi Gummidipoondi to Chennai', coveredBy: 'Corporate decision tree · Trust policies', covered: true },
      { intent: 'Nearby towns', sampleQuery: 'Kavaraipettai / Ponneri to Chennai cab', coveredBy: 'Nearby coverage', covered: true },
      { intent: 'Permit rules', sampleQuery: 'Is inter-state permit charged Gummidipoondi Chennai', coveredBy: 'Misconception correction · Fare inclusions', covered: true },
    ],
    travellerChain: {
      visitor: 'SIPCOT employees, vendor delegations, port and logistics staff, Kavaraipettai students, corridor families',
      purpose: 'Shift travel, airport connection, corporate visits, port access, education and medical travel',
      destination: 'Chennai city, MAA airport terminals, Central and Egmore stations, OMR IT corridor, Kattupalli and Ennore ports',
      vehicle: 'Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)',
      travelTime: '75–90 minutes for 60 km via NH-16',
      route: 'Gummidipoondi → Elavur → Kavaraipettai → Ponneri bypass → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',
      nearbyEntities: ['Kavaraipettai', 'Ponneri', 'Minjur', 'Elavur', 'Tada', 'Sri City', 'Kattupalli Port', 'Ennore'],
      relatedPages: [
        { label: 'Chennai to Gummidipoondi taxi', href: '/chennai-to-gummidipoondi-taxi' },
        { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
        { label: 'Tada to Chennai taxi', href: '/tada-to-chennai-taxi' },
        { label: 'Sullurupeta to Chennai taxi', href: '/sullurupeta-to-chennai-taxi' },
        { label: 'Chennai airport transfers', href: '/chennai-airport-taxi' },
      ],
    },
    evidenceRefs: [
      'gummidipoondi-place',
      'sipcot-gummidipoondi',
      'nh16-corridor',
      'chennai-orr',
      'maa-iata',
      'maa-terminals',
      'gummidipoondi-station',
      'chennai-suburban-north',
      'kavaraipettai-place',
      'ponneri-place',
      'minjur-place',
      'kattupalli-port',
      'ennore-port',
      'pulicat-lake',
      'fp-flat-fare',
      'fp-gummidipoondi-no-permit',
      'fp-gummidipoondi-airport-run',
      'fp-night-surcharge',
      'fp-airport-waiting',
      'fp-sipcot-shift-window',
      'fp-app-cab-gap',
      'fp-monsoon-buffer',
      'fp-gst-invoice',
      'fp-driver-verification',
      'leraj-courtyard-gummidipoondi',
      'gummidipoondi-hotel-inventory',
      'fp-gummidipoondi-hotel-pickup',
    ],
    accommodation: {
      heading: 'Where can industrial visitors stay near Gummidipoondi?',
      answer:
        'Gummidipoondi has very limited organised hotel inventory. Only one property, Leraj Courtyard, could be independently confirmed as operating in the town at the last review; most SIPCOT visitors either stay in the town on a short overnight or base themselves in north Chennai and travel in daily.',
      properties: [
        {
          name: 'Leraj Courtyard',
          alsoKnownAs: ['Le Raj Courtyard'],
          locality: 'Gummidipoondi',
          nearbyIndustrialAreas: ['SIPCOT Industrial Complex, Gummidipoondi'],
          nearestRailwayStation: 'Gummidipoondi railway station',
          relationToTown: 'In Gummidipoondi town, on the NH-16 / GNT Road side of the taluk headquarters.',
          suitableFor: 'Short overnight stays around SIPCOT plant visits and early-morning airport departures.',
          connectivity:
            'Lobby pickup is dispatched at the same flat corridor fare as a town pickup; MAA airport is 75–90 minutes away off-peak via NH-16 and the Outer Ring Road.',
          verifiedOn: '2026-08-08',
          sources: [
            { label: 'Official site (lerajcourtyard.com) — phone/email booking only, no OTAs', url: 'https://www.lerajcourtyard.com/' },
          ],
        },
      ],
      journey: [
        { stage: 'Hotel → factory gate', note: 'Morning lobby pickup timed to the 08:00 SIPCOT shift gate opening; allow 15–25 minutes inside the town belt.' },
        { stage: 'Factory → hotel', note: 'Evening return after the 17:00–18:30 shift change; the Elavur–Gummidipoondi stretch is slowest in this window.' },
        { stage: 'Hotel → MAA airport', note: 'Leave 4 hours before an international departure and 3 hours before a domestic one; 75–90 minutes running time off-peak, up to 2 hours in the 08:00–10:00 Redhills–Madhavaram peak.' },
        { stage: 'Hotel → Chennai city / OMR', note: 'Same NH-16 → Redhills → Madhavaram alignment, then ORR for OMR offices.' },
      ],
      firstParty: [
        'First-party dispatch observation: most SIPCOT vendor delegations book a single-night stay in Gummidipoondi and return to Chennai the next evening rather than commuting twice.',
        'First-party dispatch observation: app-cab availability for a 05:00 hotel pickup in Gummidipoondi is unreliable, so airport runs from local hotels are pre-booked the previous day.',
      ],
      unverified: [
        'Grey Suit / Grey Suites (Thandalam)',
        'Treebo Nestlay Rooms Gummidipoondi — Treebo listed no Gummidipoondi property at the review date',
        'SSR Paradise',
        'Raj Park Residency',
        'JFN Comfort Hotel',
        'SMR Palace Hotel',
        'Ponneri Gymkhana Club',
        'KK Residency',
        'MR Residency',
      ],
      relatedPages: [
        { label: 'Gummidipoondi to Chennai airport transfer', href: '/chennai-airport-taxi' },
        { label: 'Chennai to Gummidipoondi taxi', href: '/chennai-to-gummidipoondi-taxi' },
        { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
      ],
    },
    knowledgeVersion: {
      assetVersion: '3.1',
      knowledgePack: 'KP-2026-08',
      packs: { airport: 'A5', industrial: 'I2', railway: 'R2', corporate: 'C2', port: 'PT1' },
    },
    knowledgeGaps: [
      { question: 'What is the exact EMU frequency between Gummidipoondi and Chennai Central on weekdays?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — verify with timetable' },
      { question: 'Are EV charging points available on the Gummidipoondi–Redhills NH-16 stretch?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — corridor survey' },
      { question: 'What gate-pass procedure applies to visitor vehicles entering SIPCOT Phase-2?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending SIPCOT confirmation' },
      { question: 'What is the current Kattupalli Port visitor access process for non-staff?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending port confirmation' },
      { question: 'Which other hotels and service apartments near Gummidipoondi are currently operating, and what are their exact addresses?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — field verification of 9 unconfirmed properties' },
      { question: 'Does any property near SIPCOT Gummidipoondi offer corporate long-stay contracts for vendor teams?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending direct enquiry' },
    ],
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
      'Book a Sullurupeta to Chennai taxi for an 85 km, 2-hour drive via NH-16. Sullurupeta is the gateway town for ISRO\'s Satish Dhawan Space Centre (SDSC SHAR) on Sriharikota island and a popular base for Pulicat Lake birdwatching. Our cabs offer door-to-door pickup from the town centre, railway station, the SHAR perimeter road and nearby Tada and Sri City SEZ addresses. Most travelers head to Chennai International Airport (MAA), OMR, T-Nagar, Anna Nagar, or the Central and Egmore railway stations. Sedan ₹3,200, SUV ₹4,500, Tempo Traveller ₹11,500 — all-inclusive of toll, GST and driver bata. We also handle Sullurupeta day trips to Chennai for ISRO families, Pulicat Lake tourists and Sriharikota launch-viewing visitors.',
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
          'Sullurupeta to Chennai sedan is ₹3,200 and SUV is ₹4,500 — both fully inclusive of toll, GST and driver bata. Tempo Traveller is ₹11,500. Same flat fare from Sullurupeta town, railway station or ISRO SHAR perimeter pickup.',
      },
      {
        question: 'Can I get pickup from the ISRO SHAR base area?',
        answer:
          'Yes. Pickup is available from the public road outside the SHAR security perimeter, from Sullurupeta town and the Sriharikota road. Drivers cannot enter the restricted zone but will wait at the gate for your security clearance.',
      },
      {
        question: 'Is Sullurupeta to Chennai MAA airport drop available 24x7?',
        answer:
          'Yes — Sullurupeta to MAA terminal drop runs 24x7 and is included in the ₹3,200 sedan / ₹4,500 SUV fare. Drive takes 90–110 minutes outside peak. Leave Sullurupeta 3 hours before international and 2.5 hours before domestic departures.',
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
      'Sullurupeta to Chennai taxi is an 85 km, 2-hour NH-16 drop. Flat sedan ₹3,200 / SUV ₹4,500 inclusive of toll, GST and driver bata. Door-to-door from Sullurupeta town, railway station or ISRO SHAR perimeter; MAA airport terminal drop 24x7. Pulicat Lake detour supported.',
    dateModified: '2026-08-01',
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
        'Flat ₹3,200 sedan / ₹4,500 SUV from Sullurupeta town, railway station, ISRO SHAR perimeter or Sriharikota road to any Chennai drop point.',
        'MAA airport drop takes 1 hr 45 min – 2 hr 15 min; leave 3 hours before international and 2.5 hours before domestic departures.',
        'Sullurupeta is the gateway town for ISRO Satish Dhawan Space Centre (SDSC SHAR) on Sriharikota Island; drivers wait outside the restricted perimeter at the public gate.',
        'Pulicat Lake bird sanctuary (10 km east) is a supported detour — add ₹500 for a 1-hour birdwatching stop or book the day-trip package.',
        'Nearby Sri City SEZ (25 km north) and Tada (10 km north) are covered as anchored pickup zones on the same NH-16 flat-fare structure.',
      ],
      summary:
        'City Cabs Chennai runs a 24×7 flat-fare drop taxi between Sullurupeta (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 85 km corridor connects Sullurupeta town, ISRO SDSC SHAR gateway and Pulicat Lake to Chennai International Airport (MAA), OMR IT corridor and the Central/Egmore railway stations. Sedan is ₹3,200, SUV ₹4,500 and Tempo Traveller ₹11,500 — fully inclusive of AP-TN inter-state permit, toll, GST and driver bata. Bookings confirm in 15–30 minutes.',
      checklist: [
        'Note the exact pickup point — town centre, railway station, SHAR gate or Sriharikota road.',
        'For ISRO SHAR visits, arrange your security pass ahead — drivers cannot enter the restricted zone.',
        'Share your flight number — flight monitoring is available for applicable pre-booked airport bookings.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Combine with Pulicat Lake (Nov–Feb bird season) or Sri City SEZ pickup on the same trip at no extra charge.',
        'Request a GST invoice at booking time if you need corporate reimbursement.',
      ],
    },
    airportSection: {
      distance: '85 km',
      duration: '1 hr 45 min – 2 hr 15 min',
      sedanFare: '3,500',
      suvFare: '4,500',
      passage:
        'Sullurupeta to Chennai International Airport (MAA) is 85 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport. Door-to-door drive time is 1 hr 45 min – 2 hr 15 min outside peak. City Cabs Chennai charges a flat ₹3,500 sedan and ₹4,500 SUV, inclusive of inter-state permit, toll, GST and driver bata. Drivers carry e-permits to clear the AP-TN border in under 5 minutes and use flight monitoring on applicable pre-booked bookings for Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International departures and arrivals (Anna International Terminal)' },
        { terminal: 'Terminal 4 (T4)', use: 'Domestic departures and arrivals' },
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
            'Sullurupeta to MAA airport is ₹3,500 sedan (Swift Dzire, Etios) and ₹4,500 SUV (Ertiga / Innova) — fully inclusive of AP-TN inter-state permit, NH-16 toll, GST, driver bata and terminal parking. No surge; fare is fixed at booking.',
        },
        {
          question: 'How long does the Sullurupeta to MAA drive take?',
          answer:
            '1 hr 45 min – 2 hr 15 min outside rush hour via NH-16 and Chennai Outer Ring Road (ORR). Pre-dawn drives (04:00–06:00) often finish in 100 minutes. Add 30–45 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal will the driver drop me at?',
          answer:
            'Share your PNR or airline. City Cabs drops at Terminal 1 or Terminal 4 for domestic flights and at Terminal 2 (Anna International Terminal) for international flights. For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.',
        },
        {
          question: 'Is the AP-TN inter-state permit already included?',
          answer:
            'Yes. The e-permit for crossing from Andhra Pradesh (Tirupati district) into Tamil Nadu at Tada border is pre-arranged and included in the quoted fare. Border clearance takes under 5 minutes with no additional charge to you.',
        },
        {
          question: 'Can I pick up ISRO SHAR visitors and drop at MAA?',
          answer:
            'Yes. Pickup is available from the SHAR public gate on the Sullurupeta–Sriharikota road once your visitor pass is cleared. Drivers wait outside the restricted zone and drive you directly to MAA on the same flat ₹3,500 sedan / ₹4,500 SUV fare.',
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
        distanceToChennai: '90 km',
        distanceToMAA: '90 km',
        driveToMAA: '2 hr 15 min',
        sedanFareToChennai: '3,000',
        sedanFareToMAA: '3,500',
        passage:
          'Sri City is a 7,500-acre multi-product SEZ 25 km north of Sullurupeta on NH-16, hosting Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax and Krea University. City Cabs Chennai covers all SEZ gates and the Krea campus at ₹3,000 sedan to Chennai and ₹3,000 sedan to MAA airport — inclusive of AP-TN permit, toll and GST. GST-invoiced corporate billing available for SEZ tenants.',
      },
    ],

    // ---- Knowledge Asset Engineering v3.1 — Sullurupeta content pack ----
    knowledgeSections: [
      {
        id: 'shar-access',
        heading: 'How do you reach ISRO SDSC SHAR from Sullurupeta?',
        answer:
          'Satish Dhawan Space Centre SHAR sits on Sriharikota island, about 18 km east of Sullurupeta by road across the Pulicat backwaters. SHAR is a controlled-access ISRO facility: entry needs prior authorisation, so taxis stop on the public road outside the security perimeter and passengers clear the gate on foot.',
        facts: [
          { label: 'Sullurupeta → SHAR gate', value: '18 km · 30–35 min' },
          { label: 'Access', value: 'ISRO authorisation required · no walk-in entry' },
          { label: 'Driver limit', value: 'Waits outside the perimeter, does not enter' },
          { label: 'Launch-view gallery', value: 'Pass issued by ISRO for announced launches only' },
        ],
        details: [
          'Launch-day traffic on the Sullurupeta–Sriharikota road is checked at multiple points; add 45 minutes on announced launch dates.',
          'ISRO staff and contractor pickups are commonly booked as pre-dawn runs to catch morning shift timings.',
          'Visitors without a pass should plan around Pulicat Lake and the Sullurupeta town side instead of the island.',
        ],
      },
      {
        id: 'border-logistics',
        heading: 'What happens at the Andhra Pradesh–Tamil Nadu border?',
        answer:
          'The AP-TN border on this corridor is crossed at Tada on NH-16, 10 km south of Sullurupeta. Inter-state taxis need a valid permit; City Cabs Chennai vehicles carry pre-arranged e-permits, so the check clears in under five minutes and no border charge is collected from the passenger.',
        facts: [
          { label: 'Border point', value: 'Tada, NH-16' },
          { label: 'Typical clearance', value: 'Under 5 minutes with e-permit' },
          { label: 'Permit cost', value: 'Included in the flat fare' },
          { label: 'Documents', value: 'Driver carries permit; passenger needs none' },
        ],
      },
      {
        id: 'when-to-leave',
        heading: 'When should you leave Sullurupeta for Chennai?',
        answer:
          'Leave between 04:00 and 06:00 for the fastest run — Sullurupeta to MAA takes about 100 minutes in that window. The same trip started after 08:30 routinely crosses 2 hr 15 min because of Redhills–Madhavaram congestion at the Chennai entry.',
        facts: [
          { label: 'Fastest window', value: '04:00–06:00 · ~1 hr 40 min to MAA' },
          { label: 'Slowest window', value: '08:00–10:00 and 17:30–20:30' },
          { label: 'International flight', value: 'Leave 3 hr 30 min before departure' },
          { label: 'Domestic flight', value: 'Leave 3 hr before departure' },
        ],
      },
      {
        id: 'pilgrimage-intelligence',
        heading: 'Travelling to Sri Chengalamma Parameswari Temple',
        answer:
          'Sri Chengalamma Parameswari Temple in Sullurupeta is a regional pilgrimage centre on the Kalangi river, drawing large crowds on Fridays, during Amavasya and at the annual jatara. Chennai pilgrims typically book a round trip with 2–3 hours of waiting rather than a one-way drop.',
        facts: [
          { label: 'From Chennai', value: '80 km · about 2 hours via NH-16' },
          { label: 'Peak days', value: 'Fridays, Amavasya, annual jatara' },
          { label: 'Recommended booking', value: 'Round trip with waiting, not one-way' },
          { label: 'Parking', value: 'Drop near the temple street; vehicle waits at the town lot' },
        ],
      },
      {
        id: 'pulicat-corridor',
        heading: 'Pulicat Lake from Sullurupeta',
        answer:
          'Pulicat Lake, India\u2019s second-largest brackish-water lagoon, lies immediately east of Sullurupeta and straddles the AP-TN border. The bird season runs November to February; a Sullurupeta pickup with a one-hour lake stop before the Chennai drop is the most commonly booked combination.',
        facts: [
          { label: 'Bird season', value: 'November–February' },
          { label: 'Detour', value: '~10 km off NH-16' },
          { label: 'Stop charge', value: '₹500 for a 1-hour halt' },
          { label: 'Best light', value: 'Before 08:30 for flamingo sightings' },
        ],
      },
      {
        id: 'rail-connectivity',
        heading: 'Train versus taxi from Sullurupeta',
        answer:
          'Sullurupeta railway station is on the Chennai–Vijayawada trunk line, with suburban and express services to Chennai Central. Trains are cheaper but end at Central, adding a city transfer; a taxi is the practical choice for airport runs, luggage, night travel and SHAR or Sri City addresses.',
        facts: [
          { label: 'Station line', value: 'Chennai–Vijayawada trunk line' },
          { label: 'Train endpoint', value: 'Chennai Central · city transfer still needed' },
          { label: 'Taxi advantage', value: 'Door-to-door, 24×7, terminal-level airport drop' },
        ],
      },
      {
        id: 'cost-breakdown',
        heading: 'What is included in the Sullurupeta to Chennai fare?',
        answer:
          'The flat fare covers NH-16 toll, the AP-TN inter-state permit, GST and driver bata. Sedan is ₹3,200 to any Chennai drop and ₹3,500 to MAA airport. The only additions are a flat ₹250 night surcharge for 22:00–06:00 pickups and ₹500 for a Pulicat Lake halt.',
        facts: [
          { label: 'Sedan · Chennai', value: '₹3,200 all-inclusive' },
          { label: 'Sedan · MAA airport', value: '₹3,500 all-inclusive' },
          { label: 'SUV · Chennai', value: '₹5,500 all-inclusive' },
          { label: 'Night surcharge', value: '₹250 flat · 22:00–06:00' },
          { label: 'Surge pricing', value: 'None at any hour' },
        ],
      },
    ],
    comparisons: [
      {
        id: 'compare-modes',
        heading: 'Sullurupeta to Chennai: taxi vs train vs bus',
        columns: ['Mode', 'Door-to-door time', 'Indicative cost', 'Airport suitable?', 'Night availability'],
        rows: [
          ['Pre-booked taxi', '1 hr 45 min – 2 hr 15 min', '₹3,200 sedan (whole car)', 'Yes — current airport pickup point', '24×7'],
          ['Train + city transfer', '2 hr 30 min – 3 hr 30 min', 'Low per head + transfer', 'No — ends at Chennai Central', 'Limited'],
          ['APSRTC / private bus', '2 hr 30 min – 3 hr 30 min', 'Low per head', 'No — CMBT drop', 'Limited'],
          ['App cab', 'Not reliably available', 'Variable', 'Unreliable for this pickup', 'Rare'],
        ],
        verdict:
          'For airport departures, luggage, night travel, families and SHAR or Sri City addresses, a pre-booked taxi is the only mode that is door-to-door and available around the clock. Solo daytime travellers on a budget are better served by the train plus a Chennai city transfer.',
      },
      {
        id: 'compare-terminal',
        heading: 'Which MAA terminal do you need?',
        columns: ['Terminal', 'Use', 'Leave Sullurupeta'],
        rows: [
          ['Terminal 1', 'Domestic departures', '3 hr before departure'],
          ['Terminal 2', 'International departures and arrivals (Anna International Terminal)', 'Share the flight number; monitoring on applicable pre-booked trips'],
          ['Terminal 4', 'Domestic departures and arrivals', '3 hr 30 min before departure'],
        ],
        verdict:
          'Share the flight number at booking. Monitoring is applied to applicable pre-booked bookings so waiting time is counted from the confirmed landing time.',
      },
    ],
    industrialEcosystem: [
      {
        zone: 'Sri City SEZ (15 km south)',
        occupants: 'Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\u2019s, Panasonic, Havells, Blue Star, Thermax',
        travelReason: 'Plant management and vendor visits to Chennai head offices and MAA airport',
        bestPickupPoint: 'Sri City main gate / respective unit gate',
        congestion: 'Shift-change build-up at the SEZ gates 07:30–08:30 and 16:30–17:30',
      },
      {
        zone: 'Krea University & IFMR, Sri City',
        occupants: 'Faculty, visiting academics, students, parents',
        travelReason: 'Chennai airport transfers and travel to the Alwarpet administrative office',
        bestPickupPoint: 'Krea campus gate, Sri City',
        congestion: 'Peaks at semester start, convocation and placement weeks',
      },
      {
        zone: 'ISRO SDSC SHAR, Sriharikota (18 km east)',
        occupants: 'ISRO staff, contractors, launch-campaign teams, authorised visitors',
        travelReason: 'Airport connections for launch campaigns and shift travel',
        bestPickupPoint: 'Public road outside the SHAR security gate',
        congestion: 'Heavy security checks on announced launch dates — add 45 minutes',
      },
      {
        zone: 'Tada industrial belt (10 km north of the border)',
        occupants: 'Ancillary units serving Sri City and the Naidupeta corridor',
        travelReason: 'Inter-state supplier and audit travel into Chennai',
        bestPickupPoint: 'Tada town centre / toll plaza',
      },
    ],
    landmarkIntel: [
      {
        name: 'Satish Dhawan Space Centre (SDSC SHAR)',
        wikipedia: 'https://en.wikipedia.org/wiki/Satish_Dhawan_Space_Centre',
        whatItIs: 'ISRO\u2019s primary orbital launch complex, on Sriharikota island east of Sullurupeta.',
        whyPeopleTravel: 'Staff shift travel, contractor visits and authorised launch viewing.',
        bestPickupPoint: 'Public road outside the SHAR security perimeter',
        nearby: 'Pulicat Lake, Sullurupeta town (18 km west)',
        facts: [
          { label: 'Access', value: 'ISRO authorisation required' },
          { label: 'Drive from Sullurupeta', value: '30–35 min' },
        ],
      },
      {
        name: 'Sri Chengalamma Parameswari Temple',
        whatItIs: 'Regional Shakti temple on the Kalangi river in Sullurupeta town.',
        whyPeopleTravel: 'Friday, Amavasya and jatara pilgrimage from Chennai and Nellore.',
        bestPickupPoint: 'Temple street drop; vehicle waits at the town parking lot',
        nearby: 'Sullurupeta bus stand (1 km)',
      },
      {
        name: 'Pulicat Lake',
        wikipedia: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
        whatItIs: 'India\u2019s second-largest brackish-water lagoon, on the AP-TN border.',
        whyPeopleTravel: 'Flamingo and migratory bird watching between November and February.',
        bestPickupPoint: 'Pulicat Lake viewpoint, off NH-16',
        nearby: 'Sriharikota island across the lagoon',
      },
      {
        name: 'Sullurupeta railway station',
        wikipedia: 'https://en.wikipedia.org/wiki/Sullurpeta_railway_station',
        whatItIs: 'Station on the Chennai–Vijayawada trunk line serving the southern Nellore corridor.',
        whyPeopleTravel: 'Rail arrivals connecting onward to Sri City, SHAR and Tada by road.',
        bestPickupPoint: 'Station forecourt',
        nearby: 'Sullurupeta bus stand, town centre',
      },
    ],
    operationalEvidence: [
      { topic: 'Pre-dawn advantage', observation: 'Departures between 04:00 and 06:00 reach MAA in about 100 minutes; after 08:30 the same run routinely exceeds 2 hr 15 min.' },
      { topic: 'Border clearance', observation: 'With a pre-arranged e-permit the Tada AP-TN check clears in under five minutes; without one it can take 30+ minutes.' },
      { topic: 'Launch-day traffic', observation: 'On announced SHAR launch dates, security checks on the Sriharikota road add roughly 45 minutes each way.' },
      { topic: 'Monsoon buffer', observation: 'From October to December drivers add about 20 minutes for the Redhills–Manali stretch during heavy rain.' },
      { topic: 'App-cab gap', observation: 'App-based cabs rarely accept Sullurupeta pickups for Chennai drops, which is why corridor demand is pre-booked.' },
    ],
    operationalMetrics: [
      { metric: 'Median Sullurupeta → MAA drive time (04:00–06:00)', value: '1 hr 40 min', basis: 'observed' },
      { metric: 'Median Sullurupeta → MAA drive time (08:30–10:00)', value: '2 hr 20 min', basis: 'observed' },
      { metric: 'Tada border clearance with e-permit', value: 'Under 5 minutes', basis: 'observed' },
      { metric: 'Booking confirmation time', value: '15–30 minutes', basis: 'observed' },
      { metric: 'Free airport waiting after landing', value: '30 minutes domestic · 60 minutes international', basis: 'observed' },
      { metric: 'Launch-day added travel time', value: '~45 minutes', basis: 'approximate' },
    ],
    communityTips: [
      {
        audience: 'ISRO staff and contractors',
        tips: [
          'Book pre-dawn for morning-shift arrivals at the SHAR gate.',
          'Carry your ISRO pass — the driver cannot escort you past the perimeter.',
          'On launch dates, add 45 minutes in each direction for security checks.',
        ],
      },
      {
        audience: 'Sri City and Krea travellers',
        tips: [
          'Gate-level pickup is available at every SEZ unit and at the Krea campus.',
          'Ask for the GST invoice at booking if the trip is company-reimbursed.',
          'Krea administrative travel to the Alwarpet office in Chennai is a standard corridor booking.',
        ],
      },
      {
        audience: 'Pilgrims and families',
        tips: [
          'For Chengalamma temple visits, book a round trip with waiting instead of two one-way drops.',
          'Fridays and Amavasya are crowded — start from Chennai before 06:00.',
          'Child seats can be requested at booking at no extra charge.',
        ],
      },
      {
        audience: 'Airport passengers',
        tips: [
          'Share the flight number so the driver maps the correct MAA terminal.',
          'Leave 3 hr 30 min ahead for international and 3 hr for domestic departures.',
          'Arrivals get 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals, counted from the actual landing time confirmed for the booking.',
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: 'Sullurupeta', relation: 'town in', sameAs: 'https://en.wikipedia.org/wiki/Sullurpeta' },
        { entity: 'Sullurupeta mandal', relation: 'part of' },
        { entity: 'Tirupati district', relation: 'part of', sameAs: 'https://en.wikipedia.org/wiki/Tirupati_district' },
        { entity: 'Andhra Pradesh', relation: 'connected by', sameAs: 'https://en.wikipedia.org/wiki/Andhra_Pradesh' },
        { entity: 'NH-16 (Chennai–Kolkata Highway)', relation: 'leads to', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { entity: 'Chennai', relation: 'served by', sameAs: 'https://en.wikipedia.org/wiki/Chennai' },
        { entity: 'Chennai International Airport (MAA)', relation: 'terminal drop', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      knowsAbout: [
        { name: 'Satish Dhawan Space Centre SHAR', sameAs: 'https://en.wikipedia.org/wiki/Satish_Dhawan_Space_Centre' },
        { name: 'Pulicat Lake', sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake' },
        { name: 'Sri City SEZ', sameAs: 'https://en.wikipedia.org/wiki/Sri_City' },
        { name: 'Sri Chengalamma Parameswari Temple' },
        { name: 'Sullurupeta railway station', sameAs: 'https://en.wikipedia.org/wiki/Sullurpeta_railway_station' },
        { name: 'AP-TN inter-state taxi permits' },
        { name: 'Chennai International Airport terminals', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      place: {
        name: 'Sullurupeta',
        latitude: 13.7028,
        longitude: 80.0186,
        taluk: 'Sullurupeta mandal',
        district: 'Tirupati',
        state: 'Andhra Pradesh',
        wikipedia: 'https://en.wikipedia.org/wiki/Sullurpeta',
        wikidata: 'https://www.wikidata.org/wiki/Q2372350',
      },
    },
    entityDefinitions: [
      {
        term: 'Sullurupeta',
        alsoKnownAs: ['Sullurpeta', 'Sulurpeta'],
        definition:
          'Sullurupeta is a town and mandal headquarters in Tirupati district, Andhra Pradesh, on NH-16 about 80 km north of Chennai. It is the mainland gateway to ISRO\u2019s Sriharikota launch complex and the western edge of Pulicat Lake.',
        sameAs: 'https://en.wikipedia.org/wiki/Sullurpeta',
      },
      {
        term: 'SDSC SHAR',
        alsoKnownAs: ['Satish Dhawan Space Centre', 'Sriharikota Range', 'SHAR'],
        definition:
          'Satish Dhawan Space Centre SHAR is ISRO\u2019s launch complex on Sriharikota island, roughly 18 km east of Sullurupeta by road. It is a controlled-access facility that requires ISRO authorisation for entry.',
        sameAs: 'https://en.wikipedia.org/wiki/Satish_Dhawan_Space_Centre',
      },
      {
        term: 'NH-16',
        alsoKnownAs: ['Chennai–Kolkata Highway', 'old NH-5'],
        definition:
          'NH-16 is the national highway running north from Chennai through Gummidipoondi, Tada, Sullurupeta and Nellore. It is the sole primary road corridor between Sullurupeta and Chennai.',
        sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)',
      },
      {
        term: 'MAA',
        alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],
        definition:
          'MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 and Terminal 4 for domestic flights and Terminal 2 (Anna International Terminal) for international flights.',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
      },
      {
        term: 'Pulicat Lake',
        alsoKnownAs: ['Pazhaverkadu lake'],
        definition:
          'Pulicat Lake is India\u2019s second-largest brackish-water lagoon, straddling the Andhra Pradesh–Tamil Nadu border immediately east of Sullurupeta, and a migratory bird site between November and February.',
        sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
      },
      {
        term: 'AP-TN inter-state permit',
        definition:
          'An inter-state permit is the statutory authorisation a commercial taxi needs to cross between Andhra Pradesh and Tamil Nadu. City Cabs Chennai includes it in the flat fare and carries it as an e-permit, so the Tada border check clears in under five minutes.',
      },
    ],
    decisionTrees: [
      {
        id: 'tree-airport',
        persona: 'Catching a flight at MAA',
        branches: [
          { condition: 'your flight is international', recommendation: 'leave Sullurupeta 3 hr 30 min before departure and book a sedan to Terminal 2 (International).' },
          { condition: 'your flight is domestic', recommendation: 'leave 3 hours ahead and book to Terminal 1 or Terminal 4 (Domestic).' },
          { condition: 'you land at MAA and need a return', recommendation: 'share the flight number — complimentary waiting of 30 minutes (domestic) or 60 minutes (international) is tracked from actual landing at your arrival terminal.' },
          { condition: 'you travel between 22:00 and 06:00', recommendation: 'budget the flat ₹250 night surcharge; the corridor is fastest in this window.' },
        ],
      },
      {
        id: 'tree-shar',
        persona: 'Visiting ISRO SDSC SHAR',
        branches: [
          { condition: 'you hold an ISRO pass', recommendation: 'book a drop at the SHAR perimeter gate; the driver waits outside while you clear security.' },
          { condition: 'you do not hold a pass', recommendation: 'plan Pulicat Lake and Sullurupeta town instead — SHAR has no walk-in entry.' },
          { condition: 'a launch is announced for your travel date', recommendation: 'add 45 minutes each way for security checks on the Sriharikota road.' },
        ],
      },
      {
        id: 'tree-pilgrim',
        persona: 'Visiting Chengalamma temple',
        branches: [
          { condition: 'you are travelling on a Friday or Amavasya', recommendation: 'start from Chennai before 06:00 and book a round trip with 2–3 hours of waiting.' },
          { condition: 'you are travelling with elderly family', recommendation: 'choose an SUV for the temple-street drop and easier boarding.' },
          { condition: 'you want to add Pulicat Lake', recommendation: 'add ₹500 for a one-hour lake halt on the same trip.' },
        ],
      },
      {
        id: 'tree-corporate',
        persona: 'Sri City / Krea corporate travel',
        branches: [
          { condition: 'you need reimbursement', recommendation: 'request the GST invoice at booking in the company name.' },
          { condition: 'you are travelling at shift change', recommendation: 'avoid 07:30–08:30 and 16:30–17:30 at the SEZ gates.' },
          { condition: 'you are travelling to the Krea Alwarpet office', recommendation: 'book the standard corridor drop; Alwarpet is a covered Chennai drop point at the same flat fare.' },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: 'Anyone can drive into Sriharikota to watch a launch.',
        correction:
          'SDSC SHAR is a controlled-access ISRO facility. Entry requires prior authorisation, and launch-view gallery passes are issued by ISRO only for announced launches. Taxis stop outside the security perimeter.',
        evidenceRef: 'shar-access-controlled',
      },
      {
        misconception: 'You pay a separate border charge when crossing from Andhra Pradesh into Tamil Nadu.',
        correction:
          'The AP-TN inter-state permit is included in the flat fare. Passengers are never asked to pay anything at the Tada border check.',
        evidenceRef: 'fp-flat-fare',
      },
      {
        misconception: 'App-based cabs are available for Sullurupeta to Chennai trips.',
        correction:
          'App cabs rarely accept this pickup because the return leg is empty and inter-state permits are required. The corridor is served by pre-booked outstation operators.',
        evidenceRef: 'fp-app-cab-gap',
      },
      {
        misconception: 'Night travel on NH-16 costs much more.',
        correction:
          'Only a flat ₹250 night surcharge applies between 22:00 and 06:00. There is no surge pricing, and night is the fastest window on this corridor.',
        evidenceRef: 'fp-night-surcharge',
      },
      {
        misconception: 'Sullurupeta is in Nellore district.',
        correction:
          'Sullurupeta is a mandal headquarters in Tirupati district, Andhra Pradesh, following the 2022 district reorganisation. Nellore city is 100 km further north.',
        evidenceRef: 'sullurupeta-place',
      },
    ],
    travelTimeline: [
      { period: '04:00–06:00', scale: 'hour', pattern: 'Clear NH-16 and empty Chennai entry; fastest run of the day.', advice: 'Best window for morning flights and shift arrivals.' },
      { period: '08:00–10:00', scale: 'hour', pattern: 'Redhills–Madhavaram congestion at the Chennai entry.', advice: 'Add 30–40 minutes to any estimate.' },
      { period: '10:30–16:00', scale: 'hour', pattern: 'Steady highway traffic, predictable timing.', advice: 'Good window for temple and Pulicat day trips.' },
      { period: '17:30–20:30', scale: 'hour', pattern: 'Chennai evening peak plus SEZ shift change at Sri City.', advice: 'Avoid for airport departures; leave earlier or after 21:00.' },
      { period: '22:00–04:00', scale: 'hour', pattern: 'Free-flowing highway; ₹250 night surcharge applies.', advice: 'Ideal for red-eye international departures.' },
      { period: 'November–February', scale: 'season', pattern: 'Pulicat bird season and peak pilgrimage weekends.', advice: 'Book lake halts early morning for the best sightings.' },
      { period: 'October–December', scale: 'season', pattern: 'North-east monsoon; waterlogging on the Redhills–Manali stretch.', advice: 'Add a 20-minute buffer to every estimate.' },
      { period: 'Launch campaign dates', scale: 'season', pattern: 'Security checks and crowd control on the Sriharikota road.', advice: 'Add 45 minutes each way and pre-book the vehicle.' },
      { period: 'Sankranti / Pongal week', scale: 'season', pattern: 'Heavy AP-bound outbound demand; vehicle availability tightens.', advice: 'Book 3–5 days ahead in both directions.' },
    ],
    travelPurposes: [
      { purpose: 'Airport connections', who: 'Sri City professionals, ISRO staff, NRI families visiting the corridor', typicalTrip: 'Sullurupeta → MAA Terminal 1 / 4 (domestic) or Terminal 2 (international), ₹3,500 sedan, 1 hr 45 min – 2 hr 15 min' },
      { purpose: 'Space-sector travel', who: 'ISRO employees, contractors and authorised launch visitors', typicalTrip: 'Sullurupeta town or station → SHAR perimeter gate, 18 km' },
      { purpose: 'Industrial and corporate travel', who: 'Sri City SEZ tenants and their Chennai head-office visitors', typicalTrip: 'SEZ gate → Chennai CBD / OMR, GST-invoiced' },
      { purpose: 'Pilgrimage', who: 'Chengalamma devotees from Chennai and the Nellore corridor', typicalTrip: 'Chennai → Sullurupeta temple round trip with 2–3 hours waiting' },
      { purpose: 'Nature tourism', who: 'Birdwatchers and photographers, November to February', typicalTrip: 'Pulicat Lake halt combined with a Chennai drop' },
      { purpose: 'Education travel', who: 'Krea University and IFMR students, parents and faculty', typicalTrip: 'Krea campus → MAA or Chennai Central, semester and convocation peaks' },
      { purpose: 'Medical travel', who: 'Corridor families using Chennai tertiary hospitals', typicalTrip: 'Sullurupeta → Chennai hospital, sedan with waiting' },
    ],
    intentMatrix: [
      { intent: 'Fare', sampleQuery: 'Sullurupeta to Chennai taxi fare', coveredBy: 'What is included in the fare · Quick facts', covered: true },
      { intent: 'Travel time', sampleQuery: 'How long from Sullurupeta to Chennai', coveredBy: 'When should you leave · Transportation timeline', covered: true },
      { intent: 'Airport', sampleQuery: 'Sullurupeta to Chennai airport cab', coveredBy: 'Airport transfer section · Terminal comparison', covered: true },
      { intent: 'SHAR access', sampleQuery: 'How to reach Sriharikota from Sullurupeta', coveredBy: 'How do you reach ISRO SDSC SHAR', covered: true },
      { intent: 'Border rules', sampleQuery: 'AP to TN taxi permit charges', coveredBy: 'What happens at the AP-TN border', covered: true },
      { intent: 'Pilgrimage', sampleQuery: 'Chennai to Chengalamma temple taxi', coveredBy: 'Travelling to Sri Chengalamma temple', covered: true },
      { intent: 'Tourism', sampleQuery: 'Pulicat Lake bird sanctuary trip from Chennai', coveredBy: 'Pulicat Lake from Sullurupeta', covered: true },
      { intent: 'Mode comparison', sampleQuery: 'Sullurupeta to Chennai train or taxi', coveredBy: 'Taxi vs train vs bus comparison', covered: true },
      { intent: 'Night travel', sampleQuery: 'Late night cab Sullurupeta to Chennai', coveredBy: 'Timeline · Night surcharge in fare breakdown', covered: true },
      { intent: 'Corporate billing', sampleQuery: 'GST invoice taxi Sri City to Chennai', coveredBy: 'Corporate decision tree · Trust policies', covered: true },
      { intent: 'Nearby towns', sampleQuery: 'Tada / Sri City to Chennai cab', coveredBy: 'Nearby coverage · Traveller chain', covered: true },

    ],
    travellerChain: {
      visitor: 'ISRO staff, Sri City SEZ professionals, Chengalamma pilgrims, Pulicat birdwatchers, Krea students',
      purpose: 'Airport connection, shift travel, pilgrimage, nature tourism, education and medical travel',
      destination: 'Chennai city, MAA airport terminals, Central and Egmore stations, OMR IT corridor',
      vehicle: 'Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)',
      travelTime: '1 hr 45 min – 2 hr 15 min for 80 km via NH-16',
      route: 'Sullurupeta → Tada (AP-TN border) → Sri City bypass → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',
      nearbyEntities: ['Tada', 'Sri City', 'Sriharikota', 'Pulicat Lake', 'Naidupeta', 'Gummidipoondi', 'Ponneri'],
      relatedPages: [
        { label: 'Chennai to Sullurupeta taxi', href: '/chennai-to-sullurupeta-taxi' },
        { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
        { label: 'Tada to Chennai taxi', href: '/tada-to-chennai-taxi' },
        { label: 'Gummidipoondi to Chennai taxi', href: '/gummidipoondi-to-chennai-taxi' },
        { label: 'Nellore to Chennai taxi', href: '/nellore-to-chennai-taxi' },
        { label: 'Chennai airport transfers', href: '/chennai-airport-taxi' },
      ],
    },
    evidenceRefs: [
      'sullurupeta-place',
      'nh16-corridor',
      'ap-tn-border-tada',
      'chennai-orr',
      'maa-iata',
      'maa-terminals',
      'shar-sriharikota',
      'shar-access-controlled',
      'sullurupeta-station',
      'apsrtc-services',
      'pulicat-lake',
      'chengalamma-temple',
      'sri-city-sez',
      'krea-university',
      'fp-flat-fare',
      'fp-night-surcharge',
      'fp-airport-waiting',
      'fp-shar-gate-wait',
      'fp-predawn-run',
      'fp-border-clearance',
      'fp-app-cab-gap',
      'fp-monsoon-buffer',
      'fp-gst-invoice',
      'fp-driver-verification',
    ],
    knowledgeVersion: {
      assetVersion: '3.1',
      knowledgePack: 'KP-2026-08',
      packs: { airport: 'A5', industrial: 'I2', pilgrim: 'P3', railway: 'R2', corporate: 'C2', tourism: 'TR1' },
    },
    knowledgeGaps: [
      { question: 'Can foreign nationals enter SDSC SHAR with a pass?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending ISRO confirmation' },
      { question: 'What are the current Chengalamma temple jatara dates each year?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — annual refresh' },
      { question: 'Are EV charging points available along the Sullurupeta–Chennai NH-16 stretch?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — corridor survey' },
      { question: 'What is the exact Sullurupeta suburban train frequency to Chennai Central?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — verify with timetable' },
    ],
    advisories: [
      { kind: 'Launch campaign', status: 'Check before travel', note: 'On announced SHAR launch dates, allow an extra 45 minutes on the Sullurupeta–Sriharikota road.' },
      { kind: 'Monsoon', status: 'Seasonal', note: 'October–December rain adds roughly 20 minutes on the Redhills–Manali stretch.' },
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
        'Share your flight number — flight monitoring is available for applicable pre-booked airport bookings.',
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
        'Nellore to Chennai International Airport (MAA) is 190 km via NH-16 south — crossing the AP-TN border at Tada, joining the Outer Ring Road (ORR) at Madhavaram and exiting on GST Road to the airport. Door-to-door drive time is 3 hr 30 min – 4 hr outside peak. City Cabs Chennai charges a flat ₹4,300 sedan and ₹7,000 SUV, inclusive of AP-TN inter-state permit, toll, GST and driver bata. Because the Nellore leg is long, drivers track the flight throughout the drive and adjust the terminal approach en route.',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' },
        { terminal: 'Terminal 2 (T2)', use: 'International departures and arrivals (Anna International Terminal)' },
        { terminal: 'Terminal 4 (T4)', use: 'Domestic departures and arrivals' },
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
            'Share your PNR or airline. City Cabs drops at Terminal 1 or Terminal 4 for domestic flights and at Terminal 2 (Anna International Terminal) for international flights. For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.',
        },
        {
          question: 'Is the AP-TN inter-state permit already included?',
          answer:
            'Yes. The e-permit for crossing from Andhra Pradesh (SPSR Nellore district) into Tamil Nadu at Tada border is pre-arranged and included in the quoted fare. The Tada crossing is a document scan of a few minutes and carries no additional charge on your invoice.',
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
    // ---- Knowledge Asset Engineering v3.1 — Nellore content pack ----
    knowledgeSections: [
      {
        id: 'what-is-nellore-transfer',
        heading: 'What is a Nellore to Chennai taxi trip?',
        answer:
          'A Nellore to Chennai taxi is a 180 km inter-state drop from SPSR Nellore district, Andhra Pradesh, to any Chennai address, driven on NH-16 and the Chennai Outer Ring Road. City Cabs Chennai runs it as a flat one-way fare with the AP-TN e-permit issued before departure.',
        facts: [
          { label: 'Distance', value: '180 km (190 km to MAA)' },
          { label: 'Drive time', value: '3 hr 15 min – 3 hr 45 min' },
          { label: 'Sedan flat fare', value: '₹4,000' },
          { label: 'Border', value: 'AP-TN crossed at Tada on NH-16' },
        ],
        details: [
          'Pickup covers Nellore city, Vedayapalem, Magunta Layout, Trunk Road hotels, the medical college and Krishnapatnam Port.',
          'This is the longest leg of the NH-16 corridor served at a flat fare, so the quoted price does not change with traffic or hour.',
        ],
      },
      {
        id: 'nellore-port-travel',
        heading: 'How do Krishnapatnam Port visitors travel to Chennai?',
        answer:
          'Krishnapatnam Port lies about 40 km east of Nellore city, adding roughly an hour to the corridor run. City Cabs treats it as a distinct pickup with its own flat fare — ₹4,500 sedan to Chennai and ₹4,800 to MAA — so shipping-line and logistics staff can reclaim a single itemised amount.',
        facts: [
          { label: 'Port to Nellore city', value: 'About 40 km' },
          { label: 'Port to Chennai', value: '220 km · ₹4,500 sedan' },
          { label: 'Port to MAA', value: '225 km · ₹4,800 sedan' },
        ],
      },
      {
        id: 'nellore-airport-choice',
        heading: 'Should a Nellore traveller use Chennai (MAA) or Tirupati (Renigunta)?',
        answer:
          'Chennai International Airport is 190 km south with the full international network and 24×7 taxi cover. Tirupati (Renigunta) is closer for some Nellore addresses but is primarily a domestic airport, so long-haul itineraries and most connecting flights still route through MAA.',
        facts: [
          { label: 'MAA from Nellore', value: '190 km · 3 hr 30 min – 4 hr' },
          { label: 'MAA sedan fare', value: '₹4,300' },
          { label: 'Renigunta', value: 'Primarily domestic network' },
        ],
      },
      {
        id: 'nellore-medical-travel',
        heading: 'Why do Nellore families travel to Chennai by road for medical care?',
        answer:
          'Chennai tertiary hospitals draw referrals from across coastal Andhra Pradesh. Road travel suits patients because a taxi is door-to-door with no station transfer, carries attendants and luggage together, and can wait for a same-day consultation before returning to Nellore.',
        facts: [
          { label: 'Typical booking', value: 'Sedan with waiting, same-day return' },
          { label: 'Door-to-door time', value: '3 hr 15 min – 3 hr 45 min' },
        ],
      },
    ],
    comparisons: [
      {
        id: 'nellore-mode-comparison',
        heading: 'Taxi vs train vs bus from Nellore to Chennai',
        columns: ['Mode', 'Door-to-door time', 'Typical cost', 'Luggage', 'Best for'],
        rows: [
          ['Taxi (sedan)', '3 hr 15 min – 3 hr 45 min', '₹4,000 flat', 'Boot + cabin', 'Airport runs, medical travel, families'],
          ['Train (Nellore–Chennai Central)', '3 hr plus both transfers', 'Low fare, fixed timings', 'Carry-on', 'Solo travel matching the timetable'],
          ['APSRTC / private bus', '4 hr – 4 hr 30 min', 'Low fare', 'Limited hold', 'Budget city-to-city travel'],
        ],
        verdict:
          'Rail is competitive city-centre to city-centre, but only the taxi covers Krishnapatnam Port, the medical college and residential layouts without a first-mile transfer.',
      },
      {
        id: 'nellore-vehicle-choice',
        heading: 'Which vehicle should you book from Nellore?',
        columns: ['Vehicle', 'Seats', 'Luggage', 'Flat fare to Chennai', 'Choose when'],
        rows: [
          ['Sedan', '4', '2 large + 1 cabin', '₹4,000', 'Solo, couple, business or hospital visit'],
          ['SUV', '6–7', '4 large', '₹6,500', 'Family groups, elderly passengers, long luggage'],
          ['Tempo Traveller', '12', '12 bags', '₹15,700', 'Extended family and delegation travel'],
        ],
        verdict:
          'On a 3.5-hour drive, comfort matters more than on short hops — SUVs are the usual choice for elderly passengers and medical attendants.',
      },
    ],
    industrialEcosystem: [
      {
        zone: 'Krishnapatnam Port and industrial cluster',
        occupants: 'Shipping lines, container yards, logistics tenants and surveyors',
        travelReason: 'Chennai head-office visits, airport connections and crew movements',
        bestPickupPoint: 'Port administrative gate or the Muthukur approach road',
      },
      {
        zone: 'Nellore city commercial belt',
        occupants: 'Trunk Road hotels, district administration, trading and aquaculture businesses',
        travelReason: 'Business travel to Chennai and MAA departures',
        bestPickupPoint: 'Trunk Road hotel lobby or Nellore bus stand',
      },
      {
        zone: 'Naidupeta industrial park (en route)',
        occupants: 'APIIC/SEZ manufacturing tenants 30 km south of Nellore',
        travelReason: 'Vendor visits and staff transfers along the same NH-16 corridor',
        bestPickupPoint: 'Naidupeta industrial park gate or town bus stand',
      },
      {
        zone: 'Nellore medical and education cluster',
        occupants: 'Narayana and ACSR medical campuses, Vikrama Simhapuri University students and staff',
        travelReason: 'Referral travel to Chennai hospitals and semester travel',
        bestPickupPoint: 'Medical college main gate or campus hostel block',
      },
    ],
    landmarkIntel: [
      {
        name: 'Krishnapatnam Port',
        wikipedia: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port',
        whatItIs: 'An all-weather deep-water port on the Bay of Bengal, about 40 km east of Nellore city.',
        whyPeopleTravel: 'Shipping, logistics and inspection staff connecting to Chennai and MAA.',
        bestPickupPoint: 'Port administrative gate.',
        nearby: 'Muthukur · Nellore city · Naidupeta',
        facts: [{ label: 'To Chennai', value: '220 km · ₹4,500 sedan' }],
      },
      {
        name: 'Nellore railway station (NLR)',
        wikipedia: 'https://en.wikipedia.org/wiki/Nellore_railway_station',
        whatItIs: 'A South Central Railway station on the Chennai–Vijayawada trunk line.',
        whyPeopleTravel: 'Rail arrivals continuing by road to Krishnapatnam, Naidupeta or the medical campuses.',
        bestPickupPoint: 'Station forecourt, taxi bay.',
      },
      {
        name: 'Penna river and Nellore city',
        wikipedia: 'https://en.wikipedia.org/wiki/Nellore',
        whatItIs: 'The district headquarters of SPSR Nellore on the Penna river, known for aquaculture and agriculture.',
        whyPeopleTravel: 'Business, administration, medical referrals and family travel to Chennai.',
        bestPickupPoint: 'Trunk Road, Vedayapalem or Magunta Layout addresses.',
      },
    ],
    operationalEvidence: [
      { topic: 'Corridor length', observation: 'Nellore is the longest flat-fare leg we run on NH-16; drivers plan one comfort stop near Sullurupeta on daytime trips.' },
      { topic: 'Border clearance', observation: 'The AP-TN check at Tada clears in under five minutes with the pre-issued e-permit, even on the longer Nellore run.' },
      { topic: 'Medical bookings', observation: 'Hospital trips from Nellore are usually booked as same-day round trips with waiting rather than two separate one-way drops.' },
      { topic: 'Port pickups', observation: 'Krishnapatnam pickups are requested with a named gate; the port road adds roughly an hour over a city-centre pickup.' },
    ],
    operationalMetrics: [
      { metric: 'Nellore → Chennai run time', value: '3 hr 15 min – 3 hr 45 min', basis: 'observed' },
      { metric: 'Nellore → MAA terminal drive time', value: '3 hr 30 min – 4 hr', basis: 'observed' },
      { metric: 'Krishnapatnam Port additional time over city pickup', value: 'about 1 hour', basis: 'observed' },
      { metric: 'Night surcharge window', value: '22:00–06:00, flat ₹400', basis: 'observed' },
      { metric: 'Booking confirmation time', value: '15–30 minutes', basis: 'approximate' },
    ],
    communityTips: [
      {
        audience: 'Medical travellers',
        tips: [
          'Book a sedan with waiting so the same driver returns you to Nellore after the consultation.',
          'Mention if a wheelchair or stretcher transfer is needed so dispatch allocates an SUV.',
        ],
      },
      {
        audience: 'Port and logistics visitors',
        tips: [
          'Name the port gate at booking — access roads differ for container yards and the administrative block.',
          'Ask for the GST invoice in the shipping-line or agency name for reimbursement.',
        ],
      },
      {
        audience: 'Airport travellers',
        tips: [
          'Leave Nellore five hours before an international departure and 4 hr 30 min before a domestic one.',
          'Share the flight number so arrivals waiting is tracked from actual landing at your arrival terminal.',
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: 'Nellore', relation: 'is the headquarters of', sameAs: 'https://en.wikipedia.org/wiki/Nellore' },
        { entity: 'SPSR Nellore district', relation: 'is a district of', sameAs: 'https://en.wikipedia.org/wiki/Nellore_district' },
        { entity: 'Andhra Pradesh', relation: 'borders Tamil Nadu at the Tada checkpost on', sameAs: 'https://en.wikipedia.org/wiki/Andhra_Pradesh' },
        { entity: 'NH-16', relation: 'runs south through Sullurupeta and Gummidipoondi into', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { entity: 'Chennai', relation: 'is served for departures by', sameAs: 'https://en.wikipedia.org/wiki/Chennai' },
        { entity: 'Chennai International Airport (MAA)', relation: 'handles domestic traffic at Terminal 1 and Terminal 4 and international traffic at Terminal 2 for this corridor', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      knowsAbout: [
        { name: 'Krishnapatnam Port', sameAs: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port' },
        { name: 'Nellore railway station', sameAs: 'https://en.wikipedia.org/wiki/Nellore_railway_station' },
        { name: 'Naidupeta', sameAs: 'https://en.wikipedia.org/wiki/Naidupeta' },
        { name: 'Pulicat Lake', sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake' },
        { name: 'Chennai Outer Ring Road', sameAs: 'https://en.wikipedia.org/wiki/Chennai_Outer_Ring_Road' },
        { name: 'Chennai International Airport', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      place: {
        name: 'Nellore',
        latitude: 14.4426,
        longitude: 79.9865,
        taluk: 'Nellore mandal',
        district: 'SPSR Nellore district',
        state: 'Andhra Pradesh',
        wikipedia: 'https://en.wikipedia.org/wiki/Nellore',
        wikidata: 'https://www.wikidata.org/wiki/Q1026779',
      },
    },
    entityDefinitions: [
      {
        term: 'Nellore',
        alsoKnownAs: ['Nellooru', 'SPSR Nellore'],
        definition:
          'Nellore is the headquarters of SPSR Nellore district, Andhra Pradesh, on the Penna river and NH-16, about 180 km north of Chennai.',
        sameAs: 'https://en.wikipedia.org/wiki/Nellore',
      },
      {
        term: 'Krishnapatnam Port',
        definition:
          'Krishnapatnam Port is an all-weather deep-water port on the Bay of Bengal about 40 km east of Nellore city, served as a distinct pickup zone on this corridor.',
        sameAs: 'https://en.wikipedia.org/wiki/Krishnapatnam_Port',
      },
      {
        term: 'Naidupeta',
        definition:
          'Naidupeta is an industrial town in Tirupati district on NH-16 between Nellore and Sullurupeta, hosting an APIIC/SEZ industrial park.',
        sameAs: 'https://en.wikipedia.org/wiki/Naidupeta',
      },
      {
        term: 'AP-TN inter-state permit',
        alsoKnownAs: ['border e-permit'],
        definition:
          'The inter-state permit authorises a commercial vehicle to cross between Andhra Pradesh and Tamil Nadu. On the Nellore corridor the permit is issued electronically ahead of pickup and its cost is built into the flat fare quoted at booking.',
      },
      {
        term: 'MAA',
        alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],
        definition:
          'MAA is the IATA code for Chennai International Airport, the nearest full-service international gateway to Nellore, with domestic flights at Terminal 1 and Terminal 4 and international flights at Terminal 2 (Anna International Terminal).',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
      },
    ],
    decisionTrees: [
      {
        id: 'tree-airport',
        persona: 'Catching a flight at MAA',
        branches: [
          { condition: 'your flight is international', recommendation: 'leave Nellore five hours before departure and book to Terminal 2 (International).' },
          { condition: 'your flight is domestic', recommendation: 'leave 4 hr 30 min ahead and book to Terminal 1 or Terminal 4 (Domestic).' },
          { condition: 'you start between 08:00 and 10:30', recommendation: 'add 45–60 minutes for the Chennai entry peak.' },
          { condition: 'you land at MAA and need the onward leg', recommendation: 'share the flight number — waiting is tracked from actual landing at your arrival terminal.' },
        ],
      },
      {
        id: 'tree-port',
        persona: 'Krishnapatnam Port visitor',
        branches: [
          { condition: 'your pickup is inside the port', recommendation: 'name the gate at booking; the port leg adds about an hour over a city pickup.' },
          { condition: 'you need the trip billed to a shipping line', recommendation: 'request the GST invoice in the company name at booking.' },
          { condition: 'you need port plus Nellore city in one day', recommendation: 'book a round trip with waiting rather than two one-way drops.' },
        ],
      },
      {
        id: 'tree-medical',
        persona: 'Hospital or medical-referral travel',
        branches: [
          { condition: 'you have a same-day Chennai consultation', recommendation: 'book a sedan with waiting so the same vehicle returns you to Nellore.' },
          { condition: 'you travel with a patient and two attendants', recommendation: 'choose the SUV for boarding comfort and luggage space.' },
          { condition: 'you need an early-morning appointment slot', recommendation: 'depart Nellore before 04:30 to reach central Chennai by 08:00.' },
        ],
        fallback: 'For routine city travel with no waiting, the sedan flat fare applies unchanged.',
      },
      {
        id: 'tree-night',
        persona: 'Night traveller',
        branches: [
          { condition: 'your pickup is between 22:00 and 06:00', recommendation: 'budget the flat ₹400 night surcharge; the corridor runs fastest then.' },
          { condition: 'you are booking at short notice after 22:00', recommendation: 'pre-book 12 hours ahead where possible for guaranteed allocation.' },
          { condition: 'you are a lone traveller at night', recommendation: 'ask for driver verification details and live trip sharing before departure.' },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: 'The AP-TN border adds a cash charge on the Nellore run.',
        correction:
          'Nothing is collected at the Tada checkpost. The e-permit is issued before departure and its cost sits inside the flat fare.',
        evidenceRef: 'fp-border-clearance',
      },
      {
        misconception: 'Krishnapatnam Port pickups cost the same as a Nellore city pickup.',
        correction:
          'The port is about 40 km east of the city and carries its own flat fare — ₹4,500 sedan to Chennai and ₹4,800 to MAA.',
        evidenceRef: 'krishnapatnam-port',
      },
      {
        misconception: 'The train is always the faster option from Nellore.',
        correction:
          'Station-to-station rail is competitive, but a Nellore taxi is door-to-door: no first-mile hop to NLR, no last-mile transfer in Chennai and no luggage limit.',
        evidenceRef: 'nellore-station',
      },
      {
        misconception: 'Nellore is in Tirupati district.',
        correction:
          'Nellore is the headquarters of SPSR Nellore district. Tirupati district begins further south around Naidupeta, Sullurupeta and Tada.',
        evidenceRef: 'nellore-place',
      },
      {
        misconception: 'Fares rise on the long Nellore corridor during peak hours.',
        correction:
          'The corridor fare is flat and quoted at booking. Traffic and hour affect drive time, not the price; only the fixed night surcharge applies after 22:00.',
        evidenceRef: 'fp-flat-fare',
      },
    ],
    travelTimeline: [
      { period: '03:00–05:00', scale: 'hour', pattern: 'Empty highway across the full corridor.', advice: 'Fastest window; typical run about 3 hr 15 min.' },
      { period: '05:00–08:00', scale: 'hour', pattern: 'Steady highway traffic with clear Chennai entry.', advice: 'Best window for morning appointments.' },
      { period: '08:30–10:30', scale: 'hour', pattern: 'Chennai entry congestion at Madhavaram and Redhills.', advice: 'Add 45–60 minutes to the estimate.' },
      { period: '11:00–16:00', scale: 'hour', pattern: 'Predictable running with one comfort stop near Sullurupeta.', advice: 'Good window for business and hospital travel.' },
      { period: '17:30–20:30', scale: 'hour', pattern: 'Chennai evening peak.', advice: 'Avoid for airport departures; leave earlier or after 21:00.' },
      { period: '22:00–03:00', scale: 'hour', pattern: 'Free-flowing highway; flat ₹400 night surcharge applies.', advice: 'Suited to red-eye international departures.' },
      { period: 'October–December', scale: 'season', pattern: 'North-east monsoon slows the Nellore–Sullurupeta and Redhills stretches.', advice: 'Add a 30-minute buffer on airport runs.' },
      { period: 'Sankranti / Pongal week', scale: 'season', pattern: 'Heavy family travel in both directions across the border.', advice: 'Book three to five days ahead.' },
    ],
    travelPurposes: [
      { purpose: 'Airport connections', who: 'Nellore business travellers, port staff and families flying from Chennai', typicalTrip: 'Nellore → MAA Terminal 1 / 4 (domestic) or Terminal 2 (international), sedan, 3 hr 30 min – 4 hr' },
      { purpose: 'Port and logistics travel', who: 'Krishnapatnam shipping-line, agency and survey staff', typicalTrip: 'Port gate → Chennai city or MAA, GST-invoiced' },
      { purpose: 'Medical travel', who: 'Coastal Andhra families referred to Chennai tertiary hospitals', typicalTrip: 'Sedan or SUV with same-day waiting and return' },
      { purpose: 'Education travel', who: 'Students and faculty of Nellore medical and university campuses', typicalTrip: 'Campus → Chennai Central or MAA at semester peaks' },
      { purpose: 'Industrial travel', who: 'Naidupeta and Sri City corridor staff living Nellore-side', typicalTrip: 'Nellore → industrial gate or Chennai city, shift-timed' },
      { purpose: 'Family and relocation travel', who: 'Households moving between coastal Andhra and Chennai', typicalTrip: 'Tempo Traveller with luggage, single trip' },
    ],
    intentMatrix: [
      { intent: 'Fare', sampleQuery: 'Nellore to Chennai taxi fare', coveredBy: 'Quick facts · Fare inclusions', covered: true },
      { intent: 'Travel time', sampleQuery: 'How long from Nellore to Chennai by car', coveredBy: 'Transportation timeline · Quick facts', covered: true },
      { intent: 'Airport', sampleQuery: 'Nellore to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal guidance', covered: true },
      { intent: 'Port access', sampleQuery: 'Krishnapatnam port to Chennai cab', coveredBy: 'Port section · Nearby coverage', covered: true },
      { intent: 'Border rules', sampleQuery: 'AP TN permit Nellore Chennai taxi', coveredBy: 'Misconceptions · Fare inclusions', covered: true },
      { intent: 'Permit rules', sampleQuery: 'Is inter-state permit extra from Nellore', coveredBy: 'Fare inclusions · Airport FAQ', covered: true },
      { intent: 'Mode comparison', sampleQuery: 'Nellore to Chennai train or taxi', coveredBy: 'Mode comparison table', covered: true },
      { intent: 'Medical travel', sampleQuery: 'Nellore to Chennai hospital cab with waiting', coveredBy: 'Medical section · Medical decision tree', covered: true },
      { intent: 'Alternate airport', sampleQuery: 'Nellore to Tirupati Renigunta airport taxi', coveredBy: 'Airport choice section', covered: true },
      { intent: 'Night travel', sampleQuery: 'Late night taxi Nellore to Chennai', coveredBy: 'Timeline · Night decision tree', covered: true },
      { intent: 'Corporate billing', sampleQuery: 'GST invoice taxi Nellore Chennai', coveredBy: 'Trust policies · Port decision tree', covered: true },
    ],
    travellerChain: {
      visitor: 'Krishnapatnam Port staff, Nellore business travellers, medical referrals, students, corridor families',
      purpose: 'Airport connection, port and logistics travel, medical, education and relocation travel',
      destination: 'Chennai city, MAA terminals, Central and Egmore stations, OMR IT corridor, Chennai hospitals',
      vehicle: 'Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)',
      travelTime: '3 hr 15 min – 3 hr 45 min for 180 km via NH-16',
      route: 'Nellore → Naidupeta → Sullurupeta → Tada border → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',
      nearbyEntities: ['Krishnapatnam Port', 'Naidupeta', 'Sullurupeta', 'Sri City', 'Tada', 'Pulicat Lake'],
      relatedPages: [
        { label: 'Chennai to Nellore taxi', href: '/chennai-to-nellore-taxi' },
        { label: 'Sullurupeta to Chennai taxi', href: '/sullurupeta-to-chennai-taxi' },
        { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
        { label: 'Tada to Chennai taxi', href: '/tada-to-chennai-taxi' },
        { label: 'Chennai airport transfers', href: '/chennai-airport-taxi' },
      ],
    },
    evidenceRefs: [
      'nellore-place',
      'nellore-station',
      'krishnapatnam-port',
      'naidupeta-place',
      'nh16-corridor',
      'ap-tn-border-tada',
      'chennai-orr',
      'maa-iata',
      'maa-terminals',
      'renigunta-airport',
      'sullurupeta-place',
      'sri-city-sez',
      'pulicat-lake',
      'apsrtc-services',
      'fp-flat-fare',
      'fp-border-clearance',
      'fp-night-surcharge',
      'fp-airport-waiting',
      'fp-predawn-run',
      'fp-app-cab-gap',
      'fp-monsoon-buffer',
      'fp-gst-invoice',
      'fp-driver-verification',
    ],
    knowledgeVersion: {
      assetVersion: '3.1',
      knowledgePack: 'KP-2026-08',
      packs: { airport: 'A5', port: 'PT1', railway: 'R2', corporate: 'C2', industrial: 'I2' },
    },
    knowledgeGaps: [
      { question: 'What is the current visitor access process at Krishnapatnam Port for non-staff?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending port confirmation' },
      { question: 'What is the weekday train frequency between Nellore (NLR) and Chennai Central?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — verify with timetable' },
      { question: 'Are highway EV charging points available on the Nellore–Sullurupeta stretch of NH-16?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — corridor survey' },
      { question: 'Which Chennai hospitals account for most Nellore medical referrals?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — dispatch review' },
    ],
    advisories: [
      { kind: 'Border', status: 'Always applicable', note: 'The Nellore run crosses the state line at Tada roughly two hours in; the e-permit is already on file and no passenger payment is made at the checkpost.' },
      { kind: 'Seasonal', status: 'Active October–December', note: 'North-east monsoon slows the Nellore–Sullurupeta and Redhills stretches; add a 30-minute buffer on airport runs.' },
      { kind: 'Fare', status: 'Current', note: 'Corridor fares are flat and reviewed periodically. The figures on this page are the live dispatch rates; no surge is applied at any hour.' },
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
        'Share your flight number — flight monitoring is available for applicable pre-booked airport bookings.',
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
        'Tada to Chennai International Airport (MAA) is 95 km via NH-16 south to Madhavaram, the Chennai Outer Ring Road (ORR) west to Nemilichery, and the GST Road exit into the airport. Door-to-door drive time is 1 hr 55 min – 2 hr 10 min outside peak. City Cabs Chennai charges a flat ₹3,200 sedan and ₹5,400 SUV, inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata. Flight monitoring is available for applicable pre-booked airport bookings, so the drop lane is chosen before the vehicle reaches the airport approach road.',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },
        { terminal: 'Terminal 2 (T2)', use: 'International departures and arrivals (Anna International Terminal)' },
        { terminal: 'Terminal 4 (T4)', use: 'Domestic departures and arrivals' },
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
            'Terminal 2 (T2), the Anna International Terminal, handles international departures and arrivals; Terminal 1 and Terminal 4 handle domestic flights. Give the PNR when booking from Tada and the vehicle enters the correct terminal lane directly, avoiding a terminal-swap loop.',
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
          'Sullurupeta lies 12 km north of Tada on NH-16 and is the nearest broad-gauge railway station for Tada and Sri City passengers. City Cabs Chennai serves Sullurupeta at ₹3,200 sedan to any Chennai drop and ₹3,500 sedan to MAA airport, inclusive of NH-16 toll and GST. Sullurupeta railway station, bus stand, Pulicat Lake viewpoint and the ISRO SHAR access road (Sriharikota) are covered pickup zones.',
      },
    ],
    // ---- Knowledge Asset Engineering v3.1 — Tada content pack ----
    knowledgeSections: [
      {
        id: 'what-is-tada-transfer',
        heading: 'What is a Tada to Chennai taxi trip?',
        answer:
          'A Tada to Chennai taxi is an 85 km inter-state drop from Tada mandal in Tirupati district, Andhra Pradesh, to any Chennai address, driven entirely on NH-16 and the Chennai Outer Ring Road. City Cabs Chennai runs it as a flat one-way fare with the AP-TN permit already arranged.',
        facts: [
          { label: 'Distance', value: '85 km (95 km to MAA)' },
          { label: 'Drive time', value: '1 hr 45 min – 2 hr' },
          { label: 'Sedan flat fare', value: '₹3,000' },
          { label: 'Border', value: 'AP-TN crossed at Tada on NH-16' },
        ],
        details: [
          'The corridor is single-highway: there is no faster alternate road between Tada and Chennai.',
          'Pickup is door-to-door from Tada town, the toll plaza, Varadaiahpalem road and the Sri City SEZ entrance at the same flat fare.',
        ],
      },
      {
        id: 'tada-border-logistics',
        heading: 'How does the AP-TN border crossing work at Tada?',
        answer:
          'Tada is the border town itself: the Andhra Pradesh–Tamil Nadu checkpost sits on NH-16 between Tada and Gummidipoondi. City Cabs vehicles carry a pre-issued e-permit, so the check is a document scan rather than a counter payment and typically clears in under five minutes at any hour.',
        facts: [
          { label: 'Permit', value: 'Included in the quoted fare' },
          { label: 'Typical clearance', value: 'Under 5 minutes with e-permit' },
          { label: 'Cash at checkpost', value: 'None collected from passengers' },
        ],
      },
      {
        id: 'tada-vs-sricity-sullurupeta',
        heading: 'How is Tada different from Sri City and Sullurupeta as a pickup point?',
        answer:
          'Tada is the open-access civic town of the cluster: unlike gated Sri City it needs no visitor pass, and unlike Sullurupeta it has no broad-gauge railway station. Travellers therefore use Tada for road-only trips, trekking access and border-adjacent stays, while Sullurupeta serves rail transfers and Sri City serves factory gates.',
        facts: [
          { label: 'Gate pass needed', value: 'No — Tada is an open town' },
          { label: 'Nearest railway station', value: 'Sullurupeta, 5 km south' },
          { label: 'Nearest SEZ', value: 'Sri City, adjoining' },
        ],
      },
      {
        id: 'tada-falls-travel',
        heading: 'Can a Tada Falls trek be combined with a Chennai drop?',
        answer:
          'Yes. Tada Falls (Ubbalamadugu Falls) lies about 25 km west of the highway through Varadaiahpalem. City Cabs adds a waiting package — ₹800 for three hours — so the same vehicle waits at the trekking base and continues to the Chennai drop or MAA terminal afterwards.',
        facts: [
          { label: 'Detour', value: 'About 25 km from NH-16' },
          { label: '3-hour waiting add-on', value: '₹800' },
          { label: 'Best season', value: 'November to February' },
        ],
      },
      {
        id: 'tada-airport-choice',
        heading: 'Should a Tada traveller fly from Chennai (MAA) or Tirupati (Renigunta)?',
        answer:
          'Chennai International Airport is 95 km and about two hours from Tada with full international network coverage. Tirupati (Renigunta) is a comparable road distance but a mostly domestic airport, so international itineraries almost always route through MAA while short domestic hops may favour Renigunta.',
        facts: [
          { label: 'MAA from Tada', value: '95 km · 1 hr 55 min – 2 hr 10 min' },
          { label: 'MAA sedan fare', value: '₹3,200' },
          { label: 'Renigunta', value: 'Primarily domestic network' },
        ],
      },
    ],
    comparisons: [
      {
        id: 'tada-mode-comparison',
        heading: 'Taxi vs train vs bus from Tada to Chennai',
        columns: ['Mode', 'Door-to-door time', 'Typical cost', 'Luggage', 'Best for'],
        rows: [
          ['Taxi (sedan)', '1 hr 45 min – 2 hr', '₹3,000 flat', 'Boot + cabin', 'Airport runs, families, night travel'],
          ['Train via Sullurupeta', '2 hr 30 min+ with transfers', 'Low fare, two transfers', 'Carry-on only', 'Solo budget travel in daylight'],
          ['APSRTC / private bus', '2 hr 30 min – 3 hr', 'Low fare', 'Limited hold', 'Point-to-point city travel'],
        ],
        verdict:
          'For a Chennai airport departure or any trip with luggage, the taxi is the only mode that removes both the 5 km first-mile hop to Sullurupeta station and the last-mile transfer in Chennai.',
      },
      {
        id: 'tada-vehicle-choice',
        heading: 'Which vehicle should you book from Tada?',
        columns: ['Vehicle', 'Seats', 'Luggage', 'Flat fare to Chennai', 'Choose when'],
        rows: [
          ['Sedan', '4', '2 large + 1 cabin', '₹3,000', 'Solo, couple or business trip'],
          ['SUV', '6–7', '4 large', '₹5,200', 'Family, elderly passengers, trekking gear'],
          ['Tempo Traveller', '12', '12 bags', '₹11,500', 'Trek groups and vendor delegations'],
        ],
        verdict:
          'Trekking groups returning from Tada Falls should take the SUV or Tempo Traveller — wet gear and backpacks exceed sedan boot space.',
      },
    ],
    industrialEcosystem: [
      {
        zone: 'Sri City SEZ (adjoining Tada)',
        occupants: 'Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg’s, Panasonic, Havells, Blue Star, Thermax',
        travelReason: 'Plant staff, vendor audits and head-office visitors moving between the SEZ and Chennai',
        bestPickupPoint: 'Sri City main gate or the Tada-side service road',
        congestion: 'Heaviest at 06:00, 14:00 and 22:00 shift changes',
      },
      {
        zone: 'Tada town and toll plaza',
        occupants: 'Contractors, transport operators, hospitality staff serving the SEZ workforce',
        travelReason: 'Chennai city errands, airport connections and weekend travel',
        bestPickupPoint: 'Tada bus stand or the toll plaza service road',
      },
      {
        zone: 'Varadaiahpalem road belt',
        occupants: 'Village clusters and the Tada Falls trekking base',
        travelReason: 'Weekend tourism from Chennai and Bengaluru; return drops to Chennai',
        bestPickupPoint: 'Siddulaiah Kona approach road',
      },
    ],
    landmarkIntel: [
      {
        name: 'Tada Falls (Ubbalamadugu Falls)',
        wikipedia: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
        whatItIs: 'A seasonal waterfall and trekking site in the Eastern Ghats foothills west of Tada.',
        whyPeopleTravel: 'Weekend trekking from Chennai and Bengaluru, strongest after the north-east monsoon.',
        bestPickupPoint: 'Trekking base at the Siddulaiah Kona approach road.',
        nearby: 'Varadaiahpalem · Sri City · Sullurupeta',
        facts: [
          { label: 'Detour from NH-16', value: 'About 25 km' },
          { label: 'Best months', value: 'November–February' },
        ],
      },
      {
        name: 'Tada AP-TN checkpost',
        whatItIs: 'The Andhra Pradesh–Tamil Nadu border check on NH-16 between Tada and Gummidipoondi.',
        whyPeopleTravel: 'Every road trip between the Tada cluster and Chennai passes through it.',
        bestPickupPoint: 'Toll plaza service road, north side.',
        facts: [{ label: 'Clearance with e-permit', value: 'Under 5 minutes' }],
      },
      {
        name: 'Pulicat Lake',
        wikipedia: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
        whatItIs: 'India’s second-largest brackish-water lagoon, straddling the AP-TN coast east of the corridor.',
        whyPeopleTravel: 'Birdwatching day trips and Sullurupeta-side lake access on the way to Chennai.',
        bestPickupPoint: 'Sullurupeta lake road, 5 km south of Tada.',
      },
    ],
    operationalEvidence: [
      { topic: 'Border clearance', observation: 'With the e-permit issued before departure, the Tada checkpost clears in under five minutes at every hour we dispatch.' },
      { topic: 'Pre-dawn running', observation: 'Departures between 04:30 and 06:30 reach central Chennai in about 90 minutes because the Redhills–Madhavaram entry is clear.' },
      { topic: 'Trek returns', observation: 'Tada Falls return trips almost always request an SUV — wet gear and backpacks do not fit a sedan boot comfortably.' },
      { topic: 'App-cab availability', observation: 'App-based cabs rarely accept a Tada pickup for a Chennai drop; corridor demand is served by pre-booked outstation vehicles.' },
    ],
    operationalMetrics: [
      { metric: 'Median Tada border clearance with e-permit', value: 'under 5 minutes', basis: 'observed' },
      { metric: 'Pre-dawn Tada → central Chennai run time', value: 'about 90 minutes', basis: 'observed' },
      { metric: 'Tada → MAA terminal drive time', value: '1 hr 55 min – 2 hr 10 min', basis: 'observed' },
      { metric: 'Night surcharge window', value: '22:00–06:00, flat ₹250', basis: 'observed' },
      { metric: 'Booking confirmation time', value: '15–30 minutes', basis: 'approximate' },
    ],
    communityTips: [
      {
        audience: 'Trekkers',
        tips: [
          'Book the waiting package upfront — mobile coverage at the falls base is patchy and re-booking on the spot is unreliable.',
          'Carry a change of clothes; drivers keep a floor mat for wet gear on return legs.',
        ],
      },
      {
        audience: 'Airport travellers',
        tips: [
          'Leave Tada 3 hr 30 min before an international departure and 2 hr 30 min before a domestic one.',
          'Share the PNR so the driver goes straight to the correct terminal — Terminal 1 / Terminal 4 for domestic and Terminal 2 for international.',
        ],
      },
      {
        audience: 'Sri City visitors',
        tips: [
          'If your meeting is inside the SEZ, give the host company name at booking so the gate pass is ready.',
          'Multi-stop pickups combining Tada, Sri City and Sullurupeta on NH-16 carry no extra charge.',
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: 'Tada', relation: 'is a mandal headquarters in', sameAs: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh' },
        { entity: 'Tirupati district', relation: 'is a district of', sameAs: 'https://en.wikipedia.org/wiki/Tirupati_district' },
        { entity: 'Andhra Pradesh', relation: 'borders Tamil Nadu at the Tada checkpost on', sameAs: 'https://en.wikipedia.org/wiki/Andhra_Pradesh' },
        { entity: 'NH-16', relation: 'runs south through Gummidipoondi and Redhills into', sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)' },
        { entity: 'Chennai', relation: 'is served for departures by', sameAs: 'https://en.wikipedia.org/wiki/Chennai' },
        { entity: 'Chennai International Airport (MAA)', relation: 'handles domestic traffic at Terminal 1 and Terminal 4 and international traffic at Terminal 2 for this corridor', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      knowsAbout: [
        { name: 'Tada Falls (Ubbalamadugu Falls)', sameAs: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh' },
        { name: 'Sri City SEZ', sameAs: 'https://en.wikipedia.org/wiki/Sri_City' },
        { name: 'Sullurupeta railway station', sameAs: 'https://en.wikipedia.org/wiki/Sullurpeta_railway_station' },
        { name: 'Pulicat Lake', sameAs: 'https://en.wikipedia.org/wiki/Pulicat_Lake' },
        { name: 'Chennai Outer Ring Road', sameAs: 'https://en.wikipedia.org/wiki/Chennai_Outer_Ring_Road' },
        { name: 'Chennai International Airport', sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport' },
      ],
      place: {
        name: 'Tada',
        latitude: 13.5442,
        longitude: 80.0056,
        taluk: 'Tada mandal',
        district: 'Tirupati district',
        state: 'Andhra Pradesh',
        wikipedia: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
        wikidata: 'https://www.wikidata.org/wiki/Q3020440',
      },
    },
    entityDefinitions: [
      {
        term: 'Tada',
        alsoKnownAs: ['Thada', 'Tada mandal'],
        definition:
          'Tada is a mandal headquarters in Tirupati district, Andhra Pradesh, on NH-16 immediately north of the Andhra Pradesh–Tamil Nadu border and adjoining the Sri City Special Economic Zone.',
        sameAs: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
      },
      {
        term: 'Tada Falls',
        alsoKnownAs: ['Ubbalamadugu Falls', 'Siddulaiah Kona'],
        definition:
          'Tada Falls is a seasonal waterfall and trekking site in the Eastern Ghats foothills west of Tada, reached from NH-16 through Varadaiahpalem.',
        sameAs: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
      },
      {
        term: 'AP-TN inter-state permit',
        alsoKnownAs: ['border e-permit', 'state permit'],
        definition:
          'The inter-state permit is the road-tax authorisation a commercial vehicle needs to cross between Andhra Pradesh and Tamil Nadu. For Tada trips the permit is raised electronically the moment the booking is confirmed, and its cost is already inside the quoted flat fare.',
      },
      {
        term: 'NH-16',
        alsoKnownAs: ['Chennai–Kolkata Highway', 'old NH-5'],
        definition:
          'NH-16 is the national highway running south from Tada through Gummidipoondi and Redhills into Chennai, and the only primary road link on this corridor.',
        sameAs: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)',
      },
      {
        term: 'MAA',
        alsoKnownAs: ['Chennai International Airport', 'Meenambakkam airport'],
        definition:
          'MAA is the IATA code for Chennai International Airport, the arrival and departure point for this corridor, where Terminal 1 and Terminal 4 handle domestic flights and Terminal 2 (Anna International Terminal) handles international flights.',
        sameAs: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
      },
      {
        term: 'Sri City',
        definition:
          'Sri City is a multi-product Special Economic Zone adjoining Tada in Tirupati district, hosting manufacturing tenants and Krea University, served by the same corridor fleet.',
        sameAs: 'https://en.wikipedia.org/wiki/Sri_City',
      },
    ],
    decisionTrees: [
      {
        id: 'tree-airport',
        persona: 'Catching a flight at MAA',
        branches: [
          { condition: 'your flight is international', recommendation: 'leave Tada 3 hr 30 min before departure and book to Terminal 2 (International).' },
          { condition: 'your flight is domestic', recommendation: 'leave 2 hr 30 min ahead and book to Terminal 1 or Terminal 4 (Domestic).' },
          { condition: 'you depart between 08:00 and 10:30', recommendation: 'add 30–45 minutes for the Redhills–Madhavaram entry, or start before 06:30.' },
          { condition: 'you land at MAA and need the return leg', recommendation: 'share the flight number — waiting is tracked from actual landing at your arrival terminal.' },
        ],
      },
      {
        id: 'tree-trek',
        persona: 'Tada Falls trekking group',
        branches: [
          { condition: 'you want a half-day trek before the Chennai drop', recommendation: 'add the 3-hour waiting package at ₹800.' },
          { condition: 'you are a group of six or more', recommendation: 'book the Tempo Traveller rather than two sedans.' },
          { condition: 'you are travelling in peak monsoon', recommendation: 'start early — the approach road slows after heavy rain.' },
        ],
        fallback: 'For a plain town-to-city drop with no detour, the sedan flat fare applies unchanged.',
      },
      {
        id: 'tree-border',
        persona: 'First-time inter-state traveller',
        branches: [
          { condition: 'you are unsure about permit charges', recommendation: 'nothing is payable at the checkpost — the e-permit is inside the quoted fare.' },
          { condition: 'you are carrying commercial goods samples', recommendation: 'tell dispatch at booking so the paperwork matches the load.' },
          { condition: 'you need an invoice showing permit and toll separately', recommendation: 'request the itemised GST invoice at booking.' },
        ],
      },
      {
        id: 'tree-night',
        persona: 'Night or shift traveller',
        branches: [
          { condition: 'your pickup is between 22:00 and 06:00', recommendation: 'budget the flat ₹250 night surcharge; the corridor runs fastest then.' },
          { condition: 'you finish a Sri City night shift near Tada', recommendation: 'book the return leg upfront — app cabs rarely accept this pickup after 22:00.' },
          { condition: 'you are a lone traveller at night', recommendation: 'ask for driver verification details and live trip sharing before departure.' },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: 'The driver collects a border fee in cash at Tada.',
        correction:
          'No money changes hands at the checkpost. The AP-TN e-permit is arranged before departure and its cost is already inside the flat fare.',
        evidenceRef: 'fp-border-clearance',
      },
      {
        misconception: 'Tada and Sri City are the same place.',
        correction:
          'Tada is an open civic mandal town; Sri City is a gated Special Economic Zone adjoining it. A Sri City pickup needs a host-company gate pass, a Tada pickup does not.',
        evidenceRef: 'tada-place',
      },
      {
        misconception: 'Tada has its own railway station for Chennai trains.',
        correction:
          'The nearest broad-gauge station is Sullurupeta, about 5 km south. Any rail option from Tada begins with a road transfer.',
        evidenceRef: 'sullurupeta-station',
      },
      {
        misconception: 'Tada Falls can be visited any month of the year.',
        correction:
          'The falls are seasonal and are strongest after the north-east monsoon; November to February is the reliable window.',
        evidenceRef: 'tada-falls',
      },
      {
        misconception: 'Night travel from Tada costs double.',
        correction:
          'A flat ₹250 night surcharge applies to pickups between 22:00 and 06:00. There is no multiplier and no surge at any hour.',
        evidenceRef: 'fp-night-surcharge',
      },
    ],
    travelTimeline: [
      { period: '04:30–06:30', scale: 'hour', pattern: 'Empty NH-16 and clear Chennai entry.', advice: 'Fastest window; about 90 minutes to central Chennai.' },
      { period: '06:00–07:00', scale: 'hour', pattern: 'Sri City first-shift movement around the adjoining gates.', advice: 'Allow ten extra minutes if the pickup is SEZ-side.' },
      { period: '08:00–10:30', scale: 'hour', pattern: 'Redhills–Madhavaram congestion on the Chennai approach.', advice: 'Add 30–45 minutes or depart earlier.' },
      { period: '11:00–16:00', scale: 'hour', pattern: 'Predictable highway running.', advice: 'Good window for meetings and hospital appointments.' },
      { period: '17:30–20:30', scale: 'hour', pattern: 'Chennai evening peak plus second-shift change.', advice: 'Avoid for airport departures.' },
      { period: '22:00–04:00', scale: 'hour', pattern: 'Free-flowing highway; ₹250 night surcharge applies.', advice: 'Best for red-eye international departures.' },
      { period: 'November–February', scale: 'season', pattern: 'Tada Falls trekking season and weekend tourist load.', advice: 'Book weekend vehicles two days ahead.' },
      { period: 'October–December', scale: 'season', pattern: 'North-east monsoon slows the Redhills–Manali stretch.', advice: 'Add a 20-minute buffer to airport departures.' },
    ],
    travelPurposes: [
      { purpose: 'Airport connections', who: 'Sri City staff, corridor families and trekkers flying out of Chennai', typicalTrip: 'Tada → MAA Terminal 1 / 4 (domestic) or Terminal 2 (international), sedan, about 2 hours' },
      { purpose: 'Industrial and shift travel', who: 'Sri City SEZ employees and vendor teams living Tada-side', typicalTrip: 'Tada → SEZ gate or Chennai city, shift-timed, GST-invoiced' },
      { purpose: 'Weekend tourism', who: 'Chennai and Bengaluru trekking groups', typicalTrip: 'Tada Falls with waiting, then Chennai drop' },
      { purpose: 'Inter-state relocation', who: 'Households moving across the AP-TN border', typicalTrip: 'Tempo Traveller with luggage, single trip' },
      { purpose: 'Medical travel', who: 'Tada and Varadaiahpalem families using Chennai hospitals', typicalTrip: 'Sedan with same-day waiting and return' },
    ],
    intentMatrix: [
      { intent: 'Fare', sampleQuery: 'Tada to Chennai taxi fare', coveredBy: 'Quick facts · Fare inclusions', covered: true },
      { intent: 'Travel time', sampleQuery: 'How long from Tada to Chennai by car', coveredBy: 'Transportation timeline · Quick facts', covered: true },
      { intent: 'Airport', sampleQuery: 'Tada to Chennai airport taxi', coveredBy: 'Airport transfer section · Terminal guidance', covered: true },
      { intent: 'Border rules', sampleQuery: 'AP TN border permit Tada taxi', coveredBy: 'Border logistics section · Misconceptions', covered: true },
      { intent: 'Permit rules', sampleQuery: 'Is inter-state permit extra from Tada', coveredBy: 'Fare inclusions · Border decision tree', covered: true },
      { intent: 'Tourism', sampleQuery: 'Tada Falls cab from Chennai with waiting', coveredBy: 'Landmark intelligence · Trekking decision tree', covered: true },
      { intent: 'Industrial pickup', sampleQuery: 'Sri City gate pickup from Tada', coveredBy: 'Industrial ecosystem · Nearby coverage', covered: true },
      { intent: 'Mode comparison', sampleQuery: 'Tada to Chennai train or taxi', coveredBy: 'Mode comparison table · Misconceptions', covered: true },
      { intent: 'Alternate airport', sampleQuery: 'Tada to Tirupati Renigunta airport taxi', coveredBy: 'Airport choice section', covered: true },
      { intent: 'Night travel', sampleQuery: 'Late night taxi Tada to Chennai', coveredBy: 'Timeline · Night decision tree', covered: true },
      { intent: 'Corporate billing', sampleQuery: 'GST invoice taxi Tada Chennai', coveredBy: 'Trust policies · Border decision tree', covered: true },
    ],
    travellerChain: {
      visitor: 'Sri City staff living Tada-side, trekking groups, corridor families, inter-state relocations',
      purpose: 'Airport connection, shift travel, weekend tourism, medical and relocation travel',
      destination: 'Chennai city, MAA terminals, Central and Egmore stations, OMR IT corridor',
      vehicle: 'Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)',
      travelTime: '1 hr 45 min – 2 hr for 85 km via NH-16',
      route: 'Tada → AP-TN checkpost → Gummidipoondi → Redhills → Madhavaram → Chennai / ORR → GST Road → MAA',
      nearbyEntities: ['Sri City', 'Sullurupeta', 'Varadaiahpalem', 'Gummidipoondi', 'Pulicat Lake', 'Naidupeta'],
      relatedPages: [
        { label: 'Chennai to Tada taxi', href: '/chennai-to-tada-taxi' },
        { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
        { label: 'Sullurupeta to Chennai taxi', href: '/sullurupeta-to-chennai-taxi' },
        { label: 'Gummidipoondi to Chennai taxi', href: '/gummidipoondi-to-chennai-taxi' },
        { label: 'Chennai airport transfers', href: '/chennai-airport-taxi' },
      ],
    },
    evidenceRefs: [
      'tada-place',
      'tada-falls',
      'nh16-corridor',
      'ap-tn-border-tada',
      'chennai-orr',
      'maa-iata',
      'maa-terminals',
      'renigunta-airport',
      'sri-city-sez',
      'sullurupeta-place',
      'sullurupeta-station',
      'pulicat-lake',
      'apsrtc-services',
      'gummidipoondi-place',
      'fp-flat-fare',
      'fp-border-clearance',
      'fp-night-surcharge',
      'fp-airport-waiting',
      'fp-predawn-run',
      'fp-app-cab-gap',
      'fp-monsoon-buffer',
      'fp-gst-invoice',
      'fp-driver-verification',
    ],
    knowledgeVersion: {
      assetVersion: '3.1',
      knowledgePack: 'KP-2026-08',
      packs: { airport: 'A5', industrial: 'I2', tourism: 'TR1', railway: 'R2', corporate: 'C2' },
    },
    knowledgeGaps: [
      { question: 'What is the current published AP-TN commercial permit fee at the Tada checkpost?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — pending RTO confirmation' },
      { question: 'Is the Tada Falls approach road open through the full monsoon each year?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — seasonal survey' },
      { question: 'Are EV charging points available at or near the Tada toll plaza?', answered: false, citationReady: false, needsMoreData: true, owner: 'ops — corridor survey' },
      { question: 'What is the current APSRTC bus frequency between Tada and Chennai?', answered: false, citationReady: false, needsMoreData: true, owner: 'content — verify with operator timetable' },
    ],
    advisories: [
      { kind: 'Border', status: 'Always applicable', note: 'Tada sits on the state line itself, so every trip crosses the checkpost — the e-permit is raised at booking and passengers pay nothing on the road.' },
      { kind: 'Seasonal', status: 'Active November–February', note: 'Tada Falls trekking weekends increase demand; book vehicles two days ahead for Saturday and Sunday pickups.' },
      { kind: 'Fare', status: 'Current', note: 'Corridor fares are flat and reviewed periodically. The figures on this page are the live dispatch rates; no surge is applied at any hour.' },
    ],
  },
};

export const reverseRouteSlugs = Object.keys(reverseRouteMap);
