/**
 * /cab-booking-chennai enrichment content. Read by BookReliableCab.tsx and by
 * scripts/vite-plugin-prerender.mjs so raw HTML matches the hydrated page.
 * Tariff values are owner-stated (10 Dec 2026).
 */
export interface TariffRow { service: string; vehicle: string; fare: string; note: string }
export interface Story { heading: string; hook: string; body: string }
export interface Faq { q: string; a: string }

export const CAB_BOOKING_TARIFF: TariffRow[] = [
  { service: "Chennai Airport Transfer", vehicle: "Sedan", fare: "From ₹800", note: "Pickup and drop at MAA T1/T4 (Domestic) and T2 (International); pickup from West MLCP" },
  { service: "Chennai Airport Transfer", vehicle: "SUV", fare: "From ₹1,500", note: "For families and international travellers with extra luggage" },
  { service: "Local Rental", vehicle: "Sedan · 4 hr / 40 km", fare: "₹1,300", note: "Hospital visits, shopping and short errands" },
  { service: "Local Rental", vehicle: "Sedan · 8 hr / 80 km", fare: "₹2,300", note: "Full-day meetings and multi-stop city trips" },
  { service: "Local Rental", vehicle: "Sedan · 10 hr / 100 km", fare: "₹2,800", note: "Long city days and hospital or wedding schedules" },
  { service: "Outstation One-Way (Drop Taxi)", vehicle: "Sedan", fare: "From ₹15/km", note: "Pay for the one-way distance only" },
  { service: "Outstation One-Way (Drop Taxi)", vehicle: "SUV", fare: "₹22/km", note: "One-way drop with room for family luggage" },
  { service: "Outstation", vehicle: "Toyota Innova Crysta (6+1)", fare: "₹21/km", note: "Round trip only" },
  { service: "Outstation", vehicle: "Tempo Traveller (12+1)", fare: "₹24/km", note: "Round trip only" },
];

export const CAB_BOOKING_STORIES: Story[] = [
  {
    heading: "Chennai airport night taxi service for a loved one landing from abroad",
    hook: "Are you looking for a safe airport taxi service to pick up your daughter who is arriving from abroad after midnight?",
    body: "International flights often reach Chennai Airport's T2 between midnight and 4 AM. When you book airport taxi rides with us in advance, you share the flight number, and the driver and vehicle details reach you before pickup. The pickup happens from the West Multi-Level Car Park, the driver helps with heavy check-in bags, and you can follow along on WhatsApp until she reaches home. A pre-booked Chennai airport transfer means nobody has to bargain with strangers at the exit after a long-haul flight.",
  },
  {
    heading: "Patient, gentle rides for elderly parents and senior citizens",
    hook: "Do your parents need a calm, unhurried cab for a hospital check-up or a temple visit while you are at work?",
    body: "Senior citizens find app cabs stressful — rushed pickups, last-minute cancellations and drivers who will not wait. Our taxi service in Chennai lets you book a sedan with easy seat height, ask for slow and smooth driving, and keep the car waiting through a long hospital queue with our full day cabs. Walkers, folding wheelchairs and medicine bags fit in the boot, and the driver helps them in and out at the gate.",
  },
  {
    heading: "Comfortable travel for expecting mothers and mothers with infants",
    hook: "Travelling to a scan appointment in your third trimester, or taking a newborn home for the first time?",
    body: "With online cab booking in Chennai you can choose the pickup time that suits your doctor's slot instead of waiting on the roadside. Every car is cleaned before the trip, the driver is asked to avoid sudden braking on speed breakers, and stops for feeding, rest or a washroom break are fine. Families travelling with a pram and a hospital bag can pick an SUV for the extra space.",
  },
  {
    heading: "One day trip to Mahabalipuram or Kanchipuram with family",
    hook: "Want a relaxed Sunday out of the city without driving through traffic yourself?",
    body: "A one day trip to Mahabalipuram along the East Coast Road takes in the Shore Temple, Five Rathas and Arjuna's Penance, with time for a seafood lunch by the beach. A one day trip to Kanchipuram covers the Ekambareswarar and Kailasanathar temples and the silk weavers' societies, where you can buy a saree straight from the loom. The driver waits at every stop, so grandparents and children can rest whenever they need.",
  },
  {
    heading: "Crysta car rental and Tempo Traveller rental in Chennai for groups",
    hook: "Taking the whole family to a wedding, a pilgrimage or a hill station together?",
    body: "Splitting a family across three small cabs means three drivers and nobody arriving together. A Crysta car rental seats six passengers comfortably with captain seats and roof AC vents, ideal for elders on a long drive. For larger groups, a Tempo Traveller rental in Chennai seats twelve plus the driver with luggage at the back. Both are booked as round trips at the published per-km rate.",
  },
  {
    heading: "Drop taxi service and one way taxi for relocations and urgent trips",
    hook: "Moving to Bangalore for a new job, or rushing home to Tirupati or Vellore for a family emergency?",
    body: "Our drop taxi service charges only for the distance you actually travel one way — you do not pay for the car's empty return. A one way taxi in a sedan starts from ₹15/km, and an SUV is ₹22/km, with driver and vehicle details shared before pickup. Students heading to college hostels and vendors carrying samples to clients use the same booking, any day of the week.",
  },
];

export const CAB_BOOKING_FAQS: Faq[] = [
  { q: "How do I book a cab in Chennai online?", a: "Use the booking form on cabschennai.in, call +91 8428297982 or send a WhatsApp message. You receive a booking confirmation, and driver and vehicle details are shared before pickup." },
  { q: "Is the Chennai airport taxi available at night?", a: "Yes. Pre-booked airport pickups and drops run 24/7, including late-night international arrivals at T2. Share your flight number when you book." },
  { q: "Where is the taxi pickup point at Chennai Airport?", a: "Pickups are from the West Multi-Level Car Park (West MLCP), a short walk from the arrival exits of T1, T2 and T4." },
  { q: "Can I book an Innova Crysta or Tempo Traveller for a one-way trip?", a: "No. Innova Crysta (₹21/km) and Tempo Traveller (₹24/km) are offered as round trips only. For one-way drops, choose a sedan (from ₹15/km) or an SUV (₹22/km)." },
  { q: "Is a cab suitable for elderly parents or a pregnant passenger?", a: "Yes. You can ask for gentle driving, extra waiting time and rest stops when you book. Full-day packages keep the car with you through long hospital visits." },
  { q: "How much is a full day cab in Chennai?", a: "A sedan local rental is ₹1,300 for 4 hours / 40 km, ₹2,300 for 8 hours / 80 km and ₹2,800 for 10 hours / 100 km." },
];
