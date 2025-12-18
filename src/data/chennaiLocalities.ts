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

// Priority 10 localities for initial launch
export const chennaiLocalities: ChennaiLocality[] = [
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
      { destination: "Tirupati", distance: "140 km", fare: "₹3,500" },
      { destination: "Pondicherry", distance: "160 km", fare: "₹3,200" },
      { destination: "Bangalore", distance: "350 km", fare: "₹6,800" },
      { destination: "Vellore", distance: "145 km", fare: "₹2,800" }
    ],
    faqs: [
      { question: "How to book a cab from Anna Nagar to Chennai Airport?", answer: "Book online or call +91 8428297982. Airport transfer from Anna Nagar costs ₹800-1200 depending on vehicle type. Doorstep pickup available 24/7." },
      { question: "What is the taxi fare from Anna Nagar to Tirupati?", answer: "One-way sedan fare is ₹3,500-4,000. SUV costs ₹6,500-7,500. Toll and parking extra. Book through City Cabs for transparent pricing." },
      { question: "Are outstation cabs available 24/7 in Anna Nagar?", answer: "Yes, City Cabs operates 24/7 in Anna Nagar with sedans, SUVs, and Maxi Cabs. Early morning and late night pickups available." }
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
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,000" },
      { destination: "Mahabalipuram", distance: "60 km", fare: "₹1,500" },
      { destination: "Kanchipuram", distance: "75 km", fare: "₹1,800" },
      { destination: "Tirupati", distance: "135 km", fare: "₹3,400" }
    ],
    faqs: [
      { question: "What is the best cab service in T. Nagar for outstation trips?", answer: "City Cabs offers the most reliable outstation service from T. Nagar with transparent pricing, verified drivers, and 24/7 availability." },
      { question: "How much does a cab from T. Nagar to Pondicherry cost?", answer: "Sedan: ₹3,000-3,500, SUV: ₹4,500-5,000. Toll extra. Journey takes approximately 3 hours via ECR or GST Road." },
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
      { destination: "Mahabalipuram", distance: "55 km", fare: "₹1,400" },
      { destination: "Pondicherry", distance: "145 km", fare: "₹2,900" },
      { destination: "Yelagiri", distance: "230 km", fare: "₹4,500" },
      { destination: "Chennai Airport", distance: "18 km", fare: "₹700" }
    ],
    faqs: [
      { question: "How to get a cab from Adyar to Chennai Airport?", answer: "Book City Cabs for reliable airport transfers. Fare: ₹600-900. Pre-book to ensure timely pickup. Flight tracking available." },
      { question: "What is the taxi fare from Adyar to Mahabalipuram?", answer: "One-way sedan fare is ₹1,400-1,800. Perfect for day trips. ECR route offers scenic ocean views." },
      { question: "Are there cabs available for early morning trips from Adyar?", answer: "Yes, City Cabs operates 24/7. Early morning pickups at 3 AM, 4 AM available for temple visits and airport drops." }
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
      { destination: "Chennai Airport", distance: "12 km", fare: "₹500" },
      { destination: "Pondicherry", distance: "155 km", fare: "₹3,100" },
      { destination: "Bangalore", distance: "340 km", fare: "₹6,600" },
      { destination: "Ooty", distance: "530 km", fare: "₹9,500" }
    ],
    faqs: [
      { question: "What is the cab fare from Velachery to Chennai Airport?", answer: "Airport transfer from Velachery costs ₹400-600 for sedan, ₹700-900 for SUV. Quick 20-30 minute journey." },
      { question: "Can I get a corporate cab booking from Velachery?", answer: "Yes, City Cabs offers corporate accounts with monthly billing, dedicated relationship managers, and priority booking for IT companies." },
      { question: "Are SUV cabs available in Velachery for family trips?", answer: "Yes, 7-seater SUVs (Innova, Crysta) and 12-seater Tempo Travellers available. Perfect for family outstation trips." }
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
      { destination: "Pondicherry", distance: "130 km", fare: "₹2,800" },
      { destination: "Chennai Airport", distance: "15-25 km", fare: "₹600-1,000" },
      { destination: "Tirupati", distance: "150 km", fare: "₹3,600" }
    ],
    faqs: [
      { question: "Which is the best cab service on OMR for airport drops?", answer: "City Cabs is the preferred choice for OMR IT professionals. Reliable pickups from tech parks, transparent pricing, and flight tracking." },
      { question: "How much is the taxi fare from OMR to Pondicherry?", answer: "Depending on your OMR location: ₹2,500-3,200 for sedan. Sholinganallur to Pondicherry takes about 2.5 hours." },
      { question: "Can I book cabs for late night IT shift drops on OMR?", answer: "Yes, City Cabs operates 24/7 on OMR with special rates for IT shift drops and pickups. Corporate billing available." }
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
      { destination: "Pondicherry", distance: "140 km", fare: "₹2,800" },
      { destination: "Madurai", distance: "450 km", fare: "₹8,500" },
      { destination: "Trichy", distance: "320 km", fare: "₹6,200" },
      { destination: "Chennai Airport", distance: "8 km", fare: "₹400" }
    ],
    faqs: [
      { question: "What is the cab fare from Tambaram to Chennai Airport?", answer: "Just ₹350-500 for sedan. Tambaram is very close to Chennai Airport (8 km). Book City Cabs for reliable airport transfers." },
      { question: "Can I book a cab from Tambaram to Madurai?", answer: "Yes, one-way sedan fare to Madurai is ₹8,000-9,000. Journey takes 7-8 hours via NH44. AC vehicle with experienced driver." },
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
      { destination: "Bangalore", distance: "330 km", fare: "₹6,400" },
      { destination: "Vellore", distance: "130 km", fare: "₹2,600" },
      { destination: "Tirupati", distance: "145 km", fare: "₹3,200" },
      { destination: "Coimbatore", distance: "500 km", fare: "₹9,000" }
    ],
    faqs: [
      { question: "What is the taxi fare from Porur to Bangalore?", answer: "One-way sedan fare is ₹6,200-7,000. Porur is on NH48, making it the fastest route to Bangalore (5-6 hours drive)." },
      { question: "Is Porur a good pickup point for outstation trips?", answer: "Excellent! Porur Junction offers direct highway access to Bangalore, Vellore, and Tirupati without city traffic delays." },
      { question: "Can I book a cab from Porur to Chennai Airport?", answer: "Yes, airport transfer from Porur costs ₹600-800. Takes 30-45 minutes depending on traffic." }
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
      { destination: "Pondicherry", distance: "100-160 km", fare: "₹2,500-3,200" },
      { destination: "Mahabalipuram", distance: "20-60 km", fare: "₹600-1,500" },
      { destination: "Chennai Airport", distance: "20-40 km", fare: "₹700-1,200" },
      { destination: "Auroville", distance: "120-150 km", fare: "₹2,800-3,500" }
    ],
    faqs: [
      { question: "What is the cab fare from ECR to Pondicherry?", answer: "Varies by pickup point: Thiruvanmiyur ₹3,000, Mahabalipuram ₹2,000. Scenic 2-3 hour drive along the coast." },
      { question: "Can I book a cab for ECR beach hopping?", answer: "Yes! Book half-day or full-day packages for visiting multiple ECR beaches, resorts, and Crocodile Bank. Starting ₹2,500." },
      { question: "Are cabs available from ECR resorts for airport transfers?", answer: "Yes, City Cabs serves all ECR resorts and beach properties. Pre-book for early morning or late night airport drops." }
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
      { destination: "Chennai Airport", distance: "8 km", fare: "₹350" },
      { destination: "Pondicherry", distance: "150 km", fare: "₹3,000" },
      { destination: "Bangalore", distance: "345 km", fare: "₹6,600" },
      { destination: "Vellore", distance: "140 km", fare: "₹2,700" }
    ],
    faqs: [
      { question: "What is the taxi fare from Guindy to Chennai Airport?", answer: "Just ₹300-450. Guindy is very close to the airport. Book City Cabs for quick 15-20 minute airport transfers." },
      { question: "Can I book corporate cab services from Guindy Industrial Estate?", answer: "Yes, City Cabs offers corporate accounts with monthly billing, employee transport, and business travel packages." },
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
    description: "Nungambakkam is an upscale Central Chennai locality known for Nungambakkam High Road, luxury hotels, consulates, and the famous Music Academy. A prime business district with excellent connectivity, it's popular for airport and outstation cab bookings. City Cabs serves Nungambakkam 24/7.",
    pickupPoints: [
      "Nungambakkam High Road",
      "Sterling Road",
      "Khader Nawaz Khan Road",
      "Music Academy",
      "Hotel Savera",
      "Greams Road"
    ],
    popularRoutes: [
      { destination: "Chennai Airport", distance: "18 km", fare: "₹650" },
      { destination: "Tirupati", distance: "140 km", fare: "₹3,400" },
      { destination: "Pondicherry", distance: "165 km", fare: "₹3,300" },
      { destination: "Bangalore", distance: "355 km", fare: "₹6,800" }
    ],
    faqs: [
      { question: "Which is the best cab service in Nungambakkam for hotel guests?", answer: "City Cabs is preferred by 5-star hotels in Nungambakkam. Reliable airport transfers, city tours, and outstation trips available." },
      { question: "What is the taxi fare from Nungambakkam to Bangalore?", answer: "Sedan: ₹6,500-7,500, SUV: ₹9,000-10,000. 6-7 hours via NH48. Toll and driver allowance extra." },
      { question: "Can I book a cab for consulate visits in Nungambakkam?", answer: "Yes, punctual pick and drop services for US Consulate and other diplomatic missions. Pre-booking recommended." }
    ],
    latitude: 13.0569,
    longitude: 80.2425,
    landmarks: ["Music Academy", "US Consulate", "Hotel Savera", "Sterling Road"]
  }
];

// Get localities by zone
export const getLocalitiesByZone = (zone: 'north' | 'south' | 'central' | 'west') => 
  chennaiLocalities.filter(loc => loc.zone === zone);

// Get locality by slug
export const getLocalityBySlug = (slug: string) => 
  chennaiLocalities.find(loc => loc.slug === slug);

// Get top localities for home page (8-12 featured)
export const getTopLocalities = () => 
  chennaiLocalities.slice(0, 10);

// Zone labels
export const zoneLabels = {
  north: 'North Chennai',
  south: 'South Chennai',
  central: 'Central Chennai',
  west: 'West Chennai'
};
