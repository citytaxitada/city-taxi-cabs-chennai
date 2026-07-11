// Per-cluster distance/fare/FAQ data targeting zero-click GSC queries.
// Wired into QueryIntentBlock + QueryFAQBlock on the relevant landing pages.
// Patch B (Plan v1) — June 2026.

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
    "Sri City (SEZ) is 90 km north of Chennai on NH-16, just past Tada in Andhra Pradesh. The drive takes 1 hr 45 min – 2 hr 15 min depending on Redhills and Gummidipoondi traffic. Chennai Airport (MAA) to Sri City is 95 km / 2 hr 15 min via ORR + NH-16. Below are exact distances and one-way fares used by City Cabs Chennai for 24/7 verified sedan/SUV transfers — Krea University, Kimberly-Clark, Kellogg's, Isuzu, Colgate, Pepsi and Mondelez gates included.",
  distanceRows: [
    { from: "Chennai (T.Nagar)", to: "Sri City Main Gate", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Chennai Airport (MAA)", to: "Sri City / Krea", distance: "95 km", drive: "2 hr 15 min", sedan: "₹3,200", suv: "₹4,800" },
    { from: "Tada Railway Station", to: "Sri City", distance: "12 km", drive: "20 min", sedan: "₹600", suv: "₹900" },
    { from: "Sri City", to: "Chennai (one-way drop)", distance: "90 km", drive: "2 hr", sedan: "₹3,000", suv: "₹4,500" },
    { from: "Sri City", to: "Sullurupeta", distance: "20 km", drive: "30 min", sedan: "₹750", suv: "₹1,100" },
    { from: "Sri City", to: "Tirupati", distance: "75 km", drive: "1 hr 30 min", sedan: "₹2,400", suv: "₹3,600" },
    { from: "Gummidipoondi", to: "Sri City", distance: "32 km", drive: "45 min", sedan: "₹1,100", suv: "₹1,650" },
  ],
  faqs: [
    { q: "What is the Chennai to Sri City distance and how long is the drive?", a: "Chennai to Sri City is 90 km via NH-16 (Tada exit). Door-to-door drive time is 1 hr 45 min to 2 hr 15 min depending on Redhills, Gummidipoondi and Tada toll traffic. City Cabs sedan one-way fare is ₹3,000 inclusive of toll." },
    { q: "What is the Chennai Airport to Sri City Tada distance?", a: "Chennai Airport (MAA) to Sri City Tada is 95 km via Outer Ring Road + NH-16 — about 2 hr 15 min by sedan. Fixed fare ₹3,200 (sedan) / ₹4,800 (SUV), flight tracking and 45-min free wait included." },
    { q: "Which is the nearest airport to Krea University Sri City?", a: "Chennai International Airport (MAA) is the nearest airport to Krea University — 95 km / 2 hr 15 min via NH-16. Tirupati Airport (TIR) is 80 km away but has fewer connections. We run scheduled Krea student & parent transfers from MAA." },
    { q: "How far is Tada railway station from Sri City?", a: "Tada railway station is 12 km / 20 minutes from Sri City main gate. Sedan pickup ₹600, SUV ₹900. Drivers track Howrah Mail, Coromandel Express and Tirupati passenger arrivals for on-time pickups." },
    { q: "What is the Sri City to Chennai cab fare?", a: "Sri City to Chennai one-way drop fare is ₹3,000 (sedan, 4+1) and ₹4,500 (SUV, 6+1) — all-inclusive of toll, AP entry and driver bata. Round trip starts at ₹14/km sedan with 250 km/day cap." },
    { q: "Does City Cabs serve all Sri City company gates?", a: "Yes. We pick up & drop at all Sri City SEZ gates — Kimberly-Clark, Kellogg's, Isuzu, Colgate, Pepsi, Mondelez, Hero MotoCorp, Cadbury, Alstom and the Krea University academic block. Pre-booked badged drivers for vendor and visitor entries." },
  ],
};

export const sullurupetaIntent: ClusterIntent = {
  heading: "Sullurupeta Distance & Fare — Chennai Airport, Sri City, Tirupati",
  intro:
    "Sullurupeta (Pin 524121) sits on NH-16, 85 km north of Chennai Airport and 20 km from Sri City. It is the nearest town for Satish Dhawan Space Centre (Sriharikota / SHAR), Pulicat Lake and Naidupet industrial belt. City Cabs runs 24/7 verified sedan and SUV transfers with online and WhatsApp booking.",
  distanceRows: [
    { from: "Sullurupeta", to: "Chennai Airport (MAA)", distance: "85 km", drive: "2 hr", sedan: "₹2,500", suv: "₹4,000" },
    { from: "Sullurupeta", to: "Chennai (T.Nagar)", distance: "85 km", drive: "2 hr", sedan: "₹2,500", suv: "₹4,000" },
    { from: "Sullurupeta", to: "Sri City", distance: "20 km", drive: "30 min", sedan: "₹750", suv: "₹1,100" },
    { from: "Sullurupeta", to: "Tada", distance: "10 km", drive: "15 min", sedan: "₹500", suv: "₹750" },
    { from: "Sullurupeta", to: "Tirupati", distance: "65 km", drive: "1 hr 20 min", sedan: "₹2,200", suv: "₹3,300" },
    { from: "Sullurupeta", to: "Sriharikota (SHAR)", distance: "18 km", drive: "30 min", sedan: "₹700", suv: "₹1,050" },
  ],
  faqs: [
    { q: "What is the Sullurupeta to Chennai Airport distance?", a: "Sullurupeta to Chennai Airport (MAA) is 85 km via NH-16 — 1 hr 45 min to 2 hr 15 min by cab depending on Tada toll and Redhills traffic. Sedan one-way ₹2,500, SUV ₹4,000, all toll included." },
    { q: "What is the Sri City to Sullurupeta distance?", a: "Sri City to Sullurupeta is 20 km / 30 minutes via NH-16 service road. Sedan ₹750, SUV ₹1,100 — used daily by Kimberly-Clark, Krea University and Kellogg's commuters." },
    { q: "Is a cab available from Sullurupeta to Tirupati?", a: "Yes — Sullurupeta to Tirupati is 65 km / 1 hr 20 min via NH-16 Naidupet route. Sedan ₹2,200, SUV ₹3,300. Round-trip darshan packages from ₹3,500 with 6-hour Tirumala wait." },
    { q: "Can I book a cab from Sullurupeta to Sriharikota (SHAR)?", a: "Yes. Sullurupeta to SHAR / Satish Dhawan Space Centre is 18 km / 30 minutes. We arrange escorted entry-gate drops for ISRO visitors and contractors with photo-ID drivers." },
  ],
};

export const airportIntent: ClusterIntent = {
  heading: "Chennai Airport (MAA) — Distance & Fare from Every Locality",
  intro:
    "Chennai International Airport (MAA) sits in Meenambakkam, 21 km south-west of T.Nagar. Below is the live distance-and-fare matrix used by City Cabs Chennai for 24/7 metered airport pickup and drop from every major locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar, Anna Nagar and ECR — with flight tracking and 45 minutes of free wait.",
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
    { q: "Can I get a cab from Chennai airport at any hour?", a: "Yes — City Cabs runs a 24×7 standby fleet at MAA Terminals T1, T2, T3 and T4. WhatsApp +91 84282 97982 on landing; a verified sedan or SUV is dispatched in 10–15 minutes." },
  ],
};
