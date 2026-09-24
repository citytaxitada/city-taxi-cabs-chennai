// Per-cluster distance/fare/FAQ data targeting zero-click GSC queries.
// Wired into QueryIntentBlock + QueryFAQBlock on the relevant landing pages.
// Patch B (Plan v1) — June 2026.

import { sriCityNelloreLeg } from "./clusterLegFacts";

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
    "Sri City (SEZ) is 90 km north of Chennai on NH-16, just past Tada in Andhra Pradesh. The drive takes 1 hr 45 min – 2 hr 15 min depending on Redhills and Gummidipoondi traffic. Chennai Airport (MAA) to Sri City is 90 km / 2 hr 15 min via ORR + NH-16. Below are exact distances and one-way fares used by City Cabs Chennai for 24/7 verified sedan/SUV transfers — Krea University, Kimberly-Clark, Kellogg's, Isuzu, Colgate, Pepsi and Mondelez gates included.",
  distanceRows: [
    { from: "Chennai (T.Nagar)", to: "Sri City Main Gate", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Chennai Airport (MAA)", to: "Sri City / Krea", distance: "90 km", drive: "2 hr 15 min", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Tada Railway Station", to: "Sri City", distance: "12 km", drive: "20 min", sedan: "₹600", suv: "₹900" },
    { from: "Sri City", to: "Chennai (one-way drop)", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Chennai Airport (MAA)", distance: "90 km", drive: "2 hr 15 min", sedan: "₹3,000", suv: "₹4,500" },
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
    { q: "What is the Sri City to Chennai Airport (MAA) distance?", a: "Sri City to Chennai Airport (MAA) is 90 km via NH-16 and Outer Ring Road — 2 hr to 2 hr 15 min. Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500, all-inclusive. Pre-book 90 minutes ahead for 4–8 AM international departures." },
    { q: "Which is the nearest airport to Sri City and Krea University?", a: "Chennai International Airport (MAA) is the primary nearest airport — 90 km / 2 hr 15 min via NH-16 with wide domestic and international connectivity. Tirupati (Renigunta) International Airport (TIR) is 115 km / 2 hr 30 min via the new Naidupeta–Tirupati National Highway (grade-separated, minimal signals) and is a good alternative for domestic flights from Hyderabad, Bengaluru, Delhi and Mumbai." },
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
    "Sullurupeta (Pin 524121) sits on NH-16, 85 km north of Chennai Airport and 25 km from Sri City. It is the nearest town for Satish Dhawan Space Centre (Sriharikota / SHAR), Pulicat Lake and Naidupet industrial belt. City Cabs runs 24/7 verified sedan and SUV transfers with online and WhatsApp booking.",
  distanceRows: [
    { from: "Sullurupeta", to: "Chennai Airport (MAA)", distance: "85 km", drive: "2 hr", sedan: "₹3,500", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Chennai (T.Nagar)", distance: "85 km", drive: "2 hr", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Sri City", distance: "25 km", drive: "45 min", sedan: "₹1,200", suv: "₹2,000" },
    { from: "Sullurupeta", to: "Tada", distance: "12 km", drive: "20 min", sedan: "₹800", suv: "₹1,500" },
    { from: "Sullurupeta", to: "Tirupati", distance: "75 km", drive: "1 hr 30 min", sedan: "₹3,200", suv: "₹4,500" },
    { from: "Sullurupeta", to: "Sriharikota (SHAR)", distance: "18 km", drive: "30 min", sedan: "₹1,800", suv: "₹2,500" },
  ],
  faqs: [
    { q: "What is the Sullurupeta to Chennai Airport distance?", a: "Sullurupeta to Chennai Airport (MAA) is 85 km via NH-16 — 1 hr 45 min to 2 hr 15 min by cab depending on Tada toll and Redhills traffic. Sedan one-way ₹3,500, SUV ₹4,500, all toll included." },
    { q: "What is the Sri City to Sullurupeta distance?", a: "Sri City to Sullurupeta is 25 km / 45 minutes via NH-16 service road. Sedan ₹1,200, SUV ₹2,000 — used daily by Kimberly-Clark, Krea University and Kellogg's commuters." },
    { q: "Is a cab available from Sullurupeta to Tirupati?", a: "Yes — Sullurupeta to Tirupati is 75 km / 1 hr 30 min via NH-16 and Sri Kalahasti. Sedan ₹3,200, SUV ₹4,500. Round-trip darshan packages from ₹3,500 with 6-hour Tirumala wait." },
    { q: "Can I book a cab from Sullurupeta to Sriharikota (SHAR)?", a: "Yes. Sullurupeta to SHAR / Satish Dhawan Space Centre is 18 km / 30 minutes. We arrange escorted entry-gate drops for ISRO visitors and contractors with photo-ID drivers." },
  ],
};

export const airportIntent: ClusterIntent = {
  heading: "Chennai Airport (MAA) — Distance & Fare from Every Locality",
  intro:
    "Chennai International Airport (MAA) sits in Meenambakkam, 21 km south-west of T.Nagar. Below is the live distance-and-fare matrix used by City Cabs Chennai for 24/7 metered airport pickup and drop from every major locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar, Anna Nagar and ECR — with flight tracking and 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals.",
  distanceRows: [
    { from: "Velachery", to: "Chennai Airport", distance: "14 km", drive: "30 min", sedan: "₹650", suv: "₹950" },
    { from: "Porur", to: "Chennai Airport", distance: "18 km", drive: "35 min", sedan: "₹750", suv: "₹1,100" },
    { from: "Chromepet", to: "Chennai Airport", distance: "9 km", drive: "20 min", sedan: "₹550", suv: "₹900" },
    { from: "Pallikaranai", to: "Chennai Airport", distance: "16 km", drive: "35 min", sedan: "₹700", suv: "₹1,050" },
    { from: "Thiruvanmiyur", to: "Chennai Airport", distance: "18 km", drive: "40 min", sedan: "₹750", suv: "₹1,100" },
    { from: "Sholinganallur", to: "Chennai Airport", distance: "22 km", drive: "45 min", sedan: "₹850", suv: "₹1,250" },
    { from: "OMR (Siruseri)", to: "Chennai Airport", distance: "32 km", drive: "55 min", sedan: "₹1,150", suv: "₹1,700" },
    { from: "T.Nagar", to: "Chennai Airport", distance: "16 km", drive: "30 min", sedan: "₹700", suv: "₹1,050" },
    { from: "Anna Nagar", to: "Chennai Airport", distance: "19 km", drive: "40 min", sedan: "₹800", suv: "₹1,200" },
    { from: "Adyar", to: "Chennai Airport", distance: "15 km", drive: "30 min", sedan: "₹650", suv: "₹950" },
  ],
  faqs: [
    { q: "What is the Velachery to Chennai Airport distance?", a: "Velachery to Chennai Airport (MAA) is 14 km via 100ft Road and GST Road — 25–35 minutes by cab. Sedan fixed fare ₹650, SUV ₹950, toll and parking included." },
    { q: "What is the Porur to Chennai Airport distance and taxi fare?", a: "Porur to MAA airport is 18 km via Mount-Poonamallee Road and GST Road, 30–40 minutes. Sedan ₹750, SUV ₹1,100. Doorstep pickup 24/7." },
    { q: "How much is a city airport taxi in Chennai?", a: "City Cabs Chennai airport taxi minimum is ₹800 sedan / ₹1,500 SUV for the first 12 km, then ₹15/km sedan and ₹22/km SUV. Most city-area drops fall in the ₹550–₹1,200 sedan range." },
    { q: "Chromepet to airport distance?", a: "Chromepet to Chennai Airport is just 9 km / 20 minutes — the closest GST-Road suburb. Sedan ₹550, SUV ₹900, with a ₹150 night surcharge between 10 PM and 6 AM." },
    { q: "Sholinganallur and OMR to airport?", a: "Sholinganallur to MAA is 22 km (₹850 sedan); Siruseri/Navalur on OMR 28–32 km (₹1,050–₹1,150 sedan). Pre-book early-morning international departures with flight tracking." },
    { q: "Can I get a cab from Chennai airport at any hour?", a: "Pre-booked airport trips are serviced 24/7, subject to booking confirmation. WhatsApp +91 84282 97982 with your flight details and a verified sedan or SUV is assigned once the booking is confirmed." },
  ],
};
