// Patch 3: Sri City authority hub data
// 6 new pages that interlink with /sri-city (parent) and /sri-city-corporate-cab.

import { SRI_CITY_AIRPORT_FACTS, SRI_CITY_AIRPORT_TIME_ANSWER } from "./sriCityAirportFacts";

export interface SriCityHubPage {
  slug: string;            // url path without leading /
  title: string;           // <title>
  description: string;     // <meta description>
  h1: string;
  badges: string[];
  intro: string;           // hero paragraph
  highlights: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
  fares: { vehicle: string; route: string; price: string }[];
  faqs: { q: string; a: string }[];
  ctaLabel: string;
}

export const sriCityHubPages: Record<string, SriCityHubPage> = {
  "chennai-airport-to-sri-city": {
    slug: "chennai-airport-to-sri-city",
    title: "Chennai Airport to Sri City Taxi ₹3,000 | MAA → SEZ 24/7",
    description:
      `MAA to Sri City taxi: sedan ₹3,000, SUV ₹4,500, Tempo ₹10,500. ${SRI_CITY_AIRPORT_FACTS.distanceKm} km, ${SRI_CITY_AIRPORT_FACTS.durationText} via NH16. 24/7 advance booking.`,
    h1: "Chennai Airport (MAA) to Sri City Taxi",
    badges: [`${SRI_CITY_AIRPORT_FACTS.distanceKm} km · ${SRI_CITY_AIRPORT_FACTS.durationText}`, "Flight Tracked", "Advance Booking", "GST Invoice"],
    intro:
      `${SRI_CITY_AIRPORT_TIME_ANSWER} Fixed all-inclusive one-way fares are sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500, with flight tracking, terminal pickup and corporate GST invoicing.`,
    highlights: [
      { label: "Distance", value: "90 km via NH-16" },
      { label: "Drive Time", value: SRI_CITY_AIRPORT_FACTS.durationText },
      { label: "Sedan Fare", value: "₹3,000 (incl. toll)" },
      { label: "SUV Fare", value: "₹4,500 (incl. toll)" },
    ],
    sections: [
      {
        heading: "Why choose us for MAA → Sri City transfers",
        body: "Airport transfers to Sri City SEZ addresses and the Krea University campus include flight monitoring on applicable pre-booked bookings, a complimentary waiting window after landing of 30 minutes for domestic arrivals and 60 minutes for international arrivals, name placards at the current airport pickup point, with pickup details confirmed before travel.",
      },
      {
        heading: "Pickup zones at Chennai Airport",
        body: "We pick up from both Terminal 1 / Terminal 4 (domestic) and Terminal 2 (international). For pickup, follow the current airport pickup instructions provided for West MLCP. A name-board meet-and-greet at the current airport pickup point, showing the passenger or company name, is available on request.",
      },
      {
        heading: "Drop-off coverage inside Sri City",
        body: "All gates — North, South, Mondelez gate, Tata Coffee, Krea University guest house, Tada town and the Sri City Business Centre — are covered. Multi-stop drops within SEZ are billed only for additional kilometres.",
      },
    ],
    fares: [
      { vehicle: "Sedan (Dzire/Etios)", route: "MAA → Sri City", price: "₹3,000" },
      { vehicle: "SUV (Ertiga/Xylo)", route: "MAA → Sri City", price: "₹4,500" },
      { vehicle: "Innova / Crysta", route: "MAA → Sri City", price: "₹5,500" },
      { vehicle: "Tempo Traveller (12-seat)", route: "MAA → Sri City", price: "₹10,500" },
    ],
    faqs: [
      { q: "How much is the taxi from Chennai Airport to Sri City?", a: "Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500 — all inclusive of toll. Driver bata included for one-way airport drops." },
      { q: "How long is the drive from MAA to Sri City?", a: SRI_CITY_AIRPORT_TIME_ANSWER },
      { q: "Do you provide flight tracking and waiting time?", a: "Yes — complimentary waiting after landing is 30 minutes for domestic arrivals and 60 minutes for international arrivals. After that, ₹100 per 30 min applies for sedan, ₹150 for SUV." },
      { q: "Can I get a GST invoice for this trip?", a: "Yes, all trips ship an automated GST tax invoice. Corporate accounts get monthly consolidated billing." },
    ],
    ctaLabel: "Book MAA → Sri City Cab",
  },
  "sri-city-airport-transfer": {
    slug: "sri-city-airport-transfer",
    title: "Sri City Airport Transfer ₹3,000 | Cab to Chennai MAA 24/7",
    description:
      `Sri City to MAA cab: sedan ₹3,000, SUV ₹4,500. ${SRI_CITY_AIRPORT_FACTS.distanceKm} km, ${SRI_CITY_AIRPORT_FACTS.durationText} via NH16. 24/7 doorstep pickup.`,
    h1: "Sri City Airport Transfer Service",
    badges: ["MAA Drop", "Early Morning OK", "Corporate Billing", "Advance Booking"],
    intro:
      `Sri City to Chennai Airport (MAA) transfers run with 24/7 service on advance booking. The published travel time is ${SRI_CITY_AIRPORT_FACTS.durationText} on the ${SRI_CITY_AIRPORT_FACTS.routeText}. ${SRI_CITY_AIRPORT_FACTS.orrText} ${SRI_CITY_AIRPORT_FACTS.trafficText} Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500 are all-inclusive.`,
    highlights: [
      { label: "Distance", value: "90 km" },
      { label: "Drive Time", value: SRI_CITY_AIRPORT_FACTS.durationText },
      { label: "Earliest Pickup", value: "12:00 AM" },
      { label: "Vehicles", value: "Sedan / SUV / Innova / Tempo" },
    ],
    sections: [
      {
        heading: "Early morning departures from Sri City",
        body: "For 4 AM – 8 AM international departures from MAA, pickup should be scheduled by midnight to 3 AM. The driver starts from Tada, reaches your SEZ gate or guest house at the scheduled time, and reaches Terminal 4 with at least 2.5 hours of pre-flight buffer.",
      },
      {
        heading: "Group transfers and luggage",
        body: "Innova Crysta is 6+1 standard (7+1 subject to availability). The Tempo Traveller is 12+1 standard — suited to student groups, shift batches and corporate offsite returns.",
      },
      {
        heading: "Booking details",
        body: "Pickup, passenger contact and vehicle requirements are confirmed before travel.",
      },
    ],
    fares: [
      { vehicle: "Sedan", route: "Sri City → MAA", price: "₹3,000" },
      { vehicle: "SUV", route: "Sri City → MAA", price: "₹4,500" },
      { vehicle: "Innova Crysta", route: "Sri City → MAA", price: "₹5,500" },
      { vehicle: "Tempo Traveller", route: "Sri City → MAA", price: "₹10,500" },
    ],
    faqs: [
      { q: "How early should I book a Sri City to MAA airport cab?", a: "For international 4–8 AM departures, book at least 24 hours ahead. For domestic flights, 4-hour notice is enough." },
      { q: "Is the toll included in the fare?", a: "Yes. The ₹3,000 sedan fare includes NH-16 tolls. Only inter-state permit (if applicable) is extra." },
      { q: "Do you cover Tada and Naidupet pickup?", a: "Yes — Tada town, Sri City North & South Gates, Krea University and Naidupet are all standard pickup points at the same fare." },
    ],
    ctaLabel: "Book Sri City → MAA Airport Cab",
  },
  "sri-city-employee-transport": {
    slug: "sri-city-employee-transport",
    title: "Sri City Employee Transport | SEZ Shift Cab Contract",
    description:
      "Sri City SEZ employee shift transport — sedans, SUVs and 12-seater Tempo Travellers. Monthly contract, GST billing, advance booking for staff transport.",
    h1: "Sri City SEZ Employee Transport",
    badges: ["Monthly Contract", "Shift Logistics", "Advance Booking", "GST Billed"],
    // Named companies describe the SEZ campuses we drive employees and
    // visitors to — they are location context, not client contracts.
    intro:
      "We run employee shift transport for staff and visitors travelling to and from the Sri City SEZ, including the campuses of tenants such as Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez, Colgate-Palmolive and Krea University (named here as destinations within the SEZ, not as contracted clients). Sedans, SUVs and 12-seater Tempo Travellers run general and night shifts across Tada, Naidupet, Sullurupeta and Sri City housing with monthly billing and GST invoicing. Leadership Sedan packages start at ₹65,000/month for 3,000 km, 26 working days and 12 hours/day.",
    highlights: [
      { label: "Leadership Sedan", value: "From ₹65,000/month" },
      { label: "Monthly Terms", value: "3,000 km · 26 days · 12 hr/day" },
      { label: "Shift Types", value: "General / 2-shift / 3-shift / Night" },
      { label: "Billing", value: "Monthly GST invoice" },
    ],
    sections: [
      {
        heading: "Shift transport packages",
        body: "Day-shift (8 AM–8 PM), night-shift (8 PM–8 AM), and rotating 3-shift schedules supported. Per-seat pricing for batches of 6+ in SUVs, per-vehicle pricing for full Tempo Traveller buyouts. Dedicated vehicle deployment available for senior leadership.",
      },
      {
        heading: "Shift booking details",
        body: "Pickup rosters, passenger contacts and vehicle requirements are confirmed with the designated company contact before travel.",
      },
      {
        heading: "How to onboard",
        body: "Send an RFP or sample roster to booking@cabschennai.in — we share a per-trip fare matrix, draft contract, COI and driver background-verification certificates within 24 hours. Pilot week (no commitment) can be arranged on request.",
      },
    ],
    fares: [
      { vehicle: "Leadership Sedan", route: "3,000 km · 26 working days · 12 hours/day", price: "From ₹65,000/month" },
    ],
    faqs: [
      { q: "What is the minimum monthly commitment?", a: "Monthly leadership packages are quoted for 3,000 km, 26 working days and 12 hours/day. Other requirements are quoted on request." },
      { q: "Do you support 3-shift rotating schedules?", a: "Yes — including 3×8 rotating schedules common at Sri City SEZ plants. Drivers are rotated to comply with statutory rest hours." },
      { q: "Is GST invoicing included?", a: "Yes. Monthly consolidated GST invoice with trip-level appendix is delivered by the 5th of each month." },
    ],
    ctaLabel: "Request Employee Transport Quote",
  },
  "sri-city-vendor-transport": {
    slug: "sri-city-vendor-transport",
    title: "Sri City Vendor Transport | Supplier Cab · GST Billed",
    description:
      "Vendor & supplier cab service for visits to Sri City SEZ facilities. Sedan ₹15/km, SUV ₹18/km, GST invoice, on-time SLA.",
    h1: "Sri City Vendor & Supplier Cab",
    badges: ["Vendor Pickups", "GST Invoice", "On-Time SLA", "Multi-Stop"],
    intro:
      "Sri City SEZ vendor and supplier visits demand on-time arrival, single-window billing and seamless gate access. City Cabs Chennai handles all three — sedan ₹15/km, SUV ₹18/km, Innova ₹22/km — with corporate billing, vehicle and driver documents shared on request, and chauffeurs trained for SEZ security protocols.",
    highlights: [
      { label: "Vehicle Types", value: "Sedan / SUV / Innova / Tempo" },
      { label: "Per KM", value: "₹14 / ₹18 / ₹20" },
      { label: "Min Booking", value: "4 hrs / 40 km local" },
      { label: "Lead Time", value: "60 minutes (Chennai), 120 (Sri City)" },
    ],
    sections: [
      {
        heading: "Vendor visit arrangements",
        body: "Factory visits can be arranged on request and demand basis. Applicable charges are verified and confirmed before booking.",
      },
      {
        heading: "Multi-stop & multi-day handling",
        body: "Single booking can include Chennai Airport pickup → Sri City vendor → Tada plant → return airport. Multi-day Innova packages bundle hotel parking, driver food, and night halt at ₹400/day.",
      },
      {
        heading: "Billing & compliance",
        body: "All trips ship a GSTIN-bearing tax invoice immediately on completion. Monthly consolidated billing is available for procurement teams; COI, vehicle RC, driver licence and police-verification certificates are shared on request.",
      },
    ],
    fares: [
      { vehicle: "Factory visit transport", route: "On request and demand basis", price: "Confirmed before booking" },
    ],
    faqs: [
      { q: "Can you pick up a supplier from Chennai Airport directly to Sri City?", a: "Yes — MAA → Sri City SEZ vendor gate sedan ₹3,000, SUV ₹4,500, with name placard and GST invoice." },
      { q: "Can you share vehicle and driver documents for vendor onboarding?", a: "Yes — vehicle RC, driver licence and related documents can be shared on request for your vendor onboarding." },
      { q: "Is night-time vendor pickup safe?", a: "Night-time vendor pickups are available on advance booking, subject to vehicle confirmation." },
    ],
    ctaLabel: "Book Vendor Transport",
  },
  "sri-city-factory-visit-taxi": {
    slug: "sri-city-factory-visit-taxi",
    title: "Sri City Factory Visit Taxi | Plant Tour Cab · 8 hrs ₹3,000",
    description:
      "Sri City factory visit transport for SEZ plant tours, arranged on request and demand basis with charges confirmed before booking.",
    h1: "Sri City Factory & Plant Visit Taxi",
    badges: ["On Request", "Demand Basis", "Multi-Plant Routing", "GST Invoice"],
    intro:
      "City Cabs runs factory visit and plant tour cabs to Sri City SEZ addresses. Factory visits can be arranged on request and demand basis. Applicable charges are verified and confirmed before booking.",
    highlights: [
      { label: "Availability", value: "On request" },
      { label: "Pricing", value: "Confirmed before booking" },
      { label: "Routing", value: "Single or multi-plant" },
      { label: "Billing", value: "GST invoice" },
    ],
    sections: [
      {
        heading: "Factory visit arrangements",
        body: "Factory visits can be arranged on request and demand basis. Applicable charges are verified and confirmed before booking.",
      },
      {
        heading: "Single-site and multi-site visits",
        body: "Share the sites, pickup point, date, time and expected waiting requirement. The applicable vehicle and charges are verified and confirmed before booking.",
      },
    ],
    fares: [
      { vehicle: "Factory visit transport", route: "On request and demand basis", price: "Confirmed before booking" },
    ],
    faqs: [
      { q: "Can I arrange transport for a Sri City factory visit?", a: "Factory visits can be arranged on request and demand basis. Applicable charges are verified and confirmed before booking." },
    ],
    ctaLabel: "Book Factory Visit Cab",
  },
  "sri-city-executive-cab": {
    slug: "sri-city-executive-cab",
    title: "Sri City Executive Cab | Crysta · Innova · CEO Transport",
    description:
      "Executive cab service for Sri City — Innova Crysta, premium SUVs, female-safe protocol. CEO transport, board meetings, airport runs. GST billed monthly.",
    h1: "Sri City Executive Cab Service",
    badges: ["Innova Crysta", "CEO Transport", "Discreet Drivers", "Premium SUV"],
    intro:
      "Sri City executive cab service for visiting senior leadership travelling to SEZ facilities and the Krea University campus. Innova Crysta and premium SUVs, discreet uniformed drivers, complimentary bottled water and a strict NDA-style confidentiality protocol on conversations.",
    highlights: [
      { label: "Primary Vehicle", value: "Innova Crysta" },
      { label: "Per KM", value: "₹21 (outstation, 250 km/day min)" },
      { label: "Monthly Crysta", value: "₹120,000" },
      { label: "Monthly Terms", value: "3,000 km · 26 days · 12 hr/day" },
    ],
    sections: [
      {
        heading: "Monthly Crysta package",
        body: "Toyota Innova Crysta is ₹120,000/month for 3,000 km, 26 working days and 12 hours/day.",
      },
      {
        heading: "Variable costs",
        body: "Toll, parking, interstate permit, night halt, outstation trips, driver food and driver accommodation are variable and charged at actuals with mutual consent.",
      },
    ],
    fares: [
      { vehicle: "Toyota Innova Crysta", route: "3,000 km · 26 working days · 12 hours/day", price: "₹120,000/month" },
    ],
    faqs: [
      { q: "What is the monthly Crysta package for Sri City?", a: "Toyota Innova Crysta is ₹120,000/month for 3,000 km, 26 working days and 12 hours/day." },
      { q: "Which costs vary?", a: "Toll, parking, interstate permit, night halt, outstation trips, driver food and driver accommodation are variable and charged at actuals with mutual consent." },
    ],
    ctaLabel: "Book Executive Cab",
  },
};

export const sriCityHubPagesList = Object.values(sriCityHubPages);
