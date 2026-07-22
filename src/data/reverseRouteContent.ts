// Reverse-direction route content (origin → Chennai).
// Mirrors routeContent.ts but for inbound trips from satellite cities INTO Chennai.
// Each entry produces a /{origin}-to-chennai-taxi page with unique 700+ word content,
// reciprocally cross-linked with the forward /chennai-to-{origin}-taxi page.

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
      'Sri City SEZ Gate-1 (FoxConn, Kobelco, Cadbury, Mondelez)',
      'Sri City Gate-2 (Krea University, Isuzu, Pepsico)',
      'Krea University academic and residential blocks',
      'Sri City Phase-3 industrial blocks',
      'Tada township and Tada toll plaza',
      'Sullurupeta railway station and bus stand',
      'Naidupeta industrial zone (15 km north)',
    ],
    highlights: [
      'Door-to-door Sri City SEZ pickup at any factory gate',
      'Krea University drop to Chennai with luggage handling',
      'Chennai International Airport (MAA) drop available 24/7',
      'Corporate billing with GST invoice for FoxConn, Pepsico, Isuzu and other SEZ tenants',
      'Flat all-inclusive fare — no hidden tolls or driver bata',
      'Pre-dawn departures for early morning flights from MAA',
    ],
    routeDescription:
      'Booking a Sri City to Chennai taxi is the most convenient way to travel between the Sri City SEZ and Chennai city or Chennai International Airport (MAA). The 100 km drive via NH-16 (the Chennai-Kolkata Highway) takes about 2 hours outside rush hour and 2.5 hours during peak traffic. Our drivers are familiar with every gate of the Sri City Special Economic Zone — FoxConn, Mondelez, Kobelco, Cadbury, Pepsico, Isuzu and the Krea University campus — and offer door-to-door pickup from your factory, hostel or guest house. Common drop points in Chennai include the airport, T-Nagar, OMR IT corridor, Anna Nagar, Egmore and Central railway stations. The fare is fully transparent: ₹3,000 for a sedan (Swift Dzire, Etios, Ciaz), ₹5,500 for an SUV (Innova Crysta, Ertiga) and ₹11,500 for a Tempo Traveller — all inclusive of toll, GST and driver bata. We accept cash, UPI, credit card and corporate invoicing. Same all-inclusive flat rate applies regardless of pickup gate within the Sri City SEZ.',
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
          'Yes. The ₹3,000 sedan / ₹5,500 SUV flat fare applies whether pickup is from FoxConn, Mondelez, Pepsico, Isuzu, Cadbury, Kobelco, Krea University or any other Sri City SEZ address — no per-gate surcharge.',
      },
      {
        question: 'Do you offer GST invoice for corporate booking?',
        answer:
          'Yes. We issue a fully GST-compliant tax invoice in your company name (FoxConn, Mondelez, Pepsico, Isuzu, Krea University, etc.) usable for travel reimbursement. Corporate accounts also get monthly billing and dedicated account manager.',
      },
      {
        question: 'How long does Sri City to Chennai drive take?',
        answer:
          '2 hours on NH-16 outside rush hour. Add 30–60 minutes during 08:00–10:30 morning peak and 17:00–20:00 evening peak around Chennai entry. Pre-dawn departures (04:00–06:00) often complete the drive in 90 minutes.',
      },
      {
        question: 'Can I pay in cash to the driver?',
        answer:
          'Yes. Cash, UPI (PhonePe, Google Pay, Paytm), Visa/Mastercard and corporate invoicing are all accepted. International cards have a transparent 4% gateway fee; UPI and cash are zero-surcharge.',
      },
    ],
    tldr:
      'Sri City to Chennai taxi is a 100 km, 2-hour flat-fare drop via NH-16. Sedan ₹3,000, SUV ₹5,500, Tempo Traveller ₹11,500 — inclusive of toll, GST and driver bata. Door-to-door from any Sri City SEZ gate (Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg\'s, Panasonic, Havells) and Krea University; MAA airport terminal drop included 24×7.',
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
        'Flat ₹3,000 sedan / ₹5,500 SUV from any Sri City SEZ gate — Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\'s, Panasonic, Havells, Blue Star, Thermax — or Krea University to any Chennai drop point.',
        'MAA airport drop takes 2 hr – 2 hr 15 min via NH-16 and the Chennai Outer Ring Road (ORR); leave Sri City 4 hours before international, 3 hours before domestic departures.',
        'Krea University Sri City campus pickups connect directly with the Krea admin office at Alwarpet, Chennai — same flat fare, no per-address surcharge.',
        'IIIT Sri City, IFMR, Chinmaya Vidyalaya and Accord School are supported campus pickup zones at the standard flat corridor rate.',
        'GST-compliant tax invoices for corporate booking accepted by all major Sri City SEZ tenants and Krea University finance office.',
      ],
      summary:
        'City Cabs Chennai operates a 24×7 flat-fare drop taxi between Sri City (Tirupati district, Andhra Pradesh) and Chennai via NH-16. The 100 km corridor connects the Sri City Special Economic Zone — home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\'s, Panasonic, Havells, Blue Star, Thermax — and Krea University to Chennai International Airport (MAA), OMR, T-Nagar and Central/Egmore stations. Sedan is ₹3,000, SUV ₹5,500 and Tempo Traveller ₹11,500, fully inclusive of NH-16 toll, AP-TN inter-state permit, GST and driver bata.',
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
            'Yes. The ₹3,200 sedan / ₹5,800 SUV airport fare applies uniformly from Krea University, IIIT Sri City, IFMR, and any SEZ tenant address including Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\'s, Panasonic, Havells, Blue Star or Thermax — no per-gate surcharge.',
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
      'Gummidipoondi SIPCOT industrial estate',
      'Gummidipoondi railway station',
      'Gummidipoondi bus stand and town centre',
      'Gummidipoondi Town Panchayat office area',
      'BHEL Ranipet factory campuses',
      'Surrounding industrial blocks (Kavaraipettai, Elavur)',
    ],
    highlights: [
      'Door-to-door Gummidipoondi SIPCOT pickup',
      'Chennai airport (MAA) drop within 75 minutes',
      'Affordable flat fare for daily commuters',
      'GST corporate billing for SIPCOT tenants',
      '24×7 service for shift workers',
      'Tempo Traveller available for factory transport groups',
    ],
    routeDescription:
      'Book a Gummidipoondi to Chennai taxi for a 60 km, 1.5-hour drive via NH-16. Gummidipoondi is a major industrial town in Tiruvallur district, home to a large SIPCOT estate hosting chemical, automotive and engineering manufacturers. Our cabs offer door-to-door pickup from any SIPCOT factory gate, the railway station, the bus stand or any residential address. Most travelers head to Chennai International Airport (MAA), the OMR/Sholinganallur IT corridor, T-Nagar shopping district, Anna Nagar, or the Central and Egmore railway stations. The flat fare is ₹1,800 sedan / ₹2,800 SUV / ₹7,500 Tempo Traveller — fully inclusive of toll, GST and driver bata. Cash, UPI, credit card and corporate GST invoicing accepted.',
    bestTimeToTravel:
      'Off-peak windows (06:30–07:30 and 14:00–16:00) are quickest. Avoid 08:30–10:30 and 17:30–20:00 when Chennai entry traffic at Madhavaram and Manali backs up. For early MAA airport flights, leave Gummidipoondi 3 hours before international and 2.5 hours before domestic.',
    popularStops: [
      'Kavaraipettai',
      'Elavur',
      'Ponneri bypass',
      'Tondiarpet',
      'Manali junction',
      'Madhavaram entry',
    ],
    faqs: [
      {
        question: 'What is the cab fare from Gummidipoondi to Chennai?',
        answer:
          'Gummidipoondi to Chennai sedan is ₹1,800 and SUV is ₹2,800 — fully inclusive of toll, GST and driver bata. Tempo Traveller for groups is ₹7,500. Flat fare from any SIPCOT factory gate, railway station or town address.',
      },
      {
        question: 'Can I get pickup from Gummidipoondi SIPCOT factories?',
        answer:
          'Yes. Door-to-door pickup from any SIPCOT factory gate is included in the fare. Drivers know the SIPCOT estate layout and can reach specific units on request — useful for shift-end airport drops or executive transfers to Chennai.',
      },
      {
        question: 'Do you drop at Chennai International Airport (MAA)?',
        answer:
          'Yes — Gummidipoondi to MAA terminal drop is included in the standard fare. The drive takes about 75 minutes outside rush hour. We recommend leaving 2.5 hours before domestic departures and 3 hours before international.',
      },
      {
        question: 'Is there a fixed monthly contract for daily commuters?',
        answer:
          'Yes. We offer monthly commute contracts at discounted per-trip rates for daily Gummidipoondi-Chennai or SIPCOT-OMR/Sholinganallur commuters. Contact us with route details for a custom quote.',
      },
      {
        question: 'Can I book at short notice for late-night travel?',
        answer:
          '24×7 booking is available — typical pickup confirmation in 15–30 minutes. A flat ₹250 night surcharge applies between 22:00 and 06:00.',
      },
      {
        question: 'Do you offer GST invoice for SIPCOT corporate booking?',
        answer:
          'Yes. We issue GST-compliant tax invoices for all SIPCOT tenants, usable for travel reimbursement and accounting.',
      },
    ],
    tldr:
      'Gummidipoondi to Chennai taxi is a 60 km, 75-minute NH-16 drop. Flat sedan fare ₹1,800, SUV ₹2,800 — inclusive of toll, GST and driver bata. Door-to-door from any SIPCOT gate, station or town address; MAA airport terminal drop included 24/7.',
    dateModified: '2026-07-20',
    aiStack: {
      quickFacts: [
        { label: 'Distance', value: '60 km via NH-16' },
        { label: 'Drive time', value: '1 hr 15 min – 1 hr 30 min' },
        { label: 'Sedan (flat)', value: '₹1,800' },
        { label: 'SUV (flat)', value: '₹2,800' },
        { label: 'MAA airport', value: 'Terminals 1 / 2 / 4 all served' },
        { label: 'Toll (NH-16)', value: '₹80–120 · included' },
        { label: 'Availability', value: '24×7 · GPS-tracked' },
        { label: 'Payment', value: 'Cash · UPI · Card · GST invoice' },
      ],
      keyTakeaways: [
        'Flat ₹1,800 sedan / ₹2,800 SUV from any SIPCOT gate, Gummidipoondi railway station or town address to any Chennai drop point.',
        'MAA airport drop takes 75–90 minutes outside rush hour; leave 3 hours before international, 2.5 hours before domestic departures.',
        'Route passes Kavaraipettai and Ponneri — both are supported pickup zones at the same flat NH-16 corridor rate.',
        'Monthly commute contracts available for SIPCOT–OMR / Sholinganallur daily commuters at discounted per-trip pricing.',
        'GST-compliant tax invoices for SIPCOT tenants (Britannia, Saint-Gobain, Yamaha, Hyundai vendor units) accepted for reimbursement.',
      ],
      summary:
        'City Cabs Chennai runs a 24×7 flat-fare drop taxi between Gummidipoondi (Tiruvallur district) and Chennai via NH-16. The 60 km northbound corridor connects the SIPCOT industrial estate, Kavaraipettai and Ponneri to Chennai International Airport (MAA), OMR and Central/Egmore stations. Sedan is ₹1,800, SUV ₹2,800 and Tempo Traveller ₹7,500 — fully inclusive of toll, GST and driver bata. Bookings by phone, WhatsApp or website confirm in 15–30 minutes.',
      checklist: [
        'Note SIPCOT gate number, unit name and pickup landmark before booking.',
        'Share your flight number so the driver tracks MAA arrivals in real time.',
        'For 22:00–06:00 pickups budget a flat ₹250 night surcharge.',
        'Leave 3 hours before international and 2.5 hours before domestic MAA departures.',
        'Request a GST invoice at booking time if you need corporate reimbursement.',
        'Prefer UPI or cash to skip the 3.5% card gateway fee.',
      ],
    },
    airportSection: {
      distance: '62 km',
      duration: '1 hr 30 min – 1 hr 45 min',
      sedanFare: '2,100',
      suvFare: '3,200',
      passage:
        'Gummidipoondi to Chennai International Airport (MAA) is 62 km via NH-16 south to Madhavaram, then the Chennai Outer Ring Road (ORR) west to Nemilichery and the GST Road exit into the airport. Door-to-door drive time is 1 hr 30 min – 1 hr 45 min outside peak. City Cabs Chennai charges a flat ₹2,100 sedan and ₹3,200 SUV, inclusive of toll, GST and driver bata. Drivers hold live flight tracking for both Terminal 1 (Domestic) and Terminal 4 (International Departures).',
      terminals: [
        { terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' },
        { terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside' },
        { terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' },
      ],
      buffers: {
        international: 'Leave Gummidipoondi 3 hours before international departure (2 hr drive + 1 hr check-in / immigration).',
        domestic: 'Leave Gummidipoondi 2 hr 30 min before domestic departure (1 hr 30 min drive + 60 min check-in / security).',
      },
      approachRoute:
        'NH-16 south → Redhills → Madhavaram → Outer Ring Road (ORR) west → Nemilichery → GST Road → Airport Approach Road. This bypasses inner Chennai and is fastest 22:00–08:00.',
      faqs: [
        {
          question: 'How much does a Gummidipoondi to Chennai Airport taxi cost?',
          answer:
            'Gummidipoondi to MAA airport is ₹2,100 for a sedan (Swift Dzire, Etios) and ₹3,200 for an SUV (Innova / Ertiga) — fully inclusive of NH-16 toll, GST, driver bata and terminal parking. No surge pricing; the fare is fixed at booking.',
        },
        {
          question: 'How long does the Gummidipoondi to MAA drive take?',
          answer:
            '1 hr 30 min – 1 hr 45 min outside rush hour via NH-16 and the Chennai Outer Ring Road (ORR). Pre-dawn (04:00–06:00) drives often finish in 75 minutes. Add 30–45 minutes during 08:30–10:30 and 17:30–20:00 peaks.',
        },
        {
          question: 'Which MAA terminal will the driver drop me at?',
          answer:
            'Share your PNR or airline. City Cabs drops at Terminal 1 for domestic flights (IndiGo, Air India Express, Akasa) and Terminal 4 for international departures (Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines). Arrivals from both use the T2 kerbside pickup lane.',
        },
        {
          question: 'Do you track my incoming flight for airport pickup?',
          answer:
            'Yes. Share your flight number at booking and the driver monitors AAI live status. Pickup time auto-adjusts for delays with no extra waiting charge. Meet-and-greet with name board is included at T2 arrivals kerb.',
        },
        {
          question: 'Is the Gummidipoondi to MAA fare the same for early morning red-eye flights?',
          answer:
            'The base ₹2,100 sedan / ₹3,200 SUV fare applies 06:00–22:00. Between 22:00 and 06:00 a flat ₹250 night surcharge is added — this is disclosed upfront and no other charges are levied.',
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
          'Kavaraipettai is a small town on NH-16, 10 km south of Gummidipoondi and part of the same SIPCOT industrial belt. City Cabs Chennai serves Kavaraipettai as an anchored pickup zone under the Gummidipoondi flat-fare structure: ₹1,700 sedan to any Chennai drop and ₹2,000 sedan to MAA airport, both inclusive of toll and GST. Drive to MAA takes 1 hr 20 min via NH-16 south and the Outer Ring Road.',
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
          'Ponneri is a Tiruvallur district town on GNT Road / NH-16, 45 km north of Chennai. City Cabs Chennai operates a Ponneri branch (near the railway station on GNT Road) and offers flat sedan drops at ₹1,500 to any Chennai address and ₹1,800 to Chennai International Airport (MAA) — 52 km / 1 hr 10 min via NH-16 and the Outer Ring Road. LNG College, Ponneri railway station and the bus stand are covered pickup zones.',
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
          'Sri City is a 7,500-acre multi-product SEZ 15 km south of Sullurupeta on NH-16, hosting Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\'s, Panasonic, Havells, Blue Star, Thermax and Krea University. City Cabs Chennai covers all SEZ gates and the Krea campus at ₹3,000 sedan to Chennai and ₹3,400 sedan to MAA airport — inclusive of AP-TN permit, toll and GST. GST-invoiced corporate billing available for SEZ tenants.',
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
          'Sri City is a multi-product Special Economic Zone adjoining Tada, home to Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\'s, Panasonic, Havells, Blue Star, Thermax and Krea University. City Cabs Chennai serves Sri City at ₹3,000 sedan to any Chennai drop and ₹3,200 sedan to MAA airport, inclusive of NH-16 toll, AP-TN permit and GST. Every SEZ gate, Krea University, IIIT Sri City and IFMR are covered pickup zones at the same flat rate.',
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
