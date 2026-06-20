// Patch 2: Chennai → Destination fare cluster data
// Used by FareClusterPage template to generate 7 indexable fare pages.

export interface FareDestination {
  slug: string;                  // url slug, e.g. "bangalore"
  destination: string;           // display name, e.g. "Bangalore"
  routeSlug: string;             // existing route page slug, e.g. "chennai-to-bangalore-taxi"
  distanceKm: number;            // typical one-way road distance
  driveHours: string;            // "5–6 hrs"
  fares: {
    sedan: { perKm: number; oneWay: number; roundTrip: number };
    suv:   { perKm: number; oneWay: number; roundTrip: number };
    innova:{ perKm: number; oneWay: number; roundTrip: number };
    tempo: { perKm: number; oneWay: number; roundTrip: number };
  };
  driverBata: number;            // per day
  nightCharge: number;           // after 10 PM / before 6 AM
  highlights: string[];          // route notes
  stops: string[];               // popular halts
  faqs: { q: string; a: string }[];
}

const mk = (d: number) => ({
  sedan:  { perKm: 14, oneWay: Math.round(d * 14 / 10) * 10, roundTrip: Math.round(d * 2 * 14 / 10) * 10 },
  suv:    { perKm: 18, oneWay: Math.round(d * 18 / 10) * 10, roundTrip: Math.round(d * 2 * 18 / 10) * 10 },
  innova: { perKm: 20, oneWay: Math.round(d * 20 / 10) * 10, roundTrip: Math.round(d * 2 * 20 / 10) * 10 },
  tempo:  { perKm: 24, oneWay: Math.round(d * 24 / 10) * 10, roundTrip: Math.round(d * 2 * 24 / 10) * 10 },
});

export const fareDestinations: Record<string, FareDestination> = {
  bangalore: {
    slug: "bangalore",
    destination: "Bangalore",
    routeSlug: "chennai-to-bangalore-taxi",
    distanceKm: 350,
    driveHours: "5–6 hrs",
    fares: mk(350),
    driverBata: 400,
    nightCharge: 300,
    highlights: [
      "NH48 expressway via Ranipet, Vellore, Krishnagiri, Hosur",
      "Toll plazas: Sriperumbudur, Walajapet, Krishnagiri, Hosur",
      "Best departure window: 5:00–6:30 AM to clear Chennai & Bangalore traffic",
    ],
    stops: ["Sriperumbudur", "Kanchipuram bypass", "Vellore (Saravana Bhavan)", "Krishnagiri (A2B)", "Hosur"],
    faqs: [
      { q: "What is the one-way taxi fare from Chennai to Bangalore?", a: "₹4,900 in a sedan (Swift Dzire/Etios), ₹6,300 in an SUV, ₹7,000 in Innova Crysta. Tolls (~₹650) and ₹400 driver bata extra." },
      { q: "How long does it take to drive from Chennai to Bangalore?", a: "5 to 6 hours non-stop via NH48 (350 km). Add 30–45 minutes for one breakfast halt and toll queues." },
      { q: "Is one-way Chennai to Bangalore cab available?", a: "Yes — pay only for 350 km one side, no return fare. Drop at any Bangalore address (BLR Airport, Whitefield, Electronic City, MG Road)." },
      { q: "Do you charge night driving fees?", a: "₹300 night charge applies for departures between 10 PM and 6 AM. Booked through City Cabs 24/7 with police-verified chauffeurs." },
    ],
  },
  pondicherry: {
    slug: "pondicherry",
    destination: "Pondicherry",
    routeSlug: "chennai-to-pondicherry-taxi",
    distanceKm: 160,
    driveHours: "3 hrs",
    fares: mk(160),
    driverBata: 400,
    nightCharge: 300,
    highlights: [
      "Scenic ECR (East Coast Road) via Mahabalipuram, Pondicherry — beach drive",
      "Alternate GST/NH32 via Tindivanum (faster in monsoon)",
      "Recommended halts: Mahabalipuram shore temple, Marakkanam salt pans",
    ],
    stops: ["Mahabalipuram", "Kalpakkam", "Marakkanam", "Auroville approach"],
    faqs: [
      { q: "What is the cab fare from Chennai to Pondicherry one way?", a: "₹2,240 sedan, ₹2,880 SUV, ₹3,200 Innova Crysta for 160 km via ECR. Tolls ~₹150." },
      { q: "Is ECR or GST road better for Chennai to Pondicherry?", a: "ECR is scenic and direct (~3 hrs). GST Road is wider but adds 15 km. Most travellers prefer ECR." },
      { q: "Can I book a round-trip same-day cab to Pondicherry?", a: "Yes — 8 hrs / 320 km Innova package starts at ₹6,400 including driver bata. Sedan round-trip ₹4,480." },
    ],
  },
  tirupati: {
    slug: "tirupati",
    destination: "Tirupati",
    routeSlug: "chennai-to-tirupati-taxi",
    distanceKm: 140,
    driveHours: "2.5–3 hrs",
    fares: mk(140),
    driverBata: 400,
    nightCharge: 300,
    highlights: [
      "NH716 via Tiruvallur, Nagari, Puttur — fastest route",
      "Sri City corridor (Sullurupeta) for industrial visitors",
      "Ideal pickup time for darshan: 3:00–4:00 AM from Chennai",
    ],
    stops: ["Tiruvallur", "Nagari", "Puttur", "Tirupati Bypass"],
    faqs: [
      { q: "How much does Chennai to Tirupati taxi cost one way?", a: "₹1,960 sedan, ₹2,520 SUV, ₹2,800 Innova for 140 km. Toll ~₹100." },
      { q: "What is the same-day Tirupati darshan cab package from Chennai?", a: "Round-trip Innova with 12 hrs / 350 km coverage at ₹6,500 including driver bata. Pick-up 3 AM, return by 6 PM." },
      { q: "Is parking & VIP darshan included?", a: "Driver waits at Alipiri parking. VIP darshan, accommodation and prasadam are not part of the taxi fare." },
    ],
  },
  vellore: {
    slug: "vellore",
    destination: "Vellore",
    routeSlug: "chennai-to-vellore-taxi",
    distanceKm: 145,
    driveHours: "2.5 hrs",
    fares: mk(145),
    driverBata: 400,
    nightCharge: 300,
    highlights: [
      "NH48 via Sriperumbudur, Kanchipuram bypass, Ranipet",
      "Direct CMC Hospital, Christian Medical College, VIT University drop",
      "Tollgate count: 2 (Sriperumbudur, Walajapet)",
    ],
    stops: ["Sriperumbudur", "Kanchipuram", "Walajapet", "Ranipet"],
    faqs: [
      { q: "What is the cab fare from Chennai to Vellore CMC Hospital?", a: "₹2,030 sedan one-way (145 km), ₹2,610 SUV. Doorstep pickup, CMC main gate drop." },
      { q: "How long is the Chennai to Vellore drive?", a: "2 hrs 30 min via NH48 (Chennai–Bangalore highway). Add 30 min during peak office hours." },
      { q: "Is round-trip same-day Vellore cab available?", a: "Yes — 10 hrs / 300 km Innova package ₹6,000. Useful for CMC OP consultation in a single day." },
    ],
  },
  coimbatore: {
    slug: "coimbatore",
    destination: "Coimbatore",
    routeSlug: "chennai-to-coimbatore-taxi",
    distanceKm: 510,
    driveHours: "8–9 hrs",
    fares: mk(510),
    driverBata: 500,
    nightCharge: 400,
    highlights: [
      "NH44 via Vellore, Salem, Erode — fully 4-lane",
      "Recommended overnight at Salem or early-morning departure",
      "Toll count: 6 (~₹950 one-way for car)",
    ],
    stops: ["Vellore", "Krishnagiri", "Dharmapuri", "Salem (A2B)", "Erode", "Tirupur"],
    faqs: [
      { q: "What is the one-way taxi fare from Chennai to Coimbatore?", a: "₹7,140 sedan, ₹9,180 SUV, ₹10,200 Innova Crysta for 510 km. Toll ~₹950, driver bata ₹500." },
      { q: "Is Chennai to Coimbatore night travel safe?", a: "Yes — NH44 is fully lit, police-verified driver, GPS tracked. ₹400 night charge applies for 10 PM–6 AM departures." },
      { q: "Can I add Pollachi / Valparai in the same trip?", a: "Yes — outstation Innova at ₹20/km with 250 km/day minimum. Driver bata ₹500/day." },
    ],
  },
  madurai: {
    slug: "madurai",
    destination: "Madurai",
    routeSlug: "chennai-to-madurai-taxi",
    distanceKm: 460,
    driveHours: "7–8 hrs",
    fares: mk(460),
    driverBata: 500,
    nightCharge: 400,
    highlights: [
      "NH38 via Villupuram, Trichy, Dindigul — Madurai Meenakshi Temple drop",
      "Best for Rameshwaram (+170 km), Kodaikanal (+120 km) add-ons",
      "Toll count: 5 (~₹820)",
    ],
    stops: ["Tindivanum", "Ulundurpet", "Trichy", "Dindigul", "Madurai bypass"],
    faqs: [
      { q: "What is the Chennai to Madurai taxi fare one way?", a: "₹6,440 sedan, ₹8,280 SUV, ₹9,200 Innova for 460 km via NH38. Toll ~₹820, driver bata ₹500." },
      { q: "Can I extend the trip to Rameshwaram?", a: "Yes — Madurai → Rameshwaram is 170 km extra. Quote at ₹20/km Innova including driver bata + ₹400 night halt." },
      { q: "Is same-day round-trip practical?", a: "Not recommended (920 km in a day). Overnight Madurai stay or 2-day package is safer and similar cost when fuel + driver time are accounted." },
    ],
  },
  trichy: {
    slug: "trichy",
    destination: "Trichy",
    routeSlug: "chennai-to-trichy-taxi",
    distanceKm: 330,
    driveHours: "5–6 hrs",
    fares: mk(330),
    driverBata: 400,
    nightCharge: 300,
    highlights: [
      "NH38 via Villupuram, Ulundurpet, Perambalur",
      "Trichy Airport, Srirangam temple, BHEL township drops",
      "Toll count: 4 (~₹620)",
    ],
    stops: ["Tindivanam", "Ulundurpet", "Perambalur", "Samayapuram"],
    faqs: [
      { q: "What is the Chennai to Trichy cab fare?", a: "₹4,620 sedan, ₹5,940 SUV, ₹6,600 Innova for 330 km one way. Toll ~₹620, driver bata ₹400." },
      { q: "How long is the Chennai to Trichy drive?", a: "5 to 6 hrs via NH38. 3 AM departure clears all city traffic and reaches Trichy by 8:30 AM." },
      { q: "Can I add Tanjore + Kumbakonam to the trip?", a: "Yes — Trichy + Tanjore + Kumbakonam temple circuit is a popular 2-day package starting ₹13,500 Innova all-inclusive." },
    ],
  },
};

export const fareDestinationList = Object.values(fareDestinations);
