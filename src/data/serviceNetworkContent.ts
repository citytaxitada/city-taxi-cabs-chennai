// Phase 2.5 — Enterprise Service Network Knowledge Hub content.
//
// Single source of truth for the /service-network authority page. Purely
// factual (no marketing superlatives) so it satisfies EEAT + Helpful
// Content policies and can be safely cited by Google AI Overviews,
// ChatGPT, Gemini, Claude and Perplexity.
//
// Snippet-length budgets (enforced by scripts/audit-snippet-length.mjs):
//   - summary        : 60-80 words
//   - quickFacts     : < 120 words total
//   - keyTakeaways   : 3-5 bullets
//   - checklist      : <= 11 bullets

export interface CoverageGroup {
  key: string;
  label: string;
  intro: string;
  items: Array<{ name: string; href?: string; note?: string }>;
}

export const serviceNetworkContent = {
  path: "/service-network",
  breadcrumbLabel: "Service Network",

  hero: {
    kicker: "Enterprise Knowledge Hub",
    h1: "Service Network — Cabs Chennai Transportation Coverage",
    lede:
      "Cabs Chennai operates a single, dispatch-managed transportation network that connects Chennai city, 30+ Chennai localities, 23 Tamil Nadu district hubs, six regional airports, major railway junctions, industrial corridors, pilgrimage circuits, medical destinations and corporate travel routes. This page explains how that network is organised so travellers, corporate coordinators and answer engines can locate the correct service surface without ambiguity.",
  },

  // 4 pairs, ~40 words total — stays inside the 120-word Quick Facts budget.
  quickFacts: [
    { label: "Chennai Localities Served", value: "30+ curated pickup zones" },
    { label: "Tamil Nadu Districts", value: "23 indexable district hubs" },
    { label: "Airports Covered", value: "MAA · TRZ · IXM · CJB · TCR · PNY" },
    { label: "Dispatch Coverage", value: "24 × 7, single control room" },
  ],

  // 4 bullets, each within the 8-18 word budget.
  keyTakeaways: [
    "One dispatch model routes every airport, outstation, corporate and pilgrimage trip through a single control room.",
    "Coverage is organised as Tamil Nadu → districts → Chennai zones → localities → routes → booking surfaces.",
    "Every district hub links to its Chennai origin route, nearest airport, railway junction and travel-suitability notes.",
    "Corporate, medical, pilgrimage and tourism corridors reuse the same fleet, driver pool and verification stack.",
  ],

  // 74 words — fits the 60-80 word Summary budget.
  summary:
    "The Cabs Chennai service network is a single-operator transportation hub covering Chennai city, more than 30 Chennai localities, 23 Tamil Nadu district authority pages, six regional airports and the major railway junctions of South India. It supports airport transfers, one-way drops, round trips, corporate employee transport, medical travel, pilgrimage circuits and tourism routes from a shared fleet of verified sedans, SUVs and tempo travellers, dispatched around the clock from one control room.",

  // 8 bullets — well under the 11-bullet checklist budget.
  checklist: [
    "Confirm the pickup locality is inside the 30+ Chennai coverage list.",
    "Identify the destination district hub or route page for accurate fare.",
    "Select the correct vehicle class — sedan, SUV or tempo — for group size.",
    "For airport transfers, share the flight number to enable arrival tracking.",
    "For corporate travel, request a monthly GST invoice at booking time.",
    "For pilgrimage trips, verify darshan timings and temple parking rules.",
    "For medical travel, pre-declare mobility needs so the vehicle is prepared.",
    "Keep a copy of the trip confirmation for toll and inter-state permits.",
  ],

  coverageHierarchy: [
    { level: "Tamil Nadu", detail: "Umbrella service area — every trip originates or terminates inside TN or the neighbouring Puducherry, Andhra Pradesh and Karnataka; Kerala is a one-way drop-off destination only." },
    { level: "Districts", detail: "23 indexable district authority hubs (Coimbatore, Madurai, Trichy, Salem, Vellore, and 18 more)." },
    { level: "Chennai Zones", detail: "Airport corridor, OMR, GST, Central, North, West and South Chennai." },
    { level: "Localities", detail: "30+ curated Chennai pickup areas with pin codes and landmark stops." },
    { level: "Routes", detail: "50+ Chennai-origin outstation routes plus reverse-direction satellite-city routes." },
    { level: "Booking Surfaces", detail: "Website, WhatsApp (+91 84282 97982), phone and corporate travel desks." },
  ],

  // Chennai locality zones (grouped in the page from chennaiLocalities.ts).
  chennaiZones: [
    { key: "airport-corridor", label: "Airport Corridor", note: "Chromepet, Pallavaram, Meenambakkam, Tambaram, Guindy." },
    { key: "omr", label: "OMR / IT Corridor", note: "Perungudi, Thoraipakkam, Sholinganallur, Navalur, Siruseri." },
    { key: "gst", label: "GST Road", note: "Tambaram, Chromepet, Pallavaram, Vandalur." },
    { key: "central", label: "Central Chennai", note: "T. Nagar, Nungambakkam, Egmore, Kilpauk, Mylapore." },
    { key: "north", label: "North Chennai", note: "Perambur, Tondiarpet, Royapuram, Ennore, Kolathur." },
    { key: "west", label: "West Chennai", note: "Anna Nagar, Vadapalani, Ashok Nagar, Porur, Mogappair." },
    { key: "south", label: "South Chennai", note: "Adyar, Velachery, Besant Nagar, Pallikaranai, Medavakkam." },
  ],

  airports: {
    label: "Airport Network",
    intro: "Direct pickups and drops at every scheduled-service airport within taxi range of Chennai.",
    items: [
      { name: "Chennai International Airport (MAA)", href: "/airport-transfers", note: "Primary hub · 24/7 flight tracking." },
      { name: "Tiruchirappalli Airport (TRZ)", href: "/tamil-nadu/tiruchirappalli", note: "Trichy district hub · international departures." },
      { name: "Madurai Airport (IXM)", href: "/tamil-nadu/madurai", note: "Southern TN entry · temple-tour hub." },
      { name: "Coimbatore Airport (CJB)", href: "/tamil-nadu/coimbatore", note: "Kongu belt · Ooty & Kodaikanal gateway." },
      { name: "Tuticorin Airport (TCR)", href: "/tamil-nadu/thoothukudi", note: "Nearest air link to Tirunelveli & Kanyakumari." },
      { name: "Puducherry Airport (PNY)", href: "/chennai-to-pondicherry-taxi", note: "Limited regional flights · ECR corridor." },
    ] as CoverageGroup["items"],
  },

  railways: {
    label: "Railway Network",
    intro: "Doorstep pickup and drop at the major railway junctions used for Chennai-origin travel.",
    items: [
      { name: "MGR Chennai Central" },
      { name: "Chennai Egmore" },
      { name: "Tambaram Junction" },
      { name: "Katpadi Junction", href: "/tamil-nadu/vellore" },
      { name: "Tiruchirappalli Junction", href: "/tamil-nadu/tiruchirappalli" },
      { name: "Madurai Junction", href: "/tamil-nadu/madurai" },
      { name: "Coimbatore Junction", href: "/tamil-nadu/coimbatore" },
      { name: "Salem Junction", href: "/tamil-nadu/salem" },
    ] as CoverageGroup["items"],
  },

  industrial: {
    label: "Industrial Network",
    intro: "Employee transport, vendor movement, factory-visit and executive travel across Chennai's industrial corridors.",
    items: [
      { name: "Sri City SEZ", href: "/sri-city" },
      { name: "Mahindra World City" },
      { name: "SIPCOT Oragadam" },
      { name: "Foxconn Sriperumbudur" },
      { name: "OMR IT Corridor", href: "/chennai/omr" },
      { name: "Guindy Industrial Estate", href: "/chennai/guindy" },
      { name: "Ambattur Industrial Estate" },
      { name: "TIDEL Park" },
    ] as CoverageGroup["items"],
  },

  pilgrimage: {
    label: "Pilgrimage Network",
    intro: "Temple-suitable vehicles with drivers experienced in darshan queues, parking rules and same-day return schedules.",
    items: [
      { name: "Tirupati & Tirumala", href: "/chennai-to-tirupati-taxi" },
      { name: "Rameswaram", href: "/tamil-nadu/ramanathapuram" },
      { name: "Velankanni", href: "/tamil-nadu/nagapattinam" },
      { name: "Palani" },
      { name: "Madurai Meenakshi", href: "/tamil-nadu/madurai" },
      { name: "Kanchipuram", href: "/chennai-to-kanchipuram-taxi" },
      { name: "Chidambaram", href: "/tamil-nadu/cuddalore" },
      { name: "Kumbakonam & Navagraha Circuit", href: "/tamil-nadu/thanjavur" },
    ] as CoverageGroup["items"],
  },

  tourism: {
    label: "Tourism Network",
    intro: "Weekend and multi-day itineraries to the leisure destinations most booked from Chennai.",
    items: [
      { name: "Mahabalipuram", href: "/chennai-to-mahabalipuram-taxi" },
      { name: "Pondicherry", href: "/chennai-to-pondicherry-taxi" },
      { name: "Yelagiri", href: "/tamil-nadu/tirupathur" },
      { name: "Yercaud", href: "/tamil-nadu/salem" },
      { name: "Kodaikanal", href: "/chennai-to-kodaikanal-taxi" },
      { name: "Courtallam", href: "/tamil-nadu/tenkasi" },
      { name: "Kanyakumari", href: "/tamil-nadu/kanniyakumari" },
    ] as CoverageGroup["items"],
  },

  medical: {
    label: "Medical Travel",
    intro: "Priority dispatch, wheelchair-friendly vehicles on request and quiet-ride drivers for hospital visits.",
    items: [
      { name: "CMC Vellore", href: "/tamil-nadu/vellore" },
      { name: "Apollo Hospitals Chennai" },
      { name: "MIOT International" },
      { name: "SRMC Porur", href: "/chennai/porur" },
      { name: "Sankara Nethralaya" },
      { name: "Government General Hospital" },
    ] as CoverageGroup["items"],
  },

  corporate: {
    label: "Corporate Travel",
    intro: "GST-compliant billing, dedicated account managers and monthly ledgers for enterprise coordinators.",
    items: [
      { name: "Employee transportation", href: "/corporate-cab-chennai" },
      { name: "Factory shift transport", href: "/sri-city-employee-transport" },
      { name: "Industrial visits", href: "/sri-city-factory-visit-taxi" },
      { name: "Corporate airport transfers", href: "/airport-transfers" },
      { name: "Executive travel", href: "/sri-city-executive-cab" },
      { name: "Night-shift & 24-hour cabs", href: "/night-taxi-chennai" },
    ] as CoverageGroup["items"],
  },

  routeNetwork: {
    label: "Route Network",
    intro: "Cross-linked to the existing route pages — no duplicate content is created here.",
    groups: [
      {
        heading: "Most Popular",
        links: [
          { name: "Chennai → Pondicherry", href: "/chennai-to-pondicherry-taxi" },
          { name: "Chennai → Tirupati", href: "/chennai-to-tirupati-taxi" },
          { name: "Chennai → Bangalore", href: "/chennai-to-bangalore-taxi" },
          { name: "Chennai → Vellore", href: "/chennai-to-vellore-taxi" },
        ],
      },
      {
        heading: "Airport Routes",
        links: [
          { name: "Chennai Airport → Pondicherry", href: "/chennai-airport-to-pondicherry-taxi" },
          { name: "Chennai Airport → Sri City", href: "/chennai-airport-to-sri-city" },
          { name: "Airport Drop Taxi", href: "/chennai-airport-drop-taxi" },
        ],
      },
      {
        heading: "Long-Distance",
        links: [
          { name: "Chennai → Madurai", href: "/chennai-to-madurai-taxi" },
          { name: "Chennai → Coimbatore", href: "/chennai-to-coimbatore-taxi" },
          { name: "Chennai → Kanyakumari", href: "/chennai-to-kanyakumari-taxi" },
          { name: "Chennai → Rameswaram", href: "/chennai-to-rameswaram-taxi" },
        ],
      },
      {
        heading: "Weekend & Pilgrimage",
        links: [
          { name: "Chennai → Kanchipuram", href: "/chennai-to-kanchipuram-taxi" },
          { name: "Chennai → Mahabalipuram", href: "/chennai-to-mahabalipuram-taxi" },
          { name: "Chennai → Ooty", href: "/chennai-to-ooty-taxi" },
          { name: "Chennai → Kodaikanal", href: "/chennai-to-kodaikanal-taxi" },
        ],
      },
    ],
  },

  glossary: [
    { term: "Dispatch Model", definition: "Single control-room allocation of a verified driver and vehicle to a confirmed booking." },
    { term: "Coverage Matrix", definition: "The mapping of a locality or district to the routes, airports and railway junctions it serves." },
    { term: "Corridor", definition: "A named travel axis — for example the OMR IT corridor or the ECR tourism corridor." },
    { term: "Reverse-Direction Route", definition: "A trip that begins outside Chennai and terminates inside the Chennai coverage zone." },
    { term: "Service Area", definition: "The geographic polygon in which pickup, drop and inter-city trips are dispatched." },
  ],

  timeline: [
    { year: "2015", event: "Cabs Chennai founded — outstation and airport transfers." },
    { year: "2018", event: "Corporate travel desk launched with GST invoicing." },
    { year: "2021", event: "Sri City industrial corridor coverage added." },
    { year: "2024", event: "23-district Tamil Nadu authority hub network published." },
    { year: "2026", event: "Enterprise Service Network knowledge hub consolidated at /service-network." },
  ],

  workflow: [
    { step: "1. Enquiry", detail: "Customer submits a booking request via website, WhatsApp or phone." },
    { step: "2. Verification", detail: "Dispatch validates pickup locality, destination, vehicle class and timing." },
    { step: "3. Allocation", detail: "A verified driver and vehicle are assigned from the shared fleet." },
    { step: "4. Confirmation", detail: "Driver details, vehicle number and fare breakdown are shared on WhatsApp." },
    { step: "5. Trip", detail: "GPS-tracked pickup, in-trip support and toll-inclusive fare execution." },
    { step: "6. Invoice", detail: "GST-compliant invoice and trip receipt issued after completion." },
  ],

  faqs: [
    {
      question: "What areas does the Cabs Chennai service network cover?",
      answer:
        "The network covers Chennai city, 30+ Chennai localities, 23 Tamil Nadu district hubs, six regional airports (MAA, TRZ, IXM, CJB, TCR, PNY), the major railway junctions of South India, plus industrial, pilgrimage, medical and tourism corridors originating from Chennai.",
    },
    {
      question: "Is /service-network a booking page?",
      answer:
        "No. /service-network is a knowledge hub that explains how the transportation network is organised. Bookings are placed on the destination-specific route, locality or service pages linked from this hub, or directly on WhatsApp at +91 84282 97982.",
    },
    {
      question: "Which airports are supported?",
      answer:
        "Chennai (MAA) is the primary hub. The network also serves Tiruchirappalli (TRZ), Madurai (IXM), Coimbatore (CJB), Tuticorin (TCR) and Puducherry (PNY) with flight-tracked pickups.",
    },
    {
      question: "Does the same fleet handle corporate, medical and pilgrimage trips?",
      answer:
        "Yes. A shared, verified fleet of sedans, SUVs and tempo travellers is dispatched from a single control room, with vehicle class and driver profile matched to the trip type — corporate, medical, pilgrimage or tourism.",
    },
    {
      question: "How is this page different from the individual route and locality pages?",
      answer:
        "Route, locality and district pages are the transactional surfaces for a specific origin-destination pair. /service-network is the parent knowledge hub that links them together and explains the overall coverage model.",
    },
  ],
};

export type ServiceNetworkContent = typeof serviceNetworkContent;
