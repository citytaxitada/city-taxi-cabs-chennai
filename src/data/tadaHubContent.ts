// Tada regional hub content for /chennai-to-tada-taxi. React (TadaHubBlock)
// and the prerender (vite-plugin-prerender.mjs) both read this file.
// Fares: only the published Chennai ↔ Tada flat fare is stated; every other
// trip is quoted at booking — never type new fares here.

export interface TadaHubGroup {
  id: string;
  heading: string;
  answer: string;
  points: string[];
}

export const TADA_HUB_INTRO =
  "Tada sits on NH-16 right at the Tamil Nadu – Andhra Pradesh border, which makes it the natural base for Ekam, Sri City, Sullurupeta, Sriharikota, Pulicat and the Tirupati temple circuit. City Cabs Chennai runs pre-booked cabs from Tada and Sullurupeta railway stations, Sri City hotels, factory gates and campuses to every point below. The Chennai ↔ Tada one-way fare is a flat Sedan ₹3,000, SUV ₹5,200 and Tempo Traveller ₹11,500, inclusive of toll, AP–TN permit, driver bata and GST; Ekam airport and Nemam transfers have a separate owner-confirmed fixed fare below; railway, multi-stop and other trips require a written quote.";

export const TADA_HUB_GROUPS: TadaHubGroup[] = [
  {
    id: "ekam",
    heading: "Ekam station transfers from Tada and Sullurupeta",
    answer:
      "Visitors arriving by train for Ekam usually get down at Tada or Sullurupeta railway station. Share your train number and coach; the driver waits at the station exit and drops you at the campus you are registered for, with return pickups timed to the end of your programme.",
    points: [
      "Tada / Sullurupeta Railway Station → Ekam Temple – Oneness World Centre for Enlightenment",
      "Tada / Sullurupeta Railway Station → Ekam City – Svasti Campus",
      "Tada / Sullurupeta Railway Station → Ekam City – Param Campus",
      "Tada / Sullurupeta Railway Station → Ekam City – Sattva Campus (use your registration pin)",
      "Campus → Chennai Airport (MAA) or Chennai Central for departing seekers and international visitors",
    ],
  },
  {
    id: "transit",
    heading: "Tada to railway stations, bus terminals and Chennai Airport",
    answer:
      "For airport runs the driver tracks your flight and meets you at West MLCP on arrival; for departures we leave Tada with enough buffer to report 2 hours before domestic and 3 hours before international flights.",
    points: [
      "Tada → Sullurupeta Railway Station",
      "Tada → Chennai Airport (MAA, T1/T4 domestic, T2 international)",
      "Tada → Chennai Central (MAS) and Chennai Egmore (MS) railway stations",
      "Tada → CMBT Koyambedu, Madhavaram (MMBT) and Kilambakkam (KCBT) bus terminals",
      "Tada → Gummidipoondi and any address in Chennai city",
    ],
  },
  {
    id: "outstation",
    heading: "Outstation trips and day trips from Tada",
    answer:
      "Long trips from Tada go north on NH-16 or west towards the temple towns. Fares are quoted at booking for the exact pickup and drop, with tolls, permits and driver bata stated up front.",
    points: [
      "Tada → Nellore and Tada → Vijayawada (NH-16)",
      "Tada → Tirupati and Tada → Tirumala (Balaji darshan)",
      "Tada → Sri Kalahasti Temple for Rahu–Ketu pooja and darshan",
      "Tada → Bengaluru",
      "Tada → Mahabalipuram one-day trip (Shore Temple, Pancha Rathas)",
    ],
  },
  {
    id: "sricity",
    heading: "Sri City factories, campuses and residences",
    answer:
      "Engineers, auditors, vendors and visiting management travel daily between Tada, Sri City plant gates and Chennai. We provide shift pickups, gate drops and GST invoices for company billing.",
    points: [
      "Hero MotoCorp, Isuzu Motors, Apollo Tyres and Alstom Transport",
      "Thermax Limited, BLL Valve, Daikin, Havells and Blue Star",
      "Mondelez International and Colgate-Palmolive",
      "IIIT Sri City (Chittoor), KREA University and Accord School",
      "Creekside Apartments and other Sri City gated communities",
    ],
  },
  {
    id: "hotels",
    heading: "Hotels and stays around Tada and Sri City",
    answer:
      "Business guests and families staying near Sri City can book a hotel pickup for the airport, station or plant. Hotels are listed as common pickup points, not partners of City Cabs.",
    points: [
      "ILARA Hotel & Spa",
      "Big Stay",
      "Swathi Residency",
      "SRM Grandeurs",
      "Senri by Yuhi",
      "Restaurant stops on request along NH-16 for families and visiting teams",
    ],
  },
  {
    id: "industrial",
    heading: "Other industrial areas reached from Tada",
    answer:
      "Beyond Sri City, Tada is the closest base for the APIIC estates along NH-16 and for ISRO's launch centre.",
    points: [
      "Tada → Mambattu APIIC industrial area",
      "Tada → Pudi",
      "Tada → Naidupeta and Menakur APIIC industrial areas",
      "Tada → ISRO Satish Dhawan Space Centre (SHAR), Sriharikota — contractor and visitor trips",
    ],
  },
  {
    id: "nature",
    heading: "Temples, lakes and bird sanctuaries near Tada",
    answer:
      "Winter (November to February) is the best season for birds and the Tada Falls trek. Families with elderly parents or small children can ask for short, unhurried itineraries.",
    points: [
      "Nelapattu Bird Sanctuary (pelicans and painted storks)",
      "Pulicat Lake bird watching (flamingos in winter)",
      "Sri Chengalamma Parameswari Temple, Sullurupeta darshan",
      "Ubbalamadugu (Tada Falls) trekking base",
    ],
  },
];

export const TADA_HUB_FAQS = [
  {
    question: "Can I book a cab from Sullurupeta or Tada railway station to Ekam?",
    answer:
      "Yes. Share your train and arrival time when booking; the driver meets you at the station exit and drops you at Ekam Temple, Svasti Campus or Param Campus.",
  },
  {
    question: "Do you provide cabs from Tada to Sri City companies like Hero MotoCorp or Isuzu?",
    answer:
      "Yes. We run pre-booked plant-gate drops and shift pickups across Sri City, with GST invoices for company billing.",
  },
  {
    question: "What is the taxi fare from Tada to Chennai Airport?",
    answer:
      "The Chennai ↔ Tada one-way fare is a flat Sedan ₹3,000, SUV ₹5,200 and Tempo Traveller ₹11,500, inclusive of toll, AP–TN permit, driver bata and GST.",
  },
  {
    question: "Can I book Tada to Sri Kalahasti for Rahu–Ketu pooja?",
    answer:
      "Yes. Tell us the pooja slot when booking; the fare is quoted for the exact trip and the driver waits while you complete darshan.",
  },
];
