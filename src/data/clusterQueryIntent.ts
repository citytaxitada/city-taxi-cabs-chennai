import { SULLURUPETA_AIRPORT } from "./sullurupetaFacts";
import { SRI_CITY_AIRPORT_FACTS, SRI_CITY_AIRPORT_TIME_ANSWER } from "./sriCityAirportFacts";
// Per-cluster distance/fare/FAQ data targeting zero-click GSC queries.
// Wired into QueryIntentBlock + QueryFAQBlock on the relevant landing pages.
// Patch B (Plan v1) — June 2026.

import { sriCityNelloreLeg } from "./clusterLegFacts";
import { AIRPORT_SLABS } from "@/lib/pricing";

const airportSlabFare = (v: "sedan" | "suv", km: number) =>
  (AIRPORT_SLABS[v].find((s) => km <= s.maxKm) ?? AIRPORT_SLABS[v][AIRPORT_SLABS[v].length - 1]).price;

export type DistanceRow = { from: string; to: string; distance: string; drive: string; sedan: string; suv: string };
export type FaqRow = { q: string; a: string };

export interface ClusterIntent {
  heading: string;
  intro: string;
  distanceRows: DistanceRow[];
  faqs: FaqRow[];
}

export const sriCityIntent: ClusterIntent = {
  heading: "Sri City Distance & Fare from Chennai, Tada, Krea University",
  intro:
    `Sri City (SEZ) is north of Chennai on NH16, just past Tada in Andhra Pradesh. ${SRI_CITY_AIRPORT_TIME_ANSWER} Below are the published distances and one-way fares used by City Cabs Chennai for 24/7 pre-booked sedan/SUV transfers.`,
  distanceRows: [
    { from: "Chennai (T.Nagar)", to: "Sri City Main Gate", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Chennai Airport (MAA)", to: "Sri City / Krea", distance: "90 km", drive: SRI_CITY_AIRPORT_FACTS.durationText, sedan: "₹3,000", suv: "₹4,500" },
    { from: "Tada Railway Station", to: "Sri City", distance: "12 km", drive: "20 min", sedan: "₹600", suv: "₹900" },
    { from: "Sri City", to: "Chennai (one-way drop)", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Chennai Airport (MAA)", distance: "90 km", drive: SRI_CITY_AIRPORT_FACTS.durationText, sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Tirupati (Renigunta) Airport (TIR)", distance: "115 km", drive: "2 hr 30 min", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sri City", to: "MGR Chennai Central", distance: "70 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Chennai Egmore", distance: "75 km", drive: "2 hr 10 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Tambaram", distance: "115 km", drive: "2 hr 45 min", sedan: "₹3,500", suv: "₹5,000" },
    { from: "Sri City", to: "Kilambakkam Bus Terminus", distance: "120 km", drive: "2 hr 45 min", sedan: "₹3,500", suv: "₹5,500" },
    { from: "Sri City", to: "Koyambedu CMBT", distance: "75 km", drive: "2 hr 15 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Madhavaram Bus Hub", distance: "60 km", drive: "1 hr 40 min", sedan: "₹2,800", suv: "₹4,000" },
    { from: "Sri City", to: "Perambur", distance: "70 km", drive: "1 hr 55 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Anna Nagar", distance: "70 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Alandur Metro", distance: "85 km", drive: "2 hr 20 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Wimco Nagar Metro", distance: "75 km", drive: "1 hr 45 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "KREA Chennai HO (Alwarpet)", distance: "75 km", drive: "2 hr 15 min", sedan: "₹3,000", suv: "₹4,700" },
    { from: "Sri City", to: "Sullurupeta", distance: "25 km", drive: "45 min", sedan: "₹1,200", suv: "₹2,000" },
    { from: "Sri City", to: "Naidupeta", distance: "55 km", drive: "1 hr 35 min", sedan: "₹2,800", suv: "₹3,500" },
    { from: "Sri City", to: "Gudur", distance: "80 km", drive: "2 hr", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sri City", to: "Nellore", distance: sriCityNelloreLeg.distance, drive: sriCityNelloreLeg.drive, sedan: sriCityNelloreLeg.sedan!, suv: sriCityNelloreLeg.suv! },
    { from: "Sri City", to: "Tirupati Town", distance: "85 km", drive: "2 hr 30 min", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sri City", to: "Kattupalli Port", distance: "65 km", drive: "1 hr 15 min", sedan: "₹1,900", suv: "₹3,500" },
    { from: "Sri City", to: "Krishnapatnam Port", distance: "95 km", drive: "1 hr 45 min", sedan: "₹4,000", suv: "₹5,500" },
    { from: "Sri City", to: "Chennai Port", distance: "85 km", drive: "2 hr 10 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Gummidipoondi", to: "Sri City", distance: "32 km", drive: "45 min", sedan: "₹1,500", suv: "₹2,500" },
    { from: "Gummidipoondi", to: "Chennai Airport (MAA)", distance: "60 km", drive: "1 hr 30 min", sedan: "₹1,800", suv: "₹2,800" },
  ],

  faqs: [
    { q: "What is the Chennai to Sri City distance and how long is the drive?", a: "Chennai to Sri City is 90 km via NH-16 (Tada exit). Door-to-door drive time is 1 hr 45 min to 2 hr 15 min depending on Redhills, Gummidipoondi and Tada toll traffic. City Cabs sedan one-way fare is ₹3,000 inclusive of toll." },
    { q: "What is the Sri City to Chennai distance and cab fare?", a: "Sri City to Chennai is 90 km via NH-16, 1 hr 45 min – 2 hr in normal traffic. Sedan one-way drop ₹3,000, SUV ₹4,500 — toll, AP entry and driver bata included. Round trip starts at ₹14/km sedan with 250 km/day cap." },
    { q: "What is the Sri City to Chennai Airport (MAA) distance?", a: `${SRI_CITY_AIRPORT_TIME_ANSWER} Sedan ₹3,000, SUV ₹4,500 and Innova Crysta ₹5,500 are all-inclusive.` },
    { q: "Which is the nearest airport to Sri City and Krea University?", a: `Chennai International Airport (MAA) is the primary nearest airport — ${SRI_CITY_AIRPORT_FACTS.distanceKm} km and ${SRI_CITY_AIRPORT_FACTS.durationText} via the ${SRI_CITY_AIRPORT_FACTS.routeText}. ${SRI_CITY_AIRPORT_FACTS.trafficText} Tirupati (Renigunta) International Airport (TIR) is 115 km / 2 hr 30 min via the Naidupeta–Tirupati National Highway.` },
    { q: "How far is Tada railway station from Sri City?", a: "Tada railway station is 12 km / 20 minutes from Sri City main gate. Sedan pickup ₹600, SUV ₹900. Drivers track Howrah Mail, Coromandel Express and Tirupati passenger arrivals for on-time pickups." },
    { q: "How many companies operate in Sri City today?", a: "Sri City hosts 200+ operational companies across electronics, auto, FMCG, personal care, pharma, building materials and paper — including Kimberly-Clark, Daikin, Daikin Aluminium, LG Electronics, PepsiCo, Kellogg's, Panasonic, Havells, Blue Star, Thermax, Isuzu, Colgate-Palmolive, Mondelez, Cadbury, Hero MotoCorp, Alstom, Kobelco, PG Technoplast and Solum India Hightech. The authoritative live tenant list is maintained by Sri City Pvt Ltd at sricity.in." },
    { q: "Does City Cabs serve all Sri City company gates?", a: "Yes. We pick up & drop at all Sri City SEZ gates — Kimberly-Clark, Daikin, LG Electronics, Kellogg's, Isuzu, Colgate, PepsiCo, Mondelez, Hero MotoCorp, Cadbury, Alstom, Panasonic, Havells, Thermax and PG Technoplast — plus KREA University academic block, IIIT Sri City Chittoor, IFMR and the Sri City schools. Pre-booked badged drivers for vendor and visitor entries." },
    { q: "How do I get from Sri City to Kattupalli or Krishnapatnam Port?", a: "Sri City to Kattupalli Port is 65 km / 1 hr 15 min via NH-16 and the port service road — sedan ₹1,900, SUV ₹3,500. Sri City to Krishnapatnam Port is 95 km / 1 hr 45 min via NH-16 north — sedan ₹4,000, SUV ₹5,500. Used daily for export/import supervisor runs, shipping-line vendor visits and expat surveyor pickups." },
    { q: "What is the Gummidipoondi to Chennai Airport distance?", a: "Gummidipoondi to Chennai Airport (MAA) is 60 km / 1 hr 30 min via NH-16 and Outer Ring Road. Sedan ₹1,800, SUV ₹2,800. Common route for early-morning shift travellers from Sri City and Tada industries staying in Gummidipoondi." },
  ],

};

export const sullurupetaIntent: ClusterIntent = {
  heading: "Sullurupeta Distance & Fare — Chennai Airport, Sri City, Tirupati",
  intro:
    "Sullurupeta (Pin 524121) sits on NH-16, 85 km from Chennai Central and 95 km from Chennai Airport (about 3 hours each via the City route), and 25 km from Sri City. It is the nearest town for Satish Dhawan Space Centre (Sriharikota / SHAR), Pulicat Lake and Naidupet industrial belt. City Cabs runs 24/7 pre-booked sedan and SUV transfers with online and WhatsApp booking.",
  distanceRows: [
    { from: "Sullurupeta", to: "Chennai Airport (MAA)", distance: "95 km", drive: "3 hr", sedan: "₹3,500", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Chennai Central", distance: "85 km", drive: "3 hr", sedan: "₹3,500", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Sri City", distance: "25 km", drive: "45 min", sedan: "₹1,200", suv: "₹2,000" },
    { from: "Sullurupeta", to: "Tada", distance: "12 km", drive: "20 min", sedan: "₹800", suv: "₹1,500" },
    { from: "Sullurupeta", to: "Tirupati", distance: "75 km", drive: "1 hr 30 min", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Sriharikota (SHAR)", distance: "18 km", drive: "30 min", sedan: "₹1,800", suv: "₹2,500" },
  ],
  faqs: [
    { q: "What is the Sullurupeta to Chennai Airport distance?", a: SULLURUPETA_AIRPORT.directAnswer },
    { q: "What is the Sri City to Sullurupeta distance?", a: "Sri City to Sullurupeta is 25 km / 45 minutes via NH-16 service road. Sedan ₹1,200, SUV ₹2,000 — used daily by Kimberly-Clark, Krea University and Kellogg's commuters." },
    { q: "Is a cab available from Sullurupeta to Tirupati?", a: "Yes — Sullurupeta to Tirupati is 75 km / 1 hr 30 min via NH-16 and Sri Kalahasti. Sedan ₹3,200, SUV ₹4,500. Round-trip darshan packages from ₹3,500 with 6-hour Tirumala wait." },
    { q: "Can I book a cab from Sullurupeta to Sriharikota (SHAR)?", a: "Yes. Sullurupeta to SHAR / Satish Dhawan Space Centre is 18 km / 30 minutes. We arrange escorted entry-gate drops for ISRO visitors and contractors with photo-ID drivers." },
  ],
};

// Airport rows derive fares from the canonical AIRPORT_SLABS so this table can
// never publish a price that differs from the booking quote.
const airportRow = (from: string, km: number, drive: string): DistanceRow => ({
  from,
  to: "Chennai Airport",
  distance: `${km} km`,
  drive,
  sedan: `₹${airportSlabFare("sedan", km).toLocaleString("en-IN")}`,
  suv: `₹${airportSlabFare("suv", km).toLocaleString("en-IN")}`,
});

export const airportIntent: ClusterIntent = {
  heading: "Chennai Airport (MAA) — Distance & Fare from Every Locality",
  intro:
    "Chennai International Airport (MAA) sits in Meenambakkam, 21 km south-west of T.Nagar. Below are the fixed distance-slab fares City Cabs Chennai uses for pre-booked airport pickup and drop from major localities, with 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals.",
  distanceRows: [
    airportRow("Velachery", 14, "30 min"),
    airportRow("Porur", 18, "35 min"),
    airportRow("Chromepet", 9, "20 min"),
    airportRow("Pallikaranai", 16, "35 min"),
    airportRow("Thiruvanmiyur", 18, "40 min"),
    airportRow("Sholinganallur", 22, "45 min"),
    airportRow("OMR (Siruseri)", 32, "55 min"),
    airportRow("T.Nagar", 16, "30 min"),
    airportRow("Anna Nagar", 19, "40 min"),
    airportRow("Adyar", 15, "30 min"),
  ],
  faqs: [
    { q: "What is the Velachery to Chennai Airport distance?", a: `Velachery to Chennai Airport (MAA) is about 14 km via 100ft Road and GST Road — 25–35 minutes by cab. Fixed airport fare: sedan ₹${airportSlabFare("sedan", 14).toLocaleString("en-IN")}, SUV ₹${airportSlabFare("suv", 14).toLocaleString("en-IN")}.` },
    { q: "What is the Porur to Chennai Airport distance and taxi fare?", a: `Porur to MAA is about 18 km via Mount-Poonamallee Road, 30–40 minutes. Sedan ₹${airportSlabFare("sedan", 18).toLocaleString("en-IN")}, SUV ₹${airportSlabFare("suv", 18).toLocaleString("en-IN")}. Pre-booked doorstep pickup 24/7, subject to confirmation.` },
    { q: "How much is a city airport taxi in Chennai?", a: "Chennai airport transfers use fixed distance slabs: sedan ₹800 up to 15 km and ₹1,000 up to 20 km; SUV ₹1,500 up to 15 km. Longer distances use the next published slab, shown in your quote before booking." },
    { q: "Chromepet to airport distance?", a: `Chromepet to Chennai Airport is about 9 km / 20 minutes — the closest GST-Road suburb. Sedan ₹${airportSlabFare("sedan", 9).toLocaleString("en-IN")}, SUV ₹${airportSlabFare("suv", 9).toLocaleString("en-IN")} (minimum airport slab).` },
    { q: "Sholinganallur and OMR to airport?", a: `Sholinganallur to MAA is about 22 km (sedan ₹${airportSlabFare("sedan", 22).toLocaleString("en-IN")}); Siruseri on OMR about 32 km (sedan ₹${airportSlabFare("sedan", 32).toLocaleString("en-IN")}). Pre-book early-morning departures.` },
    { q: "Can I get a cab from Chennai airport at any hour?", a: "Pre-booked airport trips are serviced 24/7, subject to booking confirmation. WhatsApp +91 84282 97982 with your flight details; a suitable sedan or SUV is confirmed once the booking is confirmed." },
  ],
};
