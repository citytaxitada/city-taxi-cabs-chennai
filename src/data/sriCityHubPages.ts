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
      `MAA to Sri City taxi: sedan ₹3,000, SUV ₹4,500, Tempo ₹10,500. ${SRI_CITY_AIRPORT_FACTS.distanceKm} km, ${SRI_CITY_AIRPORT_FACTS.durationText} via NH16. 24/7 dispatch.`,
    h1: "Chennai Airport (MAA) to Sri City Taxi",
    badges: [`${SRI_CITY_AIRPORT_FACTS.distanceKm} km · ${SRI_CITY_AIRPORT_FACTS.durationText}`, "Flight Tracked", "24/7 Dispatch", "GST Invoice"],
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
        body: "Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez and Krea University travellers book through City Cabs because airport pickups include flight monitoring on applicable pre-booked bookings, a complimentary waiting window after landing of 30 minutes for domestic arrivals and 60 minutes for international arrivals, name placards at the current airport pickup point, and police-verified chauffeurs trained for SEZ gate protocols.",
      },
      {
        heading: "Pickup zones at Chennai Airport",
        body: "We pick up from both Terminal 1 / Terminal 4 (domestic) and Terminal 2 (international). For pickup, follow the current airport pickup instructions provided for West MLCP. Pre-paid corporate accounts receive a name-board meet-and-greet at the current airport pickup point with KREA / Kimberly-Clark / Daikin signage on request.",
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
    badges: ["MAA Drop", "Early Morning OK", "Corporate Billing", "GPS Tracked"],
    intro:
      `Sri City to Chennai Airport (MAA) transfers run 24/7. The published travel time is ${SRI_CITY_AIRPORT_FACTS.durationText} on the ${SRI_CITY_AIRPORT_FACTS.routeText}. ${SRI_CITY_AIRPORT_FACTS.orrText} ${SRI_CITY_AIRPORT_FACTS.trafficText} Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500 are all-inclusive.`,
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
        body: "Innova Crysta seats 7 with 5 large suitcases. The 12-seater Tempo Traveller fits 12 passengers + 12 suitcases — ideal for Krea student batches, Kimberly-Clark shift batches and corporate offsite returns.",
      },
      {
        heading: "Female-passenger safety protocol",
        body: "For solo female travellers booking from Krea University or SEZ housing, our default protocol shares driver photo, vehicle number and live GPS tracking link with up to 3 emergency contacts. Optional female assistant escort can be requested.",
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
      "Sri City SEZ employee shift transport — sedans, SUVs and 12-seater Tempo Travellers. Monthly contract, GST billing, female-safe protocol for staff.",
    h1: "Sri City SEZ Employee Transport",
    badges: ["Monthly Contract", "Shift Logistics", "Female-Safe", "GST Billed"],
    // Named companies describe the SEZ campuses we drive employees and
    // visitors to — they are location context, not client contracts.
    intro:
      "We run employee shift transport for staff and visitors travelling to and from the Sri City SEZ, including the campuses of tenants such as Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez, Colgate-Palmolive and Krea University (named here as destinations within the SEZ, not as contracted clients). Sedans, SUVs and 12-seater Tempo Travellers run general and night shifts across Tada, Naidupet, Sullurupeta and Sri City housing with monthly billing and GST invoicing.",
    highlights: [
      { label: "Fleet Size", value: "30+ vehicles" },
      { label: "Shift Types", value: "General / 2-shift / 3-shift / Night" },
      { label: "Min Contract", value: "30 trips / month" },
      { label: "Billing", value: "Monthly GST invoice" },
    ],
    sections: [
      {
        heading: "Shift transport packages",
        body: "Day-shift (8 AM–8 PM), night-shift (8 PM–8 AM), and rotating 3-shift schedules supported. Per-seat pricing for batches of 6+ in SUVs, per-vehicle pricing for full Tempo Traveller buyouts. Dedicated vehicle deployment available for senior leadership.",
      },
      {
        heading: "Female employee safety",
        body: "Every female-employee trip ships with driver photo, vehicle number, and a live GPS tracking link. Pickup-to-drop SMS triggers are sent to a designated HR contact. Female assistant escort available for night drops on request.",
      },
      {
        heading: "How to onboard",
        body: "Send an RFP or sample roster to booking@cabschennai.in — we share a per-trip fare matrix, draft contract, COI and driver background-verification certificates within 24 hours. Pilot week (no commitment) can be arranged on request.",
      },
    ],
    fares: [
      { vehicle: "Sedan (per trip · within SEZ + Tada)", route: "Shift commute", price: "₹350" },
      { vehicle: "SUV (per trip · 6 seats)", route: "Shift commute", price: "₹650" },
      { vehicle: "Tempo Traveller (per trip · 12 seats)", route: "Shift commute", price: "₹1,100" },
      { vehicle: "Dedicated vehicle (per month)", route: "Leadership", price: "From ₹65,000" },
    ],
    faqs: [
      { q: "What is the minimum monthly commitment?", a: "30 trips per month. Below that, hourly local rental packages are more cost-effective." },
      { q: "Do you support 3-shift rotating schedules?", a: "Yes — including 3×8 rotating schedules common at Sri City SEZ plants. Drivers are rotated to comply with statutory rest hours." },
      { q: "Is GST invoicing included?", a: "Yes. Monthly consolidated GST invoice with trip-level appendix is delivered by the 5th of each month." },
    ],
    ctaLabel: "Request Employee Transport Quote",
  },
  "sri-city-vendor-transport": {
    slug: "sri-city-vendor-transport",
    title: "Sri City Vendor Transport | Supplier Cab · GST Billed",
    description:
      "Vendor & supplier cab service for Sri City SEZ — Kimberly-Clark, Daikin, Kellogg's vendor visits. Sedan ₹15/km, SUV ₹18/km, GST invoice, on-time SLA.",
    h1: "Sri City Vendor & Supplier Cab",
    badges: ["Vendor Pickups", "GST Invoice", "On-Time SLA", "Multi-Stop"],
    intro:
      "Sri City SEZ vendor and supplier visits demand on-time arrival, single-window billing and seamless gate access. City Cabs Chennai handles all three — sedan ₹15/km, SUV ₹18/km, Innova ₹22/km — with pre-paid corporate accounts, COI on file with major tenants, and police-verified chauffeurs trained for SEZ security protocols.",
    highlights: [
      { label: "Vehicle Types", value: "Sedan / SUV / Innova / Tempo" },
      { label: "Per KM", value: "₹14 / ₹18 / ₹20" },
      { label: "Min Booking", value: "4 hrs / 40 km local" },
      { label: "Lead Time", value: "60 minutes (Chennai), 120 (Sri City)" },
    ],
    sections: [
      {
        heading: "Vendor visit packages",
        body: "Half-day (4 hr / 40 km) starts at ₹1,400 sedan. Full-day (8 hr / 80 km) starts at ₹3,000. Outstation supplier audits to Bangalore, Hosur and Hyderabad use per-km Innova at ₹22/km with ₹500/day driver bata.",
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
      { vehicle: "Sedan local (4 hr/40 km)", route: "Vendor visit", price: "₹1,400" },
      { vehicle: "SUV local (8 hr/80 km)", route: "Vendor visit", price: "₹3,000" },
      { vehicle: "Innova outstation (per km)", route: "Bangalore/Hyderabad audit", price: "₹22/km" },
      { vehicle: "Tempo Traveller (8 hr/80 km)", route: "Supplier delegation", price: "₹5,200" },
    ],
    faqs: [
      { q: "Can you pick up a supplier from Chennai Airport directly to Sri City?", a: "Yes — MAA → Sri City SEZ vendor gate sedan ₹3,000, SUV ₹4,500, with name placard and GST invoice." },
      { q: "Do you have COI on file for SEZ tenants?", a: "Yes — COI is on file with Kimberly-Clark, Daikin, Isuzu and Krea. New tenants can request a COI within 48 hours." },
      { q: "Is night-time vendor pickup safe?", a: "Yes — police-verified drivers, GPS tracking, female assistant escort optional. Night charge ₹300 (10 PM–6 AM)." },
    ],
    ctaLabel: "Book Vendor Transport",
  },
  "sri-city-factory-visit-taxi": {
    slug: "sri-city-factory-visit-taxi",
    title: "Sri City Factory Visit Taxi | Plant Tour Cab · 8 hrs ₹3,000",
    description:
      "Sri City factory visit taxi — Kimberly-Clark, Daikin, Isuzu, Kellogg's plant tours. 8 hr / 80 km sedan ₹3,000, SUV ₹4,500, Tempo ₹5,200. Multi-plant routing.",
    h1: "Sri City Factory & Plant Visit Taxi",
    badges: ["8 hr / 80 km", "Multi-Plant Routing", "Gate Pass Assist", "GST Invoice"],
    intro:
      "City Cabs runs structured factory visit and plant tour cabs for Sri City SEZ — covering Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez, Colgate-Palmolive and Tata Coffee. The standard package is 8 hr / 80 km at ₹3,000 sedan, ₹3,800 SUV or ₹5,200 Tempo Traveller, with multi-plant routing and gate-pass coordination handled by the driver.",
    highlights: [
      { label: "Standard Package", value: "8 hr / 80 km" },
      { label: "Sedan Fare", value: "₹3,000 all-in" },
      { label: "SUV Fare", value: "₹3,800 all-in" },
      { label: "Tempo Fare", value: "₹5,200 all-in" },
    ],
    sections: [
      {
        heading: "Single-plant audit visits",
        body: "Half-day (4 hr / 40 km) sedan ₹1,400 for a single Kimberly-Clark or Daikin plant audit. Driver coordinates with security for gate-pass, waits at visitor parking, and returns when the audit completes.",
      },
      {
        heading: "Multi-plant procurement tours",
        body: "Day-long procurement tours commonly route Kimberly-Clark → Daikin → Kellogg's → Mondelez. Full 8 hr / 80 km package is enough for 3–4 plant stops with 30-min meeting buffers; extra km at ₹15/km sedan or ₹18/km SUV.",
      },
      {
        heading: "Student & academic visits (Krea)",
        body: "Krea University student plant visits to Kimberly-Clark, Isuzu and Kellogg's are organised regularly. Tempo Traveller (12 seats) at ₹5,200 covers the full day with safety briefing for student groups.",
      },
    ],
    fares: [
      { vehicle: "Sedan (4 hr/40 km)", route: "Single plant", price: "₹1,400" },
      { vehicle: "Sedan (8 hr/80 km)", route: "Multi-plant tour", price: "₹3,000" },
      { vehicle: "SUV (8 hr/80 km)", route: "Multi-plant tour", price: "₹4,500" },
      { vehicle: "Tempo (8 hr/80 km)", route: "Student/team tour", price: "₹5,200" },
    ],
    faqs: [
      { q: "Can the driver help with SEZ gate-pass paperwork?", a: "Yes — driver is briefed on Sri City SEZ visitor entry. You only need to share the visitor name and contact person 24 hours in advance." },
      { q: "Is a half-day package enough for one factory audit?", a: "Usually yes. A 4 hr / 40 km package covers arrival, audit and return for a single nearby plant. Extra time billed at ₹250/hr sedan." },
      { q: "Do you cover Tada and Naidupet plants too?", a: "Yes — Tada, Naidupet and Gummidipoondi plants are inside the standard 80 km / day allowance." },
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
      "Sri City executive cab service for visiting CEOs, board members and senior leadership of Kimberly-Clark, Daikin, Isuzu, Kellogg's, Mondelez and Krea University. Innova Crysta and premium SUVs, discreet uniformed drivers, complimentary bottled water and a strict NDA-style confidentiality protocol on conversations.",
    highlights: [
      { label: "Primary Vehicle", value: "Innova Crysta" },
      { label: "Per KM", value: "₹21 (outstation, 250 km/day min)" },
      { label: "Local 5 hr/50 km", value: "₹2,500" },
      { label: "Dedicated Monthly", value: "From ₹85,000" },
    ],
    sections: [
      {
        heading: "Executive trip packages",
        body: "Innova Crysta local packages: ₹2,500 (5 hr/50 km), ₹4,300 (10 hr/100 km). Outstation Bangalore/Hyderabad executive trips at ₹21/km (250 km/day minimum) with ₹600/day driver allowance. Toyota Vellfire and premium SUVs available on 72-hour notice.",
      },
      {
        heading: "MAA → Sri City executive run",
        body: "Innova Crysta MAA → Sri City SEZ ₹5,500 all-in (toll included). Driver greets you at the current airport pickup point with a name placard, bottled water and phone-charger cable; cabin is wiped down before pickup.",
      },
      {
        heading: "Dedicated executive transport",
        body: "Monthly Crysta lease from ₹85,000 with dedicated driver, 250 km/day allowance and 12-hour duty. Useful for visiting expat leadership or quarterly board cycles.",
      },
    ],
    fares: [
      { vehicle: "Innova Crysta local (5 hr/50 km)", route: "Sri City executive run", price: "₹2,500" },
      { vehicle: "Innova Crysta local (10 hr/100 km)", route: "Sri City executive day", price: "₹4,300" },
      { vehicle: "Crysta MAA → Sri City", route: "Airport drop", price: "₹5,500" },
      { vehicle: "Crysta dedicated (monthly)", route: "Leadership", price: "₹85,000" },
    ],
    faqs: [
      { q: "Can I book a dedicated Crysta for visiting expat leadership?", a: "Yes — monthly dedicated Crysta from ₹85,000 with one fixed driver, daily 12-hr duty and 250 km allowance." },
      { q: "Are drivers briefed on confidentiality?", a: "Yes — executive transport drivers sign an NDA-style confidentiality acknowledgement covering on-vehicle conversations." },
      { q: "Is in-vehicle Wi-Fi available?", a: "On request, we deploy a portable 4G hotspot in the Crysta at ₹300/day. Coverage is solid on the MAA → Sri City NH-16 corridor." },
    ],
    ctaLabel: "Book Executive Cab",
  },
};

export const sriCityHubPagesList = Object.values(sriCityHubPages);
