import { TIRUPATI_PACKAGE_SUMMARY } from "@/data/tirupatiPackageFacts";
// Chennai Localities Data for Location Hub and Locality Pages

export interface ChennaiLocality {
  slug: string;
  name: string;
  zone: 'north' | 'south' | 'central' | 'west';
  pinCodes: string[];
  description: string;
  pickupPoints: string[];
  popularRoutes: { destination: string; distance: string; fare: string }[];
  faqs: { question: string; answer: string }[];
  latitude: number;
  longitude: number;
  landmarks: string[];
}

// 30+ localities for comprehensive Chennai coverage
export const chennaiLocalities: ChennaiLocality[] = [
  // ===== EXISTING 10 LOCALITIES =====
  {
    slug: "anna-nagar",
    name: "Anna Nagar",
    zone: "west",
    pinCodes: ["600040", "600101", "600102"],
    description: "Anna Nagar is one of Chennai's most prestigious residential neighborhoods, known for its wide tree-lined avenues, upscale shopping complexes, and excellent connectivity. Home to the iconic Anna Nagar Tower and numerous educational institutions, this locality is a prime hub for outstation cab bookings to destinations like Tirupati, Pondicherry, and Bangalore.",
    pickupPoints: [
      "Anna Nagar Tower",
      "Shanti Colony",
      "2nd Avenue Main Road",
      "Anna Nagar Roundtana",
      "Thirumangalam Metro Station",
      "VR Mall Anna Nagar"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" }
    ],
    faqs: [
      { question: "How to book a cab from Anna Nagar to Chennai Airport?", answer: "{AIRPORT_ANSWER} Book online or call +91 8428297982 for doorstep pickup." },
      { question: "What is the taxi fare from Anna Nagar to Tirupati?", answer: "One-way sedan fare is ₹3,500. SUV (Ertiga/Carens) is ₹5,800. Toll, AP permit and driver bata apply as stated at booking." },
      { question: "Are outstation cabs available 24/7 in Anna Nagar?", answer: "Yes, City Cabs operates 24/7 on advance booking in Anna Nagar with sedans, SUVs, and Maxi Cabs. Early morning and late night pickups available." }
    ],
    latitude: 13.0850,
    longitude: 80.2101,
    landmarks: ["Anna Nagar Tower", "VR Mall", "Shanti Colony", "Anna Nagar Flyover"]
  },
  {
    slug: "t-nagar",
    name: "T. Nagar",
    zone: "central",
    pinCodes: ["600017", "600018"],
    description: "T. Nagar (Thyagaraya Nagar) is Chennai's busiest commercial and shopping district, famous for Ranganathan Street and Pondy Bazaar. This central locality offers excellent connectivity for outstation travel with quick access to major highways. City Cabs provides reliable taxi services from T. Nagar to all South Indian destinations.",
    pickupPoints: [
      "Pondy Bazaar",
      "Ranganathan Street",
      "Panagal Park",
      "T. Nagar Bus Terminus",
      "Mambalam Railway Station",
      "GN Chetty Road"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,500" },
      { destination: "Kanchipuram", distance: "75 km", fare: "₹1,800" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" }
    ],
    faqs: [
      { question: "What is the best cab service in T. Nagar for outstation trips?", answer: "City Cabs offers the most reliable outstation service from T. Nagar with transparent pricing and advance booking." },
      { question: "How much does a cab from T. Nagar to Pondicherry cost?", answer: "Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — inclusive of all charges, no hidden charges. Journey takes approximately 3 hours via ECR or GST Road." },
      { question: "Can I book a round trip cab from T. Nagar?", answer: "Yes, round trip packages available with 250km minimum billing per day. Driver bata and fuel included. Book via website or call." }
    ],
    latitude: 13.0418,
    longitude: 80.2341,
    landmarks: ["Pondy Bazaar", "Ranganathan Street", "Panagal Park", "PSBB Schools"]
  },
  {
    slug: "adyar",
    name: "Adyar",
    zone: "south",
    pinCodes: ["600020", "600113"],
    description: "Adyar is a serene residential locality in South Chennai, home to the famous Theosophical Society, IIT Madras, and Adyar River. Known for its green cover and peaceful environment, Adyar residents frequently book outstation cabs for weekend getaways to Pondicherry, Mahabalipuram, and hill stations.",
    pickupPoints: [
      "Adyar Signal",
      "Adyar Depot",
      "Lattice Bridge Road",
      "Indira Nagar",
      "Kasturba Nagar",
      "Theosophical Society"
    ],
    popularRoutes: [
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,800" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Yelagiri", distance: "230 km", fare: "₹4,200" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" }
    ],
    faqs: [
      { question: "How to get a cab from Adyar to Chennai Airport?", answer: "{AIRPORT_ANSWER} Pre-book to ensure timely pickup. Flight tracking available." },
      { question: "What is the taxi fare from Adyar to Mahabalipuram?", answer: "One-way sedan fare is ₹1,800 for the 60 km run. Perfect for day trips. ECR route offers scenic ocean views." },
      { question: "Are there cabs available for early morning trips from Adyar?", answer: "Yes, City Cabs operates 24/7 on advance booking. Early morning pickups at 3 AM, 4 AM available for temple visits and airport drops." }
    ],
    latitude: 13.0067,
    longitude: 80.2565,
    landmarks: ["IIT Madras", "Theosophical Society", "Adyar Eco Park", "Lattice Bridge"]
  },
  {
    slug: "velachery",
    name: "Velachery",
    zone: "south",
    pinCodes: ["600042"],
    description: "Velachery is a rapidly developing IT hub in South Chennai with excellent metro connectivity. Phoenix MarketCity and numerous tech parks make it a bustling locality. Residents frequently book outstation cabs for business trips and weekend getaways. City Cabs offers premium taxi services from Velachery.",
    pickupPoints: [
      "Velachery MRTS Station",
      "Phoenix MarketCity",
      "Taramani Link Road",
      "100 Feet Road",
      "AGS Colony",
      "Vijayanagar"
    ],
    popularRoutes: [
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,800" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" },
      { destination: "Ooty", distance: "560 km", fare: "₹10,000" }
    ],
    faqs: [
      { question: "What is the cab fare from Velachery to Chennai Airport?", answer: "{AIRPORT_ANSWER}" },
      { question: "Can I get a corporate cab booking from Velachery?", answer: "Yes. Corporate cab bookings are available on advance booking. GST invoices available on request." },
      { question: "Are SUV cabs available in Velachery for family trips?", answer: "Yes, SUVs (Ertiga, Rumion, Innova — 6+1 and 7+1 subject to availability), Toyota Innova Crysta (6+1 standard) and 12+1 Tempo Travellers are available. Perfect for family outstation trips." }
    ],
    latitude: 12.9815,
    longitude: 80.2180,
    landmarks: ["Phoenix MarketCity", "Velachery MRTS", "DLF IT Park", "Ramachandra Hospital"]
  },
  {
    slug: "omr",
    name: "OMR (Old Mahabalipuram Road)",
    zone: "south",
    pinCodes: ["600041", "600096", "600097", "600119"],
    description: "OMR, also known as the IT Expressway, is Chennai's tech corridor stretching from Thiruvanmiyur to Mahabalipuram. Home to major IT parks like SIPCOT, Tidel Park, and numerous MNCs, OMR witnesses heavy demand for outstation and airport cabs. City Cabs serves the entire OMR stretch.",
    pickupPoints: [
      "Tidel Park",
      "SIPCOT IT Park",
      "Sholinganallur Junction",
      "Perungudi Toll Plaza",
      "Thoraipakkam",
      "Navalur"
    ],
    popularRoutes: [
      { destination: "Mahabalipuram", distance: "30-50 km", fare: "₹800-1,500" },
      { destination: "Pondicherry", distance: "130 km", fare: "₹3,200" },
      { destination: "Chennai Airport", distance: "15-25 km", fare: "₹1,000-1,200" },
      { destination: "Tirupati", distance: "150 km", fare: "₹3,500" }
    ],
    faqs: [
      { question: "Which is the best cab service on OMR for airport drops?", answer: "City Cabs is the preferred choice for OMR IT professionals. Reliable pickups from tech parks, transparent pricing, and flight tracking." },
      { question: "How much is the taxi fare from OMR to Pondicherry?", answer: "Sedan ₹3,200 all-inclusive from any OMR pickup point. Sholinganallur to Pondicherry takes about 2.5 hours." },
      { question: "Can I book cabs for late night IT shift drops on OMR?", answer: "Yes, City Cabs operates 24/7 on advance booking on OMR with special rates for IT shift drops and pickups. Corporate billing available." }
    ],
    latitude: 12.9010,
    longitude: 80.2279,
    landmarks: ["Tidel Park", "SIPCOT", "Sholinganallur", "Kelambakkam"]
  },
  {
    slug: "tambaram",
    name: "Tambaram",
    zone: "south",
    pinCodes: ["600045", "600048", "600059", "600073"],
    description: "Tambaram is a major suburban hub in South Chennai with an important railway junction and Air Force Station. Connected via GST Road and Chennai Bypass, Tambaram offers quick access to destinations in South Tamil Nadu. City Cabs provides reliable outstation taxi services from Tambaram.",
    pickupPoints: [
      "Tambaram Railway Station",
      "Tambaram Sanatorium",
      "GST Road Junction",
      "Mudichur Road",
      "Chromepet",
      "Pallavaram"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "140 km", fare: "₹3,200" },
      { destination: "Madurai", distance: "450 km", fare: "₹8,500" },
      { destination: "Trichy", distance: "320 km", fare: "₹6,200" },
      { destination: "Chennai Airport", distance: "8 km", fare: "₹800" }
    ],
    faqs: [
      { question: "What is the cab fare from Tambaram to Chennai Airport?", answer: "Just ₹800 (sedan, fixed distance slab). Tambaram is very close to Chennai Airport (8 km). Book City Cabs for reliable airport transfers." },
      { question: "Can I book a cab from Tambaram to Madurai?", answer: "Yes, one-way sedan fare to Madurai is ₹8,000-9,000. Journey takes 7-8 hours via NH44. AC vehicle with driver." },
      { question: "Are there early morning cabs available at Tambaram Railway Station?", answer: "Yes, pre-book City Cabs for station pickups at any hour. We serve all trains arriving at Tambaram Railway Junction." }
    ],
    latitude: 12.9249,
    longitude: 80.1000,
    landmarks: ["Tambaram Railway Station", "IAF Station", "MCC College", "Selaiyur"]
  },
  {
    slug: "porur",
    name: "Porur",
    zone: "west",
    pinCodes: ["600116", "600095"],
    description: "Porur is a strategic western suburb of Chennai located on the Chennai-Bangalore Highway (NH48). The famous Porur Lake and excellent highway connectivity make it ideal for outstation travel to Bangalore, Vellore, and Tirupati. City Cabs operates extensively from Porur Junction.",
    pickupPoints: [
      "Porur Junction",
      "Porur Lake Road",
      "Ramapuram",
      "MIOT Hospital",
      "Mugappair Road",
      "DLF Cybercity"
    ],
    popularRoutes: [
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Coimbatore", distance: "510 km", fare: "₹9,000" }
    ],
    faqs: [
      { question: "What is the taxi fare from Porur to Bangalore?", answer: "One-way sedan fare is ₹6,500 all-inclusive for the 330 km Chennai–Bengaluru run. Porur is on NH48, making it the fastest route to Bangalore (about 6 hours drive)." },
      { question: "Is Porur a good pickup point for outstation trips?", answer: "Excellent! Porur Junction offers direct highway access to Bangalore, Vellore, and Tirupati without city traffic delays." },
      { question: "Can I book a cab from Porur to Chennai Airport?", answer: "{AIRPORT_ANSWER}" }
    ],
    latitude: 13.0382,
    longitude: 80.1565,
    landmarks: ["Porur Lake", "MIOT Hospital", "DLF Cybercity", "Ramapuram"]
  },
  {
    slug: "ecr",
    name: "ECR (East Coast Road)",
    zone: "south",
    pinCodes: ["600041", "600115", "603104"],
    description: "ECR is Chennai's scenic coastal highway stretching from Thiruvanmiyur to Pondicherry. Lined with beach resorts, amusement parks, and premium residences, ECR is both a tourist destination and residential area. City Cabs provides cab services along the entire ECR stretch.",
    pickupPoints: [
      "Thiruvanmiyur Junction",
      "Akkarai",
      "Uthandi",
      "Muttukadu",
      "Kovalam Beach",
      "Mahabalipuram"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,800" },
      { destination: "Auroville", distance: "160 km", fare: "₹3,200" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" }
    ],
    faqs: [
      { question: "What is the cab fare from ECR to Pondicherry?", answer: "Sedan ₹3,200 all-inclusive, quoted on the published Chennai–Pondicherry 150 km fare. ECR is a corridor, so the exact distance depends on your pickup point — Thiruvanmiyur, Uthandi, Muttukadu or Mahabalipuram — and the quote is confirmed against that reference point." },
      { question: "Can I book a cab for ECR beach hopping?", answer: "Yes — half-day and full-day local rental packages cover multiple ECR beaches, resorts and Crocodile Bank. The 4 hr / 40 km package is ₹1,300 sedan and ₹2,000 SUV; the 8 hr / 80 km package is ₹2,300 sedan and ₹3,400 SUV." },
      { question: "Are cabs available from ECR resorts for airport transfers?", answer: "{AIRPORT_ANSWER} City Cabs serves all ECR resorts and beach properties; pre-book for early morning or late night drops." }
    ],
    latitude: 12.8352,
    longitude: 80.2411,
    landmarks: ["VGP Universal Kingdom", "Muttukadu Boat House", "Crocodile Bank", "Dakshinachitra"]
  },
  {
    slug: "guindy",
    name: "Guindy",
    zone: "central",
    pinCodes: ["600032"],
    description: "Guindy is a major commercial and industrial hub in Central Chennai, home to Guindy National Park, IIT Madras campus, and the Industrial Estate. Excellent metro and rail connectivity makes Guindy a prime location for business travel. City Cabs provides corporate and outstation cab services.",
    pickupPoints: [
      "Guindy Metro Station",
      "Guindy Railway Station",
      "Raj Bhavan",
      "Kathipara Junction",
      "Guindy Industrial Estate",
      "CSIR Road"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "8 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" }
    ],
    faqs: [
      { question: "What is the taxi fare from Guindy to Chennai Airport?", answer: "Just ₹800 (sedan, fixed distance slab). Guindy is very close to the airport. Book City Cabs for quick 15-20 minute airport transfers." },
      { question: "Can I book corporate cab services from Guindy Industrial Estate?", answer: "Yes. Employee transport and business travel bookings are available on advance booking. GST invoices available on request." },
      { question: "Are there cabs for IIT Madras faculty and students?", answer: "Yes, special rates for IIT Madras community. Airport pickups, outstation trips, and local travel available." }
    ],
    latitude: 13.0067,
    longitude: 80.2206,
    landmarks: ["Guindy National Park", "IIT Madras", "Raj Bhavan", "Kathipara Flyover"]
  },
  {
    slug: "nungambakkam",
    name: "Nungambakkam",
    zone: "central",
    pinCodes: ["600034"],
    description: "Nungambakkam is an upscale Central Chennai locality known for Nungambakkam High Road, luxury hotels, consulates, and the famous Music Academy. A prime business district with excellent connectivity, it's popular for airport and outstation cab bookings. City Cabs serves Nungambakkam 24/7 on advance booking.",
    pickupPoints: [
      "Nungambakkam High Road",
      "Sterling Road",
      "Khader Nawaz Khan Road",
      "Music Academy",
      "Hotel Savera",
      "Greams Road"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "18 km", fare: "₹1,000" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Pondicherry", distance: "165 km", fare: "₹3,200" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Which is the best cab service in Nungambakkam for hotel guests?", answer: "City Cabs is preferred by 5-star hotels in Nungambakkam. Reliable airport transfers, city tours, and outstation trips available." },
      { question: "What is the taxi fare from Nungambakkam to Bangalore?", answer: "Chennai to Bengaluru is 330 km, about 6 hours via NH48. One-way fares are all-inclusive on the standard route: Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500." },
      { question: "Can I book a cab for consulate visits in Nungambakkam?", answer: "Yes, punctual pick and drop services for US Consulate and other diplomatic missions. Pre-booking recommended." }
    ],
    latitude: 13.0569,
    longitude: 80.2425,
    landmarks: ["Music Academy", "US Consulate", "Hotel Savera", "Sterling Road"]
  },
  
  // ===== NEW 20 LOCALITIES =====
  
  // NORTH CHENNAI (5 new)
  {
    slug: "perambur",
    name: "Perambur",
    zone: "north",
    pinCodes: ["600011", "600012"],
    description: "Perambur is a historic North Chennai locality, home to the Integral Coach Factory (ICF), one of India's largest railway coach manufacturing units. This working-class neighborhood has excellent rail connectivity and is a major hub for travel to North Tamil Nadu and Andhra Pradesh destinations.",
    pickupPoints: [
      "Perambur Railway Station",
      "ICF Colony",
      "Perambur High Road",
      "Vyasarpadi Junction",
      "Perambur Barracks Road",
      "Sembium"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "130 km", fare: "₹3,500" },
      { destination: "Nellore", distance: "175 km", fare: "₹4,200" },
      { destination: "Chennai Airport", distance: "22 km", fare: "₹1,200" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" }
    ],
    faqs: [
      { question: "How to book a cab from Perambur to Tirupati?", answer: "Call +91 8428297982 or book online. Perambur to Tirupati sedan fare is ₹3,500. Early morning pickup available for darshan." },
      { question: "Are cabs available from ICF Colony Perambur?", answer: "Yes, City Cabs provides doorstep pickup from ICF Colony and all Perambur areas. 24/7 service available on advance booking." },
      { question: "What is the taxi fare from Perambur to Chennai Airport?", answer: "Airport transfer from Perambur costs ₹1,200 (sedan, fixed distance slab). Journey takes 45-60 minutes depending on traffic." }
    ],
    latitude: 13.1072,
    longitude: 80.2394,
    landmarks: ["Integral Coach Factory", "Perambur Railway Station", "Sembium", "Vyasarpadi"]
  },
  {
    slug: "tondiarpet",
    name: "Tondiarpet",
    zone: "north",
    pinCodes: ["600081", "600021"],
    description: "Tondiarpet is one of Chennai's oldest neighborhoods in North Chennai, known for its fishing harbor and traditional markets. Located near the port, it offers quick access to destinations in North Tamil Nadu. City Cabs provides reliable taxi services for Tondiarpet residents traveling outstation.",
    pickupPoints: [
      "Tondiarpet Market",
      "Tondiarpet High Road",
      "Fishing Harbor",
      "Stanley Hospital",
      "Royapuram Junction",
      "Basin Bridge"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Srikalahasti", distance: "115 km", fare: "₹2,800" },
      { destination: "Chennai Airport", distance: "25 km", fare: "₹1,200" },
      { destination: "Nellore", distance: "180 km", fare: "₹4,300" }
    ],
    faqs: [
      { question: "Can I book a cab from Tondiarpet to Tirupati?", answer: "Yes, one-way sedan fare from Tondiarpet to Tirupati is ₹3,500. Book 24 hours in advance for guaranteed availability." },
      { question: "Are airport cabs available from Tondiarpet?", answer: "Yes, airport transfer from Tondiarpet costs ₹800-1,000. Pre-book for early morning flights." },
      { question: "What is the best route from Tondiarpet to outstation destinations?", answer: "Via Ponneri-Tada route for Tirupati/Nellore. City Cabs drivers know the fastest routes avoiding traffic." }
    ],
    latitude: 13.1247,
    longitude: 80.2878,
    landmarks: ["Tondiarpet Market", "Stanley Hospital", "Fishing Harbor", "Basin Bridge"]
  },
  {
    slug: "royapuram",
    name: "Royapuram",
    zone: "north",
    pinCodes: ["600013"],
    description: "Royapuram is a port-side locality in North Chennai, home to Chennai Port and historic George Town. This industrial area has excellent connectivity to North India destinations. City Cabs serves Royapuram with reliable outstation and airport cab services for port employees and residents.",
    pickupPoints: [
      "Chennai Port",
      "Royapuram Railway Station",
      "George Town",
      "First Line Beach",
      "Old Jail Road",
      "Kasimedu"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "132 km", fare: "₹3,500" },
      { destination: "Chennai Central", distance: "5 km", fare: "₹250" },
      { destination: "Chennai Airport", distance: "23 km", fare: "₹1,200" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Are cabs available from Chennai Port Royapuram?", answer: "Yes, City Cabs serves Chennai Port area 24/7 on advance booking. Pickup from port gates for outstation and airport travel." },
      { question: "What is the fare from Royapuram to Chennai Central?", answer: "Just ₹200-300 for local transfer. Quick 15-20 minute ride to Chennai Central MGR Railway Station." },
      { question: "Can I book a cab from Royapuram for Tirupati pilgrimage?", answer: "Yes, one-way fare ₹3,500. Round trip packages also available with temple darshan time included." }
    ],
    latitude: 13.1100,
    longitude: 80.2920,
    landmarks: ["Chennai Port", "George Town", "Kasimedu", "First Line Beach"]
  },
  {
    slug: "ennore",
    name: "Ennore",
    zone: "north",
    pinCodes: ["600057", "600120"],
    description: "Ennore is an industrial suburb in North Chennai, home to Ennore Port and major thermal power stations. This rapidly developing area serves as a gateway to destinations in North Tamil Nadu and Andhra Pradesh. City Cabs provides 24/7 pre-booked cab services for Ennore's industrial workforce.",
    pickupPoints: [
      "Ennore Port",
      "Ennore Thermal Power Station",
      "Ennore Kuppam",
      "Tiruvottiyur High Road",
      "Kathivakkam",
      "Vallur"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "Via Ponneri", fare: "₹3,500" },
      { destination: "Pulicat Lake", distance: "25 km", fare: "Quoted at booking" },
      { destination: "Chennai Airport", distance: "30 km", fare: "₹1,100" },
      { destination: "Tada", distance: "Via NH-16", fare: "₹3,000" }
    ],
    faqs: [
      { question: "Are cabs available from Ennore Port area?", answer: "Yes, City Cabs serves Ennore Port, thermal plants, and industrial areas 24/7 on advance booking. Shift drop and pickup available." },
      { question: "What is the taxi fare from Ennore to Tirupati?", answer: "The published Chennai to Tirupati sedan one-way fare is ₹3,500; Ennore pickups use the Ponneri – NH-16 access toward Tirupati." },
      { question: "Can I book a cab from Ennore to Pulicat Lake?", answer: "Yes. Pulicat Lake day trips from Ennore are quoted at booking based on hours and kilometres; it is popular for bird watching and boating." }
    ],
    latitude: 13.2142,
    longitude: 80.3189,
    landmarks: ["Ennore Port", "Thermal Power Station", "Kathivakkam", "Vallur"]
  },
  {
    slug: "kolathur",
    name: "Kolathur",
    zone: "north",
    pinCodes: ["600099", "600050"],
    description: "Kolathur is a fast-growing residential suburb in North Chennai, known for affordable housing and excellent connectivity to the city center. With proximity to the Chennai Bypass, Kolathur offers easy access to outstation destinations. City Cabs serves Kolathur with reliable taxi services.",
    pickupPoints: [
      "Kolathur Bus Stand",
      "Retteri Junction",
      "Kolathur Lake",
      "Puzhal Road",
      "Villivakkam Junction",
      "Ambattur Industrial Estate"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" },
      { destination: "Chennai Airport", distance: "20 km", fare: "₹1,000" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "How to book a cab from Kolathur to Tirupati?", answer: "Call +91 8428297982 or book online. Kolathur to Tirupati sedan one-way fare is ₹3,500. Doorstep pickup available." },
      { question: "Are cabs available from Retteri Junction?", answer: "Yes, City Cabs serves Retteri, Villivakkam, and all Kolathur areas. 24/7 advance booking available." },
      { question: "What is the airport taxi fare from Kolathur?", answer: "Chennai Airport transfer from Kolathur costs ₹1,000 (sedan, fixed distance slab). Takes 40-50 minutes via Chennai Bypass." }
    ],
    latitude: 13.1233,
    longitude: 80.2128,
    landmarks: ["Kolathur Lake", "Retteri Junction", "Ambattur Industrial Estate", "Puzhal"]
  },
  
  // SOUTH CHENNAI (7 new)
  {
    slug: "thiruvanmiyur",
    name: "Thiruvanmiyur",
    zone: "south",
    pinCodes: ["600041"],
    description: "Thiruvanmiyur is a premium coastal locality in South Chennai, marking the beginning of ECR (East Coast Road). Known for the ancient Marundeeswarar Temple and scenic beach, it's a popular starting point for Pondicherry and Mahabalipuram trips. City Cabs provides 24/7 pre-booked outstation services from Thiruvanmiyur.",
    pickupPoints: [
      "Thiruvanmiyur Bus Depot",
      "Marundeeswarar Temple",
      "Thiruvanmiyur Beach",
      "LIC Colony",
      "ECR Junction",
      "Indira Nagar"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "140 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "45 km", fare: "₹1,200" },
      { destination: "Chennai Airport", distance: "18 km", fare: "₹1,000" },
      { destination: "Auroville", distance: "135 km", fare: "₹3,200" }
    ],
    faqs: [
      { question: "What is the cab fare from Thiruvanmiyur to Pondicherry?", answer: "Sedan ₹3,200, SUV ₹4,800 — all-inclusive. Scenic ECR route takes 2.5-3 hours." },
      { question: "Can I book a cab from Thiruvanmiyur to Mahabalipuram?", answer: "Yes, one-way fare ₹1,200-1,500. Perfect for day trips to shore temple and monuments." },
      { question: "Are airport cabs available from Thiruvanmiyur?", answer: "Yes, airport transfer ₹1,000 (sedan, fixed distance slab). Pre-book for early morning/late night flights." }
    ],
    latitude: 12.9830,
    longitude: 80.2594,
    landmarks: ["Marundeeswarar Temple", "Thiruvanmiyur Beach", "ECR Junction", "LIC Colony"]
  },
  {
    slug: "besant-nagar",
    name: "Besant Nagar",
    zone: "south",
    pinCodes: ["600090"],
    description: "Besant Nagar is an upscale coastal locality in South Chennai, famous for Elliot's Beach (Bessie Beach) and the Velankanni Church. This premium residential area attracts tourists and residents alike. City Cabs provides reliable taxi services for beach lovers and outstation travelers from Besant Nagar.",
    pickupPoints: [
      "Elliot's Beach",
      "Velankanni Church",
      "Kalakshetra Colony",
      "Besant Nagar Bus Stand",
      "Theosophical Society Gate",
      "2nd Avenue"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "50 km", fare: "₹1,300" },
      { destination: "Chennai Airport", distance: "17 km", fare: "₹1,000" },
      { destination: "Yelagiri", distance: "220 km", fare: "₹4,400" }
    ],
    faqs: [
      { question: "How to book a cab from Besant Nagar to Pondicherry?", answer: "Call +91 8428297982. Besant Nagar to Pondicherry sedan fare ₹3,200 all-inclusive. ECR scenic route recommended." },
      { question: "Are cabs available from Elliot's Beach area?", answer: "Yes, City Cabs serves all Besant Nagar areas including Elliot's Beach 24/7 on advance booking. Beach-side hotel pickups available." },
      { question: "What is the airport taxi fare from Besant Nagar?", answer: "Airport transfer costs ₹1,000 (sedan, fixed distance slab). Quick 30-35 minute ride via Adyar." }
    ],
    latitude: 13.0007,
    longitude: 80.2670,
    landmarks: ["Elliot's Beach", "Velankanni Church", "Kalakshetra", "Theosophical Society"]
  },
  {
    slug: "perungudi",
    name: "Perungudi",
    zone: "south",
    pinCodes: ["600096"],
    description: "Perungudi is a major IT hub on OMR, home to Olympia Tech Park, Ascendas IT Park, and numerous software companies. Located at the starting point of the IT corridor, Perungudi has high demand for airport and outstation cabs. City Cabs serves IT professionals with 24/7 pre-booked taxi services.",
    pickupPoints: [
      "Olympia Tech Park",
      "Ascendas IT Park",
      "Perungudi Bus Stand",
      "Perungudi Toll Plaza",
      "NIOT",
      "Kandanchavadi"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "14 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "140 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "40 km", fare: "₹1,100" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Are cabs available from Perungudi IT parks?", answer: "Yes, City Cabs provides pickup from all Perungudi IT parks including Olympia, Ascendas, and others. Corporate billing available." },
      { question: "What is the airport fare from Perungudi?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Quick 25-30 minute ride. Flight tracking available." },
      { question: "Can I book late night cabs from Perungudi?", answer: "Yes, 24/7 service on advance booking for IT shift drops and pickups. No night surcharge." }
    ],
    latitude: 12.9634,
    longitude: 80.2435,
    landmarks: ["Olympia Tech Park", "Perungudi Toll", "NIOT", "Kandanchavadi"]
  },
  {
    slug: "pallikaranai",
    name: "Pallikaranai",
    zone: "south",
    pinCodes: ["600100"],
    description: "Pallikaranai is a growing residential suburb in South Chennai, located along the IT corridor. Known for the Pallikaranai Marshland (wetland ecosystem), this area offers affordable housing near major IT parks. City Cabs provides reliable taxi services for Pallikaranai residents.",
    pickupPoints: [
      "Pallikaranai Signal",
      "Velachery Road Junction",
      "Medavakkam Road",
      "Pallikaranai Marshland",
      "Okkiyam Thoraipakkam Road",
      "Koot Road"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,800" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "How to book a cab from Pallikaranai?", answer: "Call +91 8428297982 or book online. Doorstep pickup from all Pallikaranai areas." },
      { question: "What is the airport taxi fare from Pallikaranai?", answer: "{AIRPORT_ANSWER}" },
      { question: "Are cabs available for early morning airport drops?", answer: "Yes, City Cabs operates 24/7 on advance booking. Pre-book for 3 AM, 4 AM pickups." }
    ],
    latitude: 12.9383,
    longitude: 80.2051,
    landmarks: ["Pallikaranai Marshland", "Velachery Road", "Medavakkam Road", "Koot Road"]
  },
  {
    slug: "medavakkam",
    name: "Medavakkam",
    zone: "south",
    pinCodes: ["600100"],
    description: "Medavakkam is a rapidly developing residential suburb in South Chennai, offering affordable housing with good connectivity to OMR IT corridor. Located between Velachery and Sholinganallur, Medavakkam residents frequently book cabs for airport transfers and outstation trips.",
    pickupPoints: [
      "Medavakkam Junction",
      "Medavakkam Tank",
      "Jalladianpet",
      "Perumbakkam Road",
      "Kovilambakkam",
      "Keelkattalai"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "11 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "40 km", fare: "₹1,100" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Are cabs available from Medavakkam to Chennai Airport?", answer: "Yes, airport transfer ₹800 (sedan, fixed distance slab). Quick 20-25 minute ride via Velachery." },
      { question: "What is the taxi fare from Medavakkam to Pondicherry?", answer: "Sedan fare ₹3,200 all-inclusive. Journey takes 3 hours via OMR-ECR." },
      { question: "Can I book round trip cabs from Medavakkam?", answer: "Yes, round trip packages available with 250km/day minimum. Driver accommodation included." }
    ],
    latitude: 12.9200,
    longitude: 80.1928,
    landmarks: ["Medavakkam Tank", "Jalladianpet", "Kovilambakkam", "Perumbakkam"]
  },
  {
    slug: "sholinganallur",
    name: "Sholinganallur",
    zone: "south",
    pinCodes: ["600119"],
    description: "Sholinganallur is the heart of Chennai's IT corridor on OMR, home to SIPCOT IT Park, RMZ Millenia, and major MNCs. This tech hub has the highest demand for corporate cabs and airport transfers. City Cabs serves IT professionals and residents with premium taxi services.",
    pickupPoints: [
      "SIPCOT IT Park",
      "RMZ Millenia",
      "Sholinganallur Junction",
      "Kazhipattur",
      "Semmencherry",
      "Navalur OMR"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "18 km", fare: "₹1,000" },
      { destination: "Pondicherry", distance: "125 km", fare: "₹3,200" },
      { destination: "Mahabalipuram", distance: "25 km", fare: "₹700" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Are cabs available from SIPCOT IT Park?", answer: "Yes, City Cabs provides 24/7 pre-booked pickup from all IT parks in Sholinganallur. Corporate accounts available." },
      { question: "What is the airport fare from Sholinganallur?", answer: "Airport transfer ₹1,000 (sedan, fixed distance slab). Takes 35-45 minutes depending on traffic." },
      { question: "Can I book daily office cabs from Sholinganallur?", answer: "Office cab trips can be pre-booked. Contact us with your schedule for a quote." }
    ],
    latitude: 12.9010,
    longitude: 80.2279,
    landmarks: ["SIPCOT IT Park", "RMZ Millenia", "Kazhipattur", "Navalur"]
  },
  {
    slug: "chromepet",
    name: "Chromepet",
    zone: "south",
    pinCodes: ["600044"],
    description: "Chromepet is a major residential and industrial suburb in South Chennai, known for footwear manufacturing and leather industries. With excellent rail connectivity and proximity to Chennai Airport, Chromepet is a popular base for outstation travel. City Cabs serves Chromepet 24/7 on advance booking.",
    pickupPoints: [
      "Chromepet Railway Station",
      "GST Road Chromepet",
      "Hasthinapuram",
      "MIT Road",
      "Radha Nagar",
      "Pallavaram Junction"
    ],
    popularRoutes: [
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Madurai", distance: "460 km", fare: "₹8,500" },
      { destination: "Kanchipuram", distance: "75 km", fare: "₹2,200" }
    ],
    faqs: [
      { question: "What is the airport fare from Chromepet?", answer: "{AIRPORT_ANSWER}" },
      { question: "Are cabs available from Chromepet Railway Station?", answer: "Yes, train arrival pickups available. Pre-book with train number for guaranteed pickup." },
      { question: "Can I book a cab from Chromepet to Madurai?", answer: "Yes, one-way sedan fare ₹8,500 for the 460 km journey, about 7.5 hours via NH44." }
    ],
    latitude: 12.9516,
    longitude: 80.1416,
    landmarks: ["Chromepet Railway Station", "MIT", "Hasthinapuram", "Pallavaram"]
  },
  
  // CENTRAL CHENNAI (4 new)
  {
    slug: "mylapore",
    name: "Mylapore",
    zone: "central",
    pinCodes: ["600004"],
    description: "Mylapore is one of Chennai's oldest and most culturally significant neighborhoods, home to the iconic Kapaleeshwarar Temple and San Thome Cathedral. This heritage locality attracts tourists and devotees year-round. City Cabs provides reliable taxi services for temple visits and outstation trips from Mylapore.",
    pickupPoints: [
      "Kapaleeshwarar Temple",
      "San Thome Cathedral",
      "Luz Corner",
      "Mylapore Tank",
      "R.K. Salai",
      "Mandaveli"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Mahabalipuram", distance: "55 km", fare: "₹1,400" },
      { destination: "Chennai Airport", distance: "15 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "155 km", fare: "₹3,200" }
    ],
    faqs: [
      { question: "Can I book a cab from Mylapore to Tirupati?", answer: "Yes, one-way sedan fare ₹3,500. Early morning pickup available for darshan." },
      { question: "Are cabs available near Kapaleeshwarar Temple?", answer: "Yes, City Cabs serves all Mylapore areas 24/7 on advance booking. Temple vicinity pickup available." },
      { question: "What is the airport taxi fare from Mylapore?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Takes 30-40 minutes via Adyar." }
    ],
    latitude: 13.0339,
    longitude: 80.2676,
    landmarks: ["Kapaleeshwarar Temple", "San Thome Cathedral", "Mylapore Tank", "Luz Corner"]
  },
  {
    slug: "egmore",
    name: "Egmore",
    zone: "central",
    pinCodes: ["600008"],
    description: "Egmore is a historic Central Chennai locality, home to Chennai Egmore Railway Station, Government Museum, and Connemara Public Library. This heritage area serves as a major transit hub for travelers across South India. City Cabs provides 24/7 pre-booked station pickup and outstation services from Egmore.",
    pickupPoints: [
      "Egmore Railway Station",
      "Government Museum",
      "Egmore High Road",
      "Poonamallee High Road",
      "Kilpauk Garden",
      "Sterling Road"
    ],
    popularRoutes: [
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,200" }
    ],
    faqs: [
      { question: "Are cabs available at Egmore Railway Station?", answer: "Yes, City Cabs provides train arrival pickups 24/7. Pre-book with train number for guaranteed service. Cabs wait on the Gandhi Irwin Road side outside the main station entrance; share your train number and arrival platform so the driver can meet you at the correct exit gate." },
      { question: "What is the fare from Egmore to Chennai Airport?", answer: "{AIRPORT_ANSWER} Pickup is from the Gandhi Irwin Road exit of Chennai Egmore station." },
      { question: "Can I book outstation cabs from Egmore?", answer: "Yes, all outstation destinations available. Egmore has excellent highway connectivity." }
    ],
    latitude: 13.0732,
    longitude: 80.2609,
    landmarks: ["Egmore Railway Station", "Government Museum", "Connemara Library", "Kilpauk Garden"]
  },
  {
    slug: "kilpauk",
    name: "Kilpauk",
    zone: "central",
    pinCodes: ["600010"],
    description: "Kilpauk is a central Chennai locality known for Kilpauk Medical College Hospital, one of Chennai's premier government hospitals. This well-connected residential area offers easy access to all parts of the city. City Cabs provides reliable taxi services for medical travel and outstation trips from Kilpauk.",
    pickupPoints: [
      "Kilpauk Medical College",
      "Kilpauk Garden",
      "Poonamallee High Road",
      "Kilpauk Bridge",
      "Aminjikarai Junction",
      "Chetpet"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "17 km", fare: "₹1,000" },
      { destination: "Vellore CMC", distance: "140 km", fare: "₹2,800" },
      { destination: "Tirupati", distance: "145 km", fare: "₹3,500" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Are cabs available from Kilpauk Medical College?", answer: "Yes, 24/7 pre-booked pickup from KMC and surrounding areas. Medical emergency travel available." },
      { question: "What is the fare from Kilpauk to Vellore CMC?", answer: "One-way fare is ₹2,800 for a Sedan and ₹3,900 for an SUV, inclusive of all charges. 2.5-3 hour journey." },
      { question: "Can I book airport cabs from Kilpauk?", answer: "Yes, airport transfer ₹1,000 (sedan, fixed distance slab). Pre-book for early morning flights." }
    ],
    latitude: 13.0833,
    longitude: 80.2417,
    landmarks: ["Kilpauk Medical College", "Kilpauk Garden", "Aminjikarai", "Chetpet"]
  },
  {
    slug: "kodambakkam",
    name: "Kodambakkam",
    zone: "central",
    pinCodes: ["600024"],
    description: "Kodambakkam is Chennai's entertainment hub, home to the Tamil film industry's major studios and production houses. Often called 'Kollywood', this vibrant locality attracts film industry professionals and tourists. City Cabs serves Kodambakkam with reliable taxi services for studios and outstation travel.",
    pickupPoints: [
      "Kodambakkam High Road",
      "AVM Studios",
      "Vadapalani Junction",
      "Ashok Pillar",
      "Mahalingapuram",
      "West Mambalam"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "14 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "155 km", fare: "₹3,200" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Rameshwaram", distance: "540 km", fare: "₹10,500" }
    ],
    faqs: [
      { question: "Are cabs available from Kodambakkam film studios?", answer: "Yes, City Cabs serves all studios and production houses. Film industry packages available." },
      { question: "What is the airport fare from Kodambakkam?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Takes 30-35 minutes via Guindy." },
      { question: "Can I book a cab from Vadapalani Temple?", answer: "Yes, temple area pickup available 24/7 on advance booking. Tirupati packages from Vadapalani also available." }
    ],
    latitude: 13.0510,
    longitude: 80.2206,
    landmarks: ["AVM Studios", "Vadapalani Temple", "Ashok Pillar", "Mahalingapuram"]
  },
  
  // WEST CHENNAI (4 new)
  {
    slug: "vadapalani",
    name: "Vadapalani",
    zone: "west",
    pinCodes: ["600026"],
    description: "Vadapalani is a major hub in West Chennai, famous for the Vadapalani Murugan Temple and its proximity to the film industry. This well-connected locality offers excellent access to highways for outstation travel. City Cabs provides 24/7 pre-booked taxi services for temple visits and long-distance trips from Vadapalani.",
    pickupPoints: [
      "Vadapalani Murugan Temple",
      "Vadapalani Bus Terminus",
      "Arcot Road",
      "Forum Vijaya Mall",
      "Vadapalani Metro Station",
      "100 Feet Road"
    ],
    popularRoutes: [
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Chennai Airport", distance: "12 km", fare: "₹800" },
      { destination: "Palani", distance: "350 km", fare: "₹6,800" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "Can I book a cab from Vadapalani Temple to Palani?", answer: "Yes, Vadapalani to Palani (Lord Murugan temple tour) sedan fare ₹6,800-7,500. Pilgrimage packages available." },
      { question: "What is the airport fare from Vadapalani?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Quick 25-30 minute ride via Guindy." },
      { question: "Are cabs available from Forum Vijaya Mall?", answer: "Yes, City Cabs provides pickup from Forum Vijaya Mall and all Vadapalani areas." }
    ],
    latitude: 13.0525,
    longitude: 80.2128,
    landmarks: ["Vadapalani Murugan Temple", "Forum Vijaya Mall", "Vadapalani Metro", "Arcot Road"]
  },
  {
    slug: "ashok-nagar",
    name: "Ashok Nagar",
    zone: "west",
    pinCodes: ["600083"],
    description: "Ashok Nagar is a well-planned residential locality in West Chennai, known for its organized streets and middle-class housing. With excellent connectivity via Arcot Road, Ashok Nagar offers easy access to outstation destinations. City Cabs serves Ashok Nagar residents with reliable taxi services.",
    pickupPoints: [
      "Ashok Nagar Bus Stand",
      "6th Avenue",
      "10th Avenue",
      "Arcot Road Junction",
      "West K.K. Nagar",
      "Ashok Pillar"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "13 km", fare: "₹800" },
      { destination: "Pondicherry", distance: "155 km", fare: "₹3,200" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Ooty", distance: "530 km", fare: "₹9,500" }
    ],
    faqs: [
      { question: "How to book a cab from Ashok Nagar?", answer: "Call +91 8428297982 or book online. Doorstep pickup from all Ashok Nagar avenues." },
      { question: "What is the airport taxi fare from Ashok Nagar?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Takes 25-30 minutes via Guindy." },
      { question: "Are outstation cabs available 24/7?", answer: "Yes, City Cabs operates 24/7 on advance booking in Ashok Nagar. Early morning and late night pickups available." }
    ],
    latitude: 13.0375,
    longitude: 80.2128,
    landmarks: ["Ashok Nagar 6th Avenue", "Arcot Road", "Ashok Pillar", "K.K. Nagar"]
  },
  {
    slug: "kk-nagar",
    name: "K.K. Nagar",
    zone: "west",
    pinCodes: ["600078"],
    description: "K.K. Nagar (Kalaignar Karunanidhi Nagar) is a prominent residential locality in West Chennai, known for organized streets and good civic amenities. Well-connected via Arcot Road and Inner Ring Road, K.K. Nagar offers excellent outstation travel options. City Cabs provides reliable taxi services here.",
    pickupPoints: [
      "K.K. Nagar Bus Stand",
      "100 Feet Road",
      "P.T. Rajan Salai",
      "Anna Arch",
      "South K.K. Nagar",
      "Nesapakkam"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "11 km", fare: "₹800" },
      { destination: "Tirupati", distance: "138 km", fare: "₹3,500" },
      { destination: "Pondicherry", distance: "158 km", fare: "₹3,200" },
      { destination: "Madurai", distance: "460 km", fare: "₹8,800" }
    ],
    faqs: [
      { question: "Are cabs available from K.K. Nagar 100 Feet Road?", answer: "Yes, City Cabs serves all K.K. Nagar areas 24/7 on advance booking. Pickup from 100 Feet Road, Anna Arch, and all streets." },
      { question: "What is the airport fare from K.K. Nagar?", answer: "Airport transfer ₹800 (sedan, fixed distance slab). Quick 20-25 minute ride via Guindy." },
      { question: "Can I book a round trip to Tirupati from K.K. Nagar?", answer: "Yes, round trip packages available with darshan time. One-way drop from ₹3,500. " + TIRUPATI_PACKAGE_SUMMARY }
    ],
    latitude: 13.0333,
    longitude: 80.2000,
    landmarks: ["K.K. Nagar 100 Feet Road", "Anna Arch", "Nesapakkam", "P.T. Rajan Salai"]
  },
  {
    slug: "mogappair",
    name: "Mogappair",
    zone: "west",
    pinCodes: ["600037", "600107"],
    description: "Mogappair is a rapidly growing residential suburb in West Chennai, located near Ambattur Industrial Estate. With excellent connectivity to Chennai Bypass and Inner Ring Road, Mogappair offers quick access to airport and outstation destinations. City Cabs serves Mogappair with 24/7 pre-booked taxi services.",
    pickupPoints: [
      "Mogappair Bus Terminus",
      "Golden Flats",
      "Mogappair East",
      "Mogappair West",
      "Nolambur",
      "Ambattur OT"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "18 km", fare: "₹1,000" },
      { destination: "Tirupati", distance: "160 km", fare: "₹3,500" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,800" },
      { destination: "Bangalore", distance: "330 km", fare: "₹6,500" }
    ],
    faqs: [
      { question: "How to book a cab from Mogappair to Chennai Airport?", answer: "Call +91 8428297982. Airport transfer ₹1,000 (sedan, fixed distance slab). Takes 35-45 minutes via Chennai Bypass." },
      { question: "Are cabs available from Mogappair Golden Flats?", answer: "Yes, doorstep pickup from Golden Flats and all Mogappair areas 24/7 on advance booking." },
      { question: "What is the taxi fare from Mogappair to Tirupati?", answer: "One-way sedan fare ₹3,500. Early morning pickup available for darshan." }
    ],
    latitude: 13.0833,
    longitude: 80.1750,
    landmarks: ["Mogappair Golden Flats", "Nolambur", "Ambattur OT", "Anna Nagar West Extension"]
  }
];

// Get localities by zone
export const getLocalitiesByZone = (zone: 'north' | 'south' | 'central' | 'west') => 
  chennaiLocalities.filter(loc => loc.zone === zone);

// Get locality by slug
export const getLocalityBySlug = (slug: string) => 
  chennaiLocalities.find(loc => loc.slug === slug);

// Get top localities for home page (featured)
export const getTopLocalities = () => 
  chennaiLocalities.slice(0, 12);

// Zone labels
export const zoneLabels = {
  north: 'North Chennai',
  south: 'South Chennai',
  central: 'Central Chennai',
  west: 'West Chennai'
};