import { SITE_CONTENT_REVISED } from "./contentRevision";
/**
 * Locality Knowledge — Phase 1 SEO/AEO v3 (Section G).
 *
 * Curated factual data for the top Chennai localities by booking demand and
 * GSC impressions. Keyed by lower-cased locality slug. Pages without an entry
 * fall through to the existing LocalityPage template — purely additive.
 *
 * Editorial mandate: factual only. Hospital / mall / metro names verified
 * against official sources. Update lastReviewed when any field changes.
 */

export interface LocalityKnowledge {
  slug: string;
  name: string;
  pincode: string;
  intro: string;
  residentialProfile: string;
  commercialProfile: string;
  itParks: string[];
  hospitals: string[];
  schools: string[];
  malls: string[];
  metroStation?: string;
  railwayStation?: string;
  busStand?: string;
  airportDistanceKm: number;
  /** Omitted when the owner confirmed a road distance without a travel time. */
  airportDriveMin?: number;
  peakHours: string;
  recommendedPickupPoints: string[];
  parking: string;
  popularRoutes: Array<{ to: string; slug: string; demand: "very-high" | "high" | "medium" }>;
  businessTravelNote: string;
  lastReviewed: string;
}

const today = SITE_CONTENT_REVISED;

export const localityKnowledge: Record<string, LocalityKnowledge> = {
  adyar: {
    slug: "adyar",
    name: "Adyar",
    pincode: "600020",
    intro:
      "Adyar is an upscale residential suburb in south Chennai, bordered by the Adyar River and Theosophical Society. Known for tree-lined avenues, IIT Madras and proximity to Besant Nagar beach.",
    residentialProfile:
      "Premium gated communities, independent bungalows along Gandhi Nagar 1st-3rd Main Roads, expat-friendly serviced apartments near IIT.",
    commercialProfile:
      "Adyar Signal commercial cluster, Grand Sweets, Sangeetha and Adyar Ananda Bhavan flagship outlets, banks and consulates within 1 km.",
    itParks: ["TIDEL Park (4 km via Sardar Patel Rd)", "RMZ Millenia (5 km)", "Tharamani campuses (3 km)"],
    hospitals: ["Malar Hospital", "MGM Healthcare", "Cancer Institute (Adyar)", "Apollo First Med"],
    schools: ["Sishya OMR", "PSBB LLA", "Hindu Senior Secondary", "Children's Garden School"],
    malls: ["Grand Galada Adyar", "Phoenix MarketCity (4 km, Velachery)"],
    metroStation: "Indira Nagar (Blue Line)",
    railwayStation: "Indira Nagar MRTS",
    busStand: "Adyar Depot",
    airportDistanceKm: 14,
    airportDriveMin: 35,
    peakHours: "Outbound 8:30-10:30 AM, inbound 6:00-9:00 PM. Avoid Adyar Signal in both peaks.",
    recommendedPickupPoints: [
      "Adyar Signal (in front of Grand Sweets)",
      "Sastri Nagar MTC bus depot",
      "L.B. Road junction (opposite Indira Nagar Metro)",
      "Besant Nagar Beach Road (RTO end)",
    ],
    parking: "Public paid parking at Grand Sweets and Besant Nagar Beach (Elliot's). On-street parking enforced 8 AM–8 PM.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Adyar-resident executives travelling to Chennai IT corridor (OMR) typically book 6:45-7:30 AM Sedan; GST invoices available on request.",
    lastReviewed: today,
  },

  velachery: {
    slug: "velachery",
    name: "Velachery",
    pincode: "600042",
    intro:
      "Velachery is a fast-growing residential and IT suburb in south Chennai, anchored by Phoenix MarketCity and the Velachery MRTS railway corridor. Gateway to OMR IT parks and Tambaram.",
    residentialProfile:
      "High-rise apartments along Velachery Main Road, gated communities at Pallikaranai border, mixed-income housing near MRTS.",
    commercialProfile:
      "Phoenix MarketCity anchor mall, multiple bank head offices, Reliance Digital, Decathlon, and a thriving restaurant strip on Velachery Main Road.",
    itParks: ["TIDEL Park Taramani (3 km)", "RMZ Millenia (3 km)", "OMR IT corridor (6-12 km)"],
    hospitals: ["Vijaya Hospital Velachery", "Be Well Hospital", "Dr Mehta's Hospital Velachery"],
    schools: ["Velammal Vidyalaya", "PSBB Millennium", "Sishya OMR (5 km)"],
    malls: ["Phoenix MarketCity Velachery (flagship)", "Grand Square Mall"],
    metroStation: "Phase 2 under construction (ETA 2026)",
    railwayStation: "Velachery MRTS Terminal",
    busStand: "Velachery MTC depot",
    airportDistanceKm: 10.5,
    peakHours: "Velachery Main Rd jams 9-11 AM and 6-9 PM. Avoid Vijayanagar signal during school dispersal (3-4 PM).",
    recommendedPickupPoints: [
      "Phoenix MarketCity entrance (Velachery Main Rd)",
      "Velachery MRTS station forecourt",
      "Vijayanagar bus stop",
      "Taramani Link Road junction",
    ],
    parking: "Phoenix multi-level free parking 4 hours; on-street paid parking at Vijayanagar.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Velachery is the highest-demand OMR-feeder pickup zone. Most corporate clients book 7:00 AM Sedan pickups and 7:30 PM drops on weekday ETS routes.",
    lastReviewed: today,
  },

  tambaram: {
    slug: "tambaram",
    name: "Tambaram",
    pincode: "600045",
    intro:
      "Tambaram is a major southern suburb and railway junction of Chennai, hosting the Chennai Suburban terminus, MEPZ SEZ and Tambaram Air Force Station. Strong demand for one-way drops to Tamil Nadu's southern districts.",
    residentialProfile:
      "Mix of independent houses in East Tambaram, gated apartments in West and Selaiyur, traditional homes near Madambakkam.",
    commercialProfile:
      "Sankaran Pillai Road retail strip, Tambaram bus terminus area, GST Road business hotels and showrooms.",
    itParks: ["MEPZ SEZ (4 km)", "DLF IT Park Manapakkam (12 km)", "OMR IT corridor (18 km via Pallikaranai)"],
    hospitals: ["Hindu Mission Hospital (Tambaram)", "Sundaram Medical Foundation", "Parvathy Hospital"],
    schools: ["MCC Higher Secondary", "Christ Church Anglo-Indian", "Velammal New-Gen"],
    malls: ["Trendz Tambaram", "Vijaya Forum (Vandalur, 4 km)"],
    railwayStation: "Tambaram Junction (TBM) — terminus for Chennai EMU + many SR expresses",
    busStand: "Tambaram MTC + Mofussil Bus Stand (CMBT-South)",
    airportDistanceKm: 11,
    airportDriveMin: 25,
    peakHours: "GST Road jams 8-10 AM (Airport-bound) and 6-9 PM. School traffic 7-8 AM Sankaran Pillai Rd.",
    recommendedPickupPoints: [
      "Tambaram Sanatorium (East Tambaram) — quick highway access",
      "Tambaram Railway Station East entry",
      "Camp Road junction",
      "GST Road service lane near Hindu Mission",
    ],
    parking: "Tambaram Railway Station paid parking (Rs 30/4 hrs cars). On-street parking near Sankaran Pillai Rd is limited.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Madurai", slug: "chennai-to-madurai-taxi", demand: "high" },
      { to: "Trichy", slug: "chennai-to-trichy-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Tambaram's railway terminus traffic feeds high one-way demand to Madurai / Trichy / Tirunelveli. Average customer prefers SUV for family transfers from Tambaram to airport.",
    lastReviewed: today,
  },

  "t-nagar": {
    slug: "t-nagar",
    name: "T. Nagar",
    pincode: "600017",
    intro:
      "T. Nagar (Thyagaraya Nagar) is Chennai's flagship retail district, anchored by Ranganathan Street, Pondy Bazaar and Panagal Park. The neighbourhood combines century-old shopping streets with residential blocks around GN Chetty Road and Boag Road.",
    residentialProfile:
      "Mid- and upper-middle-class apartments along GN Chetty Road, Burkit Road and Habibullah Road; older independent houses in West Mambalam fringe.",
    commercialProfile:
      "Ranganathan Street and Usman Road silk and jewellery showrooms (Saravana Stores, Pothys, GRT, Joyalukkas), Pondy Bazaar high-street retail, and a dense small-business cluster around Panagal Park.",
    itParks: ["Olympia Tech Park, Guindy (6 km)", "Tidel Park, Taramani (10 km)", "DLF IT Park, Manapakkam (12 km)"],
    hospitals: ["MIOT branch (4 km)", "Vijaya Hospital Vadapalani (4 km)", "Mehta Hospital", "Bharathi Rajaa Hospital"],
    schools: ["PSBB T. Nagar", "Vidya Mandir Mylapore (3 km)", "Padma Seshadri Nungambakkam (3 km)", "Sir Sivaswami Kalalaya"],
    malls: ["Pondy Bazaar Pedestrian Plaza retail strip", "Chennai Citi Centre (4 km, Mylapore)"],
    metroStation: "Pondy Bazaar (Phase 2 under construction)",
    railwayStation: "Mambalam Suburban (1 km)",
    busStand: "T. Nagar Bus Terminus (Pondy Bazaar)",
    airportDistanceKm: 15,
    airportDriveMin: 35,
    peakHours: "Ranganathan Street and Usman Road jam 11 AM–9 PM throughout weekends. Avoid Pondy Bazaar 6-9 PM weekdays. Best pickup window: before 10 AM.",
    recommendedPickupPoints: [
      "Panagal Park (north end, near Saravana Stores)",
      "Pondy Bazaar (Sir Thyagaraya Road, near Naidu Hall)",
      "Mambalam Railway Station east entry",
      "GN Chetty Road junction with Boag Road",
    ],
    parking: "Multi-level paid parking under Pondy Bazaar Pedestrian Plaza and behind Panagal Park; weekend on-street parking is effectively unavailable.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Wedding-shopping families from across Tamil Nadu and NRI shoppers drive heavy SUV / Maxi demand on weekends; corporate bookings concentrate on early-morning airport drops to avoid Pondy Bazaar congestion.",
    lastReviewed: today,
  },

  "anna-nagar": {
    slug: "anna-nagar",
    name: "Anna Nagar",
    pincode: "600040",
    intro:
      "Anna Nagar is a planned upscale residential suburb in west Chennai, organised around the Anna Nagar Tower Park and the 2nd Avenue grid. Long-time home to professionals, doctors and senior bureaucrats, with strong demand for airport and Tirupati cabs.",
    residentialProfile:
      "Independent bungalows along 2nd, 3rd and 4th Avenues; gated apartments in Anna Nagar West Extension and Shanthi Colony; doctor-heavy enclaves around K4 Police Station.",
    commercialProfile:
      "VR Mall anchor, Shanthi Colony retail strip, Roundtana commercial corridor and clinics on Thanikachalam Road.",
    itParks: ["DLF IT Park, Mount-Poonamallee Road (10 km)", "Ambit IT Park, Ambattur (8 km)", "Olympia Tech Park, Guindy (14 km)"],
    hospitals: ["Apollo Spectra Anna Nagar", "Kaveri Hospital", "Frontier Lifeline Hospital", "Vijaya Hospital Vadapalani (5 km)"],
    schools: ["Chinmaya Vidyalaya Anna Nagar", "DAV Mogappair", "Velammal Main Mogappair", "Padma Seshadri Nungambakkam (5 km)"],
    malls: ["VR Mall Chennai", "Shanthi Colony retail high-street"],
    metroStation: "Anna Nagar Tower / Anna Nagar East (Blue Line)",
    busStand: "Anna Nagar Roundtana MTC",
    airportDistanceKm: 18,
    airportDriveMin: 45,
    peakHours: "Outbound 8:00-10:30 AM via 100 Feet Road; inbound 6:30-9:30 PM. Avoid Roundtana during school dispersal (3-4 PM).",
    recommendedPickupPoints: [
      "Anna Nagar Tower Park gate (W-Block)",
      "VR Mall main entrance, Jawaharlal Nehru Road",
      "Shanthi Colony Main Road (near Hot Breads)",
      "Roundtana junction (Y-Block)",
      "Thirumangalam Metro Station forecourt",
    ],
    parking: "VR Mall offers free multi-level parking for 4 hours; on-street parking on residential avenues is informal and best avoided for pickup waits.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Senior-professional households drive consistent Sedan/SUV airport demand; Tirupati darshan packages from Anna Nagar are the highest-frequency outstation booking, especially Friday-night departures.",
    lastReviewed: today,
  },

  nungambakkam: {
    slug: "nungambakkam",
    name: "Nungambakkam",
    pincode: "600034",
    intro:
      "Nungambakkam is central Chennai's diplomatic and luxury-hotel district, home to the US Consulate, Music Academy and a cluster of 5-star properties on Nungambakkam High Road and Sterling Road.",
    residentialProfile:
      "High-value gated apartments on Sterling Road, Haddows Road and College Road; long-tenure independent houses on Khader Nawaz Khan Road.",
    commercialProfile:
      "Nungambakkam High Road luxury retail (Express Avenue feeder), Khader Nawaz Khan Road boutique cluster, banks and consulates on Anna Salai junction.",
    itParks: ["TIDEL Park, Taramani (8 km)", "RMZ Millenia, Perungudi (10 km)", "Olympia Tech Park, Guindy (7 km)"],
    hospitals: ["Apollo Hospitals Greams Road (1 km)", "Sankara Nethralaya", "Fortis Malar (5 km)", "St Isabel's Hospital, Mylapore (3 km)"],
    schools: ["Padma Seshadri Bala Bhavan (PSBB) Nungambakkam", "Good Shepherd Convent", "Church Park Presentation Convent", "Don Bosco Egmore (2 km)"],
    malls: ["Express Avenue (2 km, Royapettah)", "Khader Nawaz Khan Road boutique strip"],
    metroStation: "Nungambakkam (Green Line / Phase 1 corridor)",
    railwayStation: "Nungambakkam Suburban",
    airportDistanceKm: 16,
    airportDriveMin: 40,
    peakHours: "Anna Salai gridlock 8:30-10:30 AM and 6-9 PM. US Consulate visa-day mornings (Mon-Wed) congest Gemini Flyover approach.",
    recommendedPickupPoints: [
      "Taj Coromandel porch (Mahatma Gandhi Road)",
      "Hilton Chennai porch (Anna Salai, Guindy-side fringe)",
      "US Consulate visitor exit, Gemini Flyover",
      "Hotel Savera, Dr Radhakrishnan Salai (Mylapore-side)",
      "Music Academy, TTK Road",
    ],
    parking: "Hotel valet (paid) is the most reliable option; on-street parking on Sterling and Haddows Road is limited.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Hotel-guest and consulate-visitor traffic drives high airport-drop volume; we maintain GST invoicing and a dedicated 5-star pickup SOP (porch wait, name placard, English-speaking driver).",
    lastReviewed: today,
  },

  omr: {
    slug: "omr",
    name: "OMR (Old Mahabalipuram Road)",
    pincode: "600096",
    intro:
      "OMR — officially Rajiv Gandhi Salai — is Chennai's flagship IT corridor running from Madhya Kailash junction south through Thoraipakkam, Perungudi, Sholinganallur and Navalur to Siruseri. It hosts the SIPCOT IT Park and the largest concentration of MNC tech offices in south India.",
    residentialProfile:
      "High-rise gated communities at Thoraipakkam, Perungudi, Karapakkam and Navalur; serviced apartments cater heavily to expat and project-bench IT workforce.",
    commercialProfile:
      "MNC campuses (TCS, Infosys, Cognizant, Wipro, Accenture, Zoho), Marina Mall at Egattur, and high-density restaurant strips around Thoraipakkam signal.",
    itParks: ["TIDEL Park Taramani", "RMZ Millenia Perungudi", "SIPCOT IT Park Siruseri", "Elcot SEZ Sholinganallur"],
    hospitals: ["Apollo Hospitals OMR (Karapakkam)", "Chettinad Health City (Kelambakkam)", "Global Hospitals Perumbakkam", "Cloud Nine Perungudi"],
    schools: ["PSBB Millennium OMR", "Babaji Vidhyashram Sholinganallur", "Gateway International Padur", "DAV Mogappair (via city)"],
    malls: ["Marina Mall Egattur", "Grand Square Velachery (5 km)"],
    metroStation: "Phase 2 OMR line under construction (ETA 2026-27)",
    busStand: "Thoraipakkam, Sholinganallur and Siruseri MTC depots",
    airportDistanceKm: 22,
    airportDriveMin: 55,
    peakHours: "Northbound OMR jams 9:00-11:00 AM and 6:30-10:00 PM. Worst chokepoints: Perungudi toll, Thoraipakkam signal, Sholinganallur signal. Plan airport drops to leave 90 minutes from Sholinganallur during peak.",
    recommendedPickupPoints: [
      "Thoraipakkam OMR signal (Apollo Hospital end)",
      "Perungudi Toll Plaza service road",
      "Sholinganallur Junction (north-east corner, near AGS Cinemas)",
      "Navalur signal (SIPCOT entry)",
      "Siruseri SIPCOT gate",
    ],
    parking: "Tech-park visitor parking is restricted; use mall parking (Marina Mall, free 3 hrs) or the dedicated pickup bays at each campus reception.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Largest ETS and corporate-airport demand zone in Chennai. Standard OMR booking pattern: weekday 6:30-8:00 AM Sedan airport drops, Friday-evening Sedan/SUV outstation departures to Pondicherry and Bangalore. GST invoices available on request.",
    lastReviewed: today,
  },

  porur: {
    slug: "porur",
    name: "Porur",
    pincode: "600116",
    intro:
      "Porur is a fast-growing west Chennai junction at the meeting of Mount-Poonamallee Road, the Chennai Bypass and the Bangalore Highway (NH48). DLF IT Park and Ramachandra Medical College anchor the neighbourhood.",
    residentialProfile:
      "Gated apartments along Mount-Poonamallee Road and Kundrathur Main Road; independent houses in Ramapuram and Mugalivakkam.",
    commercialProfile:
      "DLF Cybercity retail base, Porur Junction commercial strip, Ramachandra Medical campus services, and a growing showroom belt along Mount-Poonamallee Road.",
    itParks: ["DLF IT Park (Manapakkam/Mount-Poonamallee Rd)", "RMZ Millenia (via Inner Ring Rd, 14 km)", "Olympia Tech Park, Guindy (10 km)"],
    hospitals: ["Sri Ramachandra Medical Centre", "Sims Hospital (Vadapalani, 5 km)", "MIOT International (Manapakkam, 4 km)"],
    schools: ["Velammal Vidyalaya Mel Ayanambakkam", "PSBB KK Nagar (6 km)", "Sushil Hari International, Kelambakkam (off-OMR)"],
    malls: ["Forum Vijaya Mall (Vadapalani, 6 km)", "DLF Cybercity retail block"],
    busStand: "Porur Junction MTC",
    airportDistanceKm: 14,
    airportDriveMin: 35,
    peakHours: "Porur Junction signal gridlocks 9-11 AM (DLF-bound) and 6-9 PM. Mount-Poonamallee Road inbound is heavily congested by school traffic 7:30-8:30 AM.",
    recommendedPickupPoints: [
      "Porur Junction signal (south-east, Indian Bank side)",
      "DLF Cybercity main gate, Manapakkam",
      "Ramachandra Hospital main entrance",
      "Iyyappanthangal bus stop (NH48 service road)",
    ],
    parking: "DLF Cybercity visitor parking is paid; Porur Junction has limited on-street parking — best to confirm pickup point ahead and have the cab stage nearby.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "very-high" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Porur is the natural northbound launchpad for Bangalore and Vellore one-way drops because it sits directly on NH48; we see strong Friday-evening Sedan demand from DLF Cybercity tenants.",
    lastReviewed: today,
  },

  guindy: {
    slug: "guindy",
    name: "Guindy",
    pincode: "600032",
    intro:
      "Guindy is a central Chennai hub combining the Guindy National Park, Raj Bhavan, Guindy Industrial Estate and the Kathipara Cloverleaf — the city's main southern interchange. It is the closest inland neighbourhood to the airport.",
    residentialProfile:
      "Older independent houses around Guindy and Little Mount; high-rise apartments in Ekkatuthangal and Ashok Nagar fringe.",
    commercialProfile:
      "Olympia Tech Park, Guindy Industrial Estate (engineering and auto-ancillary units), and CMBT-side hotels along GST Road.",
    itParks: ["Olympia Tech Park", "RR Tower / Ramaniyam IT, Guindy", "TIDEL Park Taramani (6 km)"],
    hospitals: ["Cancer Institute (WIA), Adyar (3 km)", "ESI Hospital KK Nagar (4 km)", "Sims Hospital Vadapalani (5 km)"],
    schools: ["Sir Sivaswami Kalalaya (Mylapore, 4 km)", "Velankanni Matric, Saidapet", "PS Senior Mylapore"],
    malls: ["Phoenix MarketCity Velachery (4 km)", "Forum Vijaya Mall (5 km)"],
    metroStation: "Guindy (Blue Line)",
    railwayStation: "Guindy Suburban",
    busStand: "CMBT (Koyambedu, 8 km) — Guindy itself has MTC stops at Kathipara and Little Mount",
    airportDistanceKm: 9,
    airportDriveMin: 20,
    peakHours: "Kathipara approach jams 9-10 AM (city-bound) and 6-9 PM (airport-bound). GST Road service road is the reliable bypass.",
    recommendedPickupPoints: [
      "Guindy Metro Station forecourt",
      "Kathipara Cloverleaf — Little Mount side (under the flyover)",
      "Olympia Tech Park main gate, SIDCO Industrial Estate",
      "Guindy Railway Station east exit",
    ],
    parking: "Guindy Metro paid parking is reliable. On-street parking inside the Industrial Estate is permitted off-peak but limited 9-6.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Shortest airport pickup distance of any inland Chennai neighbourhood — typical Sedan transfer is 20 minutes off-peak. Olympia Tech Park is a high-volume corporate billing client zone.",
    lastReviewed: today,
  },

  mylapore: {
    slug: "mylapore",
    name: "Mylapore",
    pincode: "600004",
    intro:
      "Mylapore is Chennai's cultural and heritage heart, organised around the Kapaleeshwarar Temple tank, Luz Corner and the Sanskrit College. It blends traditional Tamil agraharam-style enclaves with high-end residential blocks on RK Mutt Road and Dr Radhakrishnan Salai.",
    residentialProfile:
      "Independent houses near the temple; premium apartments along RK Mutt Road, Luz Avenue and Alwarpet fringe.",
    commercialProfile:
      "Mada Streets retail (silk, brass, flowers), Luz Corner banks and clinics, Nageswara Rao Park heritage zone, and the Mylapore Festival ground.",
    itParks: ["TIDEL Park Taramani (7 km)", "Olympia Tech Park, Guindy (7 km)", "RMZ Millenia, Perungudi (10 km)"],
    hospitals: ["Sankara Nethralaya College Road branch", "St Isabel's Hospital", "Apollo Hospitals Greams Road (3 km)", "Vijaya Health Centre Mylapore"],
    schools: ["P.S. Senior Secondary School", "Lady Sivaswami Iyer Girls", "Vidya Mandir Mylapore", "Rosary Matriculation"],
    malls: ["Chennai Citi Centre, Dr Radhakrishnan Salai", "Express Avenue (3 km, Royapettah)"],
    metroStation: "Thirumayilai (Phase 2 under construction)",
    railwayStation: "Thirumayilai MRTS",
    busStand: "Luz Corner / Mandaveli MTC stops",
    airportDistanceKm: 18,
    airportDriveMin: 40,
    peakHours: "Mada Streets get crowded during temple-festival days (Panguni Uthiram, Brahmotsavam, Karthigai Deepam); usual road peaks are RK Mutt Rd 9-10 AM and Luz Corner 6-8 PM.",
    recommendedPickupPoints: [
      "Luz Corner signal (south-west, near Saravana Bhavan)",
      "Kapaleeshwarar Temple east gopuram (Mada Street east)",
      "Chennai Citi Centre porch, Dr Radhakrishnan Salai",
      "Thirumayilai MRTS forecourt",
    ],
    parking: "Chennai Citi Centre offers paid multi-level parking. Mada Streets are largely no-parking; nearest reliable wait point for cabs is the temple tank east bank.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Kanchipuram", slug: "chennai-to-kanchipuram-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Pilgrimage demand is the dominant booking pattern: Tirupati overnight darshan packages and Kanchipuram-Sripuram temple circuits. We assign drivers familiar with temple drop-off SOPs (footwear lockers, prasadam waits).",
    lastReviewed: today,
  },

  "besant-nagar": {
    slug: "besant-nagar",
    name: "Besant Nagar",
    pincode: "600090",
    intro:
      "Besant Nagar is a premium southern coastal neighbourhood centred on Elliot's Beach (Bessie), the Velankanni Church and the Ashtalakshmi Temple. It is one of Chennai's highest-priced residential pockets.",
    residentialProfile:
      "Independent houses on 1st-8th Avenues and the Beach Road grid; premium gated apartments around Kalakshetra Colony.",
    commercialProfile:
      "Elliot's Beach restaurant strip, Besant Avenue retail, and clinics along Velachery-Tambaram Main Road.",
    itParks: ["TIDEL Park Taramani (4 km)", "RMZ Millenia, Perungudi (6 km)", "SIPCOT Siruseri (18 km via OMR)"],
    hospitals: ["Fortis Malar Hospital, Adyar (2 km)", "MGM Healthcare (3 km)", "Cancer Institute (WIA), Adyar (2 km)"],
    schools: ["Bala Vidya Mandir", "St John's English School", "Sishya OMR (5 km via Taramani Link Rd)"],
    malls: ["Grand Galada, Adyar (2 km)", "Phoenix MarketCity Velachery (6 km)"],
    busStand: "Besant Nagar MTC depot (terminus for many south-Chennai routes)",
    airportDistanceKm: 15,
    airportDriveMin: 35,
    peakHours: "Sardar Patel Road outbound 8-10 AM; weekend beach traffic on Elliot's Beach Road 5-10 PM. Avoid Velankanni Church surrounds Saturday evenings.",
    recommendedPickupPoints: [
      "Elliot's Beach Road (Bessie main approach, opposite Schmidt Memorial)",
      "Besant Nagar Bus Depot",
      "Velankanni Church gate, 5th Avenue",
      "Ashtalakshmi Temple parking, Beach Road",
    ],
    parking: "Elliot's Beach has paid parking at the depot end; on-street parking on the avenues is informal and best used only briefly.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "High NRI and expat household density; weekend Pondicherry and Mahabalipuram getaway demand is consistent. Most bookings prefer SUV (Innova/Crysta) for family travel.",
    lastReviewed: today,
  },

  sholinganallur: {
    slug: "sholinganallur",
    name: "Sholinganallur",
    pincode: "600119",
    intro:
      "Sholinganallur is the mid-OMR signal-town that has become shorthand for Chennai's tech-park belt. It anchors the Accenture, Cognizant, TCS, Wipro and CTS campus cluster between Karapakkam and Navalur.",
    residentialProfile:
      "Large gated communities (Akshaya, Casagrand, Hiranandani Upscale) plus a dense PG and serviced-apartment stock catering to single IT workforce.",
    commercialProfile:
      "AGS Cinemas, restaurant high-street on OMR service road, supermarket and pharmacy chains along Medavakkam-Sholinganallur Link Road.",
    itParks: ["Elcot SEZ Sholinganallur", "RMZ Millenia (6 km north)", "SIPCOT IT Park Siruseri (6 km south)"],
    hospitals: ["Apollo Hospitals OMR (Karapakkam, 3 km)", "Global Hospitals Perumbakkam (5 km)", "Be Well Hospital Sholinganallur"],
    schools: ["Babaji Vidhyashram Sholinganallur", "PSBB Millennium OMR (5 km)", "Gateway International, Padur (8 km)"],
    malls: ["Marina Mall Egattur (4 km)", "Grand Square Velachery (7 km via Medavakkam Link Rd)"],
    busStand: "Sholinganallur MTC depot",
    airportDistanceKm: 24,
    airportDriveMin: 60,
    peakHours: "Sholinganallur Signal is one of Chennai's worst rush-hour chokepoints. Northbound 8:30-10:30 AM, southbound 6:30-9:30 PM. Always add 30 minutes buffer for airport drops in peak.",
    recommendedPickupPoints: [
      "Sholinganallur Signal NE corner (AGS Cinemas side)",
      "Accenture campus gate, Elcot SEZ",
      "Cognizant CTS Sholinganallur main gate",
      "Medavakkam-Sholinganallur Link Road entry",
    ],
    parking: "Tech-park gate parking is restricted to passes; use Marina Mall (Egattur) free 3-hour parking as a staging point.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Highest-density ETS and corporate Sedan demand on the OMR belt. Friday-evening Pondicherry outbound is the dominant weekend pattern; we recommend pre-7-PM departures to clear the signal.",
    lastReviewed: today,
  },

  chromepet: {
    slug: "chromepet",
    name: "Chromepet",
    pincode: "600044",
    intro:
      "Chromepet is a GST-Road suburb in south Chennai, anchored by MIT Campus (Anna University), the Ford India / Hindustan Motors industrial belt and the Chromepet Railway Station. It sits between Pallavaram and Tambaram.",
    residentialProfile:
      "Mid-income apartments along GST Road and Hasthinapuram; older independent houses around Radha Nagar and Bharathi Nagar.",
    commercialProfile:
      "Sankaran Pillai-Chromepet retail strip, Hindustan College retail belt, and a dense automobile showroom corridor on GST Road.",
    itParks: ["MEPZ SEZ Tambaram (3 km)", "DLF IT Park Manapakkam (12 km via 200 Ft Rd)", "Olympia Tech Park, Guindy (10 km)"],
    hospitals: ["Hindu Mission Hospital (3 km, Tambaram)", "Sundaram Medical Foundation (Anna Nagar via GST, 12 km)", "Government Chromepet Hospital"],
    schools: ["Zion Matriculation", "Bharathi Vidyalaya", "MIT Campus schools, Chromepet"],
    malls: ["Trendz Tambaram (3 km)", "Vijaya Forum Vandalur (6 km)"],
    railwayStation: "Chromepet Suburban (TBM line)",
    busStand: "Chromepet MTC stop on GST Road",
    airportDistanceKm: 7,
    airportDriveMin: 18,
    peakHours: "GST Road jams 8-10 AM (airport-bound) and 6-9 PM. School traffic at Hindustan College gate 7:30-8:30 AM. Use the service road during peaks.",
    recommendedPickupPoints: [
      "Chromepet Railway Station east entry",
      "MIT Campus main gate, GST Road",
      "Sankaran Pillai-Chromepet signal",
      "Hasthinapuram bus stop (GST service road)",
    ],
    parking: "Chromepet Station paid parking is reliable; GST Road service-lane parking is permitted off-peak but enforced during morning rush.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Madurai", slug: "chennai-to-madurai-taxi", demand: "high" },
      { to: "Trichy", slug: "chennai-to-trichy-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Second-shortest airport pickup distance after Pallavaram — typical Sedan transfer 18 minutes off-peak. Heavy one-way demand to southern Tamil Nadu (Madurai, Trichy, Tirunelveli) from the railway-terminus catchment.",
    lastReviewed: today,
  },

  egmore: {
    slug: "egmore",
    name: "Egmore",
    pincode: "600008",
    intro:
      "Egmore is a central Chennai neighbourhood built around the heritage Egmore Railway Station (terminus for trains to southern Tamil Nadu and Kerala) and the Government Museum complex. It blends colonial-era public buildings with mid-rise hotels, hospitals and educational campuses along Pantheon Road and Gandhi-Irwin Road.",
    residentialProfile:
      "Older independent houses and mid-rise apartments around Halls Road and Kennet Lane; long-tenure tenants near Chetpet border and Egmore High Road.",
    commercialProfile:
      "Pantheon Road hotel cluster (heritage and mid-segment business hotels), Gandhi-Irwin Road retail and travel-agency strip, and a dense doctors-clinic corridor opposite the museum.",
    itParks: ["Olympia Tech Park, Guindy (~9 km)", "TIDEL Park, Taramani (~12 km)", "DLF IT Park, Manapakkam (~14 km)"],
    hospitals: ["Egmore Government Hospital for Women & Children", "Institute of Child Health (Egmore)", "Apollo First Med (~1 km, Poonamallee High Road)", "Mehta Multispeciality (~2 km, Chetpet)"],
    schools: ["Don Bosco Egmore", "Doveton Corrie Higher Secondary", "Bentinck Higher Secondary School for Girls"],
    malls: ["Spencer Plaza (~2 km, Anna Salai)", "Express Avenue (~3 km, Royapettah)"],
    metroStation: "Egmore (Blue Line, Phase 1)",
    railwayStation: "Chennai Egmore (MS) — terminus for SR expresses to Madurai, Trichy, Tirunelveli, Kanyakumari, Kerala",
    busStand: "Egmore MTC bus stop (Gandhi-Irwin Road)",
    airportDistanceKm: 17,
    airportDriveMin: 40,
    peakHours: "Gandhi-Irwin Road and Pantheon Road choke when express trains arrive/depart (06:00-08:00 AM and 09:00-11:00 PM). Poonamallee High Road jams 9-11 AM and 6-9 PM.",
    recommendedPickupPoints: [
      "Egmore Railway Station — south porch (Gandhi-Irwin Road exit)",
      "Egmore Railway Station — north porch (suburban platform exit)",
      "Government Museum gate (Pantheon Road)",
      "Don Bosco Egmore school junction",
      "Hotel Ambassador Pallava porch (Montieth Road)",
    ],
    parking: "Egmore Railway Station paid parking (south and north lots) is the most reliable; on-street parking on Gandhi-Irwin Road is informal and turns over quickly during train arrivals.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Madurai", slug: "chennai-to-madurai-taxi", demand: "high" },
      { to: "Trichy", slug: "chennai-to-trichy-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Out-of-town passengers detraining at Egmore from southern Tamil Nadu drive heavy one-way airport-drop and city-hotel transfer demand, especially between 05:30-08:00 AM. Pantheon Road hotel guests routinely book Sedan airport drops the night before to skip morning Anna Salai congestion.",
    lastReviewed: today,
  },

  kilpauk: {
    slug: "kilpauk",
    name: "Kilpauk",
    pincode: "600010",
    intro:
      "Kilpauk is an established residential and medical neighbourhood in central-north Chennai, anchored by Kilpauk Medical College (KMC) and the Government Royapettah Hospital catchment. It sits along Poonamallee High Road and Ormes Road, linking Egmore to Anna Nagar.",
    residentialProfile:
      "Old independent bungalows on Ormes Road, Harleys Road and Lloyds Road; mid-rise apartments along Kilpauk Garden Road and Pulla Avenue; long-resident doctor and professional households.",
    commercialProfile:
      "Poonamallee High Road retail and bank corridor, Ega Theatre commercial strip, and a clinic-and-pharmacy cluster around KMC.",
    itParks: ["Olympia Tech Park, Guindy (~12 km)", "Ambit IT Park, Ambattur (~10 km)", "DLF IT Park, Mount-Poonamallee Road (~13 km)"],
    hospitals: ["Government Kilpauk Medical College Hospital", "Mehta Multispeciality (Chetpet, adjoining)", "SIMS Hospital Vadapalani (~5 km)"],
    schools: ["Don Bosco Egmore (~2 km)", "Asan Memorial Senior Secondary (Kilpauk)", "Sacred Heart Higher Secondary (Church Park, ~3 km)"],
    malls: ["Spencer Plaza (~3 km, Anna Salai)", "VR Mall Anna Nagar (~5 km)"],
    metroStation: "Kilpauk (Blue Line, Phase 1)",
    railwayStation: "Chetpet Suburban (~1.5 km)",
    busStand: "Kilpauk MTC stop (Poonamallee High Road)",
    airportDistanceKm: 19,
    airportDriveMin: 45,
    peakHours: "Poonamallee High Road jams 8:30-10:30 AM and 6:30-9:00 PM; KMC outpatient queue spills onto Pulla Avenue 8-11 AM weekdays.",
    recommendedPickupPoints: [
      "Kilpauk Metro Station forecourt (Poonamallee High Road)",
      "Ega Theatre junction",
      "KMC main gate (Poonamallee High Road)",
      "Kilpauk Garden Road / Ormes Road junction",
    ],
    parking: "Kilpauk Metro paid parking is the most reliable; on-street parking on Ormes Road is informal and restricted during school dispersal (3-4 PM).",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Doctor-household and senior-professional bookings dominate; Tirupati darshan packages from Kilpauk follow the Anna Nagar pattern (Friday-night Sedan / SUV departures). Airport pickups from Kilpauk reliably take 45 minutes via Poonamallee High Road outside peak.",
    lastReviewed: today,
  },

  kodambakkam: {
    slug: "kodambakkam",
    name: "Kodambakkam",
    pincode: "600024",
    intro:
      "Kodambakkam is a dense residential and film-industry neighbourhood in west-central Chennai, long associated with Tamil cinema studios (AVM, Vijaya-Vauhini, Prasad). It straddles Arcot Road and the Kodambakkam Railway Station catchment, between T. Nagar and Vadapalani.",
    residentialProfile:
      "Mid-rise apartments along Arcot Road, Trustpuram and Power House Road; film-industry technician households around AVM and Vijaya Gardens.",
    commercialProfile:
      "Arcot Road retail and electronics corridor, post-production studios and dubbing theatres clustered around Kodambakkam High Road, and traditional film-set suppliers on Liberty Road.",
    itParks: ["Olympia Tech Park, Guindy (~7 km)", "DLF IT Park, Mount-Poonamallee Road (~9 km)", "TIDEL Park, Taramani (~12 km)"],
    hospitals: ["SIMS Hospital Vadapalani (~2 km)", "Bharathi Rajaa Hospital (~2 km, T. Nagar)", "Sooriya Hospital"],
    schools: ["Padma Seshadri Bala Bhavan KK Nagar (~3 km)", "Chennai Public School Anna Nagar (via city)", "MCC Higher Secondary, Chetpet (~5 km)"],
    malls: ["Forum Vijaya Mall (~2 km, Vadapalani)", "Pondy Bazaar retail strip (~2 km, T. Nagar)"],
    metroStation: "Vadapalani (~2 km, Green Line)",
    railwayStation: "Kodambakkam Suburban",
    busStand: "Kodambakkam Power House MTC stop",
    airportDistanceKm: 13,
    airportDriveMin: 30,
    peakHours: "Arcot Road and Liberty Road jam 9-11 AM and 6:30-9:30 PM. Avoid Kodambakkam Bridge during evening peak; use Arcot Road service lane.",
    recommendedPickupPoints: [
      "Kodambakkam Railway Station east entry",
      "Power House MTC stop (Arcot Road)",
      "Liberty Cinema junction (Liberty Road)",
      "Meenakshi College gate (Arcot Road)",
    ],
    parking: "Kodambakkam Station paid parking is reliable; Arcot Road on-street parking is enforced 8 AM–8 PM, so prefer station or studio gate pickups.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Studio-shoot logistics drive irregular Maxi/SUV demand for crew transfers; airport drops via GST Road from Kodambakkam reliably take 30 minutes off-peak using the Saidapet flyover.",
    lastReviewed: today,
  },

  vadapalani: {
    slug: "vadapalani",
    name: "Vadapalani",
    pincode: "600026",
    intro:
      "Vadapalani is a busy commercial and residential hub in west Chennai centred on Forum Vijaya Mall, the Vadapalani Andavar (Murugan) Temple and the Vadapalani metro interchange. It connects Kodambakkam, Ashok Nagar and KK Nagar along Arcot Road and the Inner Ring Road.",
    residentialProfile:
      "Mid-rise apartments along 100 Feet Road, Andavar Nagar and SIDCO Industrial Estate edge; long-tenure households in Murugan Nagar and Vadapalani Officers' Colony.",
    commercialProfile:
      "Forum Vijaya Mall anchor, AGS Cinemas and PVR multiplex cluster, hospital and diagnostic corridor along 100 Feet Road, and a dense restaurant strip near the temple.",
    itParks: ["DLF IT Park, Mount-Poonamallee Road (~7 km)", "Olympia Tech Park, Guindy (~7 km)", "Ambit IT Park, Ambattur (~9 km)"],
    hospitals: ["SIMS Hospital Vadapalani", "Vijaya Hospital Vadapalani", "Dr Kamakshi Memorial Hospital (Pallikaranai branch, via ring road)"],
    schools: ["DAV Boys Senior Secondary Gopalapuram (~4 km)", "Padma Seshadri Bala Bhavan KK Nagar (~2 km)", "Chinmaya Vidyalaya, Virugambakkam (~3 km)"],
    malls: ["Forum Vijaya Mall", "Chennai Citi Centre (~6 km, Mylapore)"],
    metroStation: "Vadapalani (Green Line, Phase 1)",
    busStand: "Vadapalani MTC bus terminus (100 Feet Road)",
    airportDistanceKm: 14,
    airportDriveMin: 32,
    peakHours: "100 Feet Road and Arcot Road junction (Vadapalani Signal) chokes 9-11 AM and 6:30-9:30 PM. Temple-day evenings (Tuesday, Friday) extend congestion to 10 PM.",
    recommendedPickupPoints: [
      "Vadapalani Metro Station forecourt (100 Feet Road)",
      "Forum Vijaya Mall main entrance (Arcot Road)",
      "Vadapalani Andavar Temple east gate",
      "SIMS Hospital porch (Jawaharlal Nehru Salai)",
    ],
    parking: "Forum Vijaya Mall multi-level parking is free for 3 hours and the most reliable wait point; metro station paid parking is the secondary option.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Hospital-visitor traffic at SIMS and Vijaya drives steady airport-drop demand; Tirupati packages from Vadapalani concentrate on Tuesday/Friday-night Sedan departures after temple visits.",
    lastReviewed: today,
  },

  "ashok-nagar": {
    slug: "ashok-nagar",
    name: "Ashok Nagar",
    pincode: "600083",
    intro:
      "Ashok Nagar is a planned residential neighbourhood in west Chennai, organised on a numbered-avenue grid between Ashok Pillar, KK Nagar and Kodambakkam. It is anchored by the Ashok Pillar (a 1968 DMK-era landmark) and sits along the Inner Ring Road and 11th Avenue.",
    residentialProfile:
      "Independent houses and mid-rise apartments along 1st-11th Avenues; long-tenure middle- and upper-middle-class households; doctor and government-officer enclaves near 10th Avenue.",
    commercialProfile:
      "Ashok Pillar commercial circle, 11th Avenue retail strip, and a small-business cluster around the Jawaharlal Nehru Salai (100 Feet Road) junction.",
    itParks: ["Olympia Tech Park, Guindy (~5 km)", "DLF IT Park, Mount-Poonamallee Road (~8 km)", "TIDEL Park, Taramani (~10 km)"],
    hospitals: ["SIMS Hospital Vadapalani (~3 km)", "MIOT International, Manapakkam (~6 km)", "Dr Kamakshi Memorial Hospital, Pallikaranai (~9 km)"],
    schools: ["Padma Seshadri Bala Bhavan KK Nagar (~1 km)", "St John's English School Mandaveli (~6 km)", "DAV Gopalapuram (~5 km)"],
    malls: ["Forum Vijaya Mall (~3 km, Vadapalani)", "Phoenix MarketCity (~9 km, Velachery)"],
    busStand: "Ashok Pillar MTC stop (Jawaharlal Nehru Salai)",
    airportDistanceKm: 12,
    airportDriveMin: 28,
    peakHours: "Inner Ring Road / 100 Feet Road junction (Ashok Pillar) jams 9-11 AM and 6:30-9:30 PM. School dispersal at PSBB KK Nagar congests 11th Avenue 3-4 PM.",
    recommendedPickupPoints: [
      "Ashok Pillar circle (north-east corner)",
      "11th Avenue / Jawaharlal Nehru Salai junction",
      "Padma Seshadri KK Nagar school gate",
      "Ashok Nagar 1st Avenue / 10th Avenue junction",
    ],
    parking: "On-street parking on residential avenues is informal but generally available off-peak; for waiting pickups use the Ashok Pillar service road or Forum Vijaya Mall (~3 km).",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Settled professional households drive consistent weekend outstation demand (Tirupati, Pondicherry, Yelagiri); airport drops via the Inner Ring Road reliably take ~28 minutes off-peak.",
    lastReviewed: today,
  },

  "kk-nagar": {
    slug: "kk-nagar",
    name: "KK Nagar",
    pincode: "600078",
    intro:
      "KK Nagar (Kalaignar Karunanidhi Nagar) is a planned residential neighbourhood in west Chennai laid out in numbered sectors between Ashok Nagar, Vadapalani and Nesapakkam. It is best known for PSBB KK Nagar, the ESI Hospital and the wide tree-lined 100 Feet Road frontage.",
    residentialProfile:
      "Independent houses and mid-rise apartments across Sector 1-11; long-tenure professional and government-employee households; growing senior-living share.",
    commercialProfile:
      "Munuswamy Salai retail strip, banks and clinics along 100 Feet Road, and a small-business cluster around the bus terminus.",
    itParks: ["Olympia Tech Park, Guindy (~6 km)", "DLF IT Park, Mount-Poonamallee Road (~6 km)", "TIDEL Park, Taramani (~11 km)"],
    hospitals: ["ESIC Medical College & Hospital, KK Nagar", "MIOT International, Manapakkam (~5 km)", "SIMS Hospital Vadapalani (~3 km)"],
    schools: ["Padma Seshadri Bala Bhavan (PSBB) KK Nagar", "Sri Sankara Senior Secondary, Adyar (via city)", "Chinmaya Vidyalaya, Virugambakkam (~3 km)"],
    malls: ["Forum Vijaya Mall (~3 km, Vadapalani)", "Phoenix MarketCity (~10 km, Velachery)"],
    busStand: "KK Nagar MTC bus terminus (Munuswamy Salai)",
    airportDistanceKm: 11,
    airportDriveMin: 26,
    peakHours: "100 Feet Road jams 9-11 AM and 6:30-9:30 PM; PSBB KK Nagar dispersal congests Munuswamy Salai 3-4 PM weekdays.",
    recommendedPickupPoints: [
      "PSBB KK Nagar school gate (Lakshman Sruthi end)",
      "KK Nagar Bus Terminus (Munuswamy Salai)",
      "ESI Hospital main gate",
      "100 Feet Road / Munuswamy Salai junction",
    ],
    parking: "On-street parking on residential sectors is informal off-peak; for longer waits use the Bus Terminus paid lot or Forum Vijaya Mall (~3 km).",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Professional and senior-citizen households drive a steady Tirupati and Pondicherry weekend pattern; ESI Hospital visitors generate consistent intra-city and one-way airport pickup demand.",
    lastReviewed: today,
  },

  ennore: {
    slug: "ennore",
    name: "Ennore",
    pincode: "600057",
    intro:
      "Ennore is North Chennai's port and power belt on the Coromandel coast, where Ennore Creek meets the Bay of Bengal. Kamarajar Port, the North Chennai and Vallur thermal power stations and the Ennore LNG terminal make it a working industrial suburb rather than a residential one, with Kattupalli Port and the Pulicat lagoon further north on the same coastal road.",
    residentialProfile:
      "Fishing hamlets such as Ennore Kuppam and Kathivakkam, staff quarters around the power stations, and a growing belt of independent houses toward Tiruvottiyur and Manali New Town.",
    commercialProfile:
      "Port, power and petrochemical work dominates: Kamarajar Port berths and coal and container terminals, NCTPS and Vallur thermal stations, the Ennore LNG terminal, and Manali petrochemical and container-freight-station clusters along the Ponneri High Road and Ennore Expressway.",
    itParks: [],
    hospitals: ["Government Hospital, Tiruvottiyur", "Stanley Medical College Hospital, Royapuram (~15 km)"],
    schools: [],
    malls: [],
    railwayStation: "Ennore (Chennai suburban line, Chennai Central – Gummidipoondi)",
    busStand: "Ennore MTC bus terminus",
    airportDistanceKm: 32,
    airportDriveMin: 75,
    peakHours: "Port-truck queues on the Ennore Expressway and Tiruvottiyur High Road build up through the day; shift-change windows around the power stations (about 6-8 AM and 6-8 PM) are the slowest times to cross Ennore Creek bridge.",
    recommendedPickupPoints: [
      "Kamarajar Port main gate (Vallur side)",
      "Ennore railway station forecourt",
      "Ennore MTC bus terminus",
      "Kathivakkam junction, Tiruvottiyur High Road",
      "Vallur / NCTPS township gate",
    ],
    parking: "Port and power-station gates allow only brief stops; share the exact gate and your pass status at booking so the driver waits outside the security line.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Gummidipoondi", slug: "chennai-to-gummidipoondi-taxi", demand: "high" },
      { to: "Sri City", slug: "chennai-to-sri-city-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "medium" },
      { to: "Nellore", slug: "chennai-to-nellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Seafarers signing on or off at Kamarajar or Kattupalli, marine surveyors, shipping-agency staff and power-plant contractors make up most bookings. Large crew luggage fits better in an SUV; share the vessel or gate name and the flight number for airport transfers, and allow extra time for port-truck traffic before morning flights.",
    lastReviewed: today,
  },

  mogappair: {
    slug: "mogappair",
    name: "Mogappair",
    pincode: "600037",
    intro:
      "Mogappair is a planned residential suburb in west Chennai, developed by TNHB around the Ambattur Industrial Estate periphery. It is split into Mogappair East and West, anchored by DAV Mogappair, Velammal Main School and the Padi flyover access to Anna Nagar.",
    residentialProfile:
      "Independent houses and mid-rise apartments across Mogappair East and West; growing share of IT-corridor commuters travelling to Ambattur, DLF Manapakkam and OMR.",
    commercialProfile:
      "Collector Nagar and Nolambur retail strips, Padi flyover commercial corridor, and a small-business cluster around the Mogappair Eri Scheme.",
    itParks: ["Ambit IT Park, Ambattur (~5 km)", "DLF IT Park, Mount-Poonamallee Road (~10 km)", "Olympia Tech Park, Guindy (~14 km)"],
    hospitals: ["Sundaram Medical Foundation (Anna Nagar, ~4 km)", "Frontier Lifeline Hospital, Mogappair", "ACS Medical College Hospital, Velappanchavadi (~7 km)"],
    schools: ["DAV Boys Senior Secondary, Mogappair", "Velammal Main School, Mogappair", "Chinmaya Vidyalaya, Anna Nagar (~4 km)"],
    malls: ["VR Mall Anna Nagar (~5 km)", "Ampa Skywalk (~6 km, Aminjikarai)"],
    busStand: "Mogappair West MTC bus stand",
    airportDistanceKm: 22,
    airportDriveMin: 50,
    peakHours: "Mogappair-Padi junction jams 8:30-10:30 AM (Ambattur-bound) and 6-9 PM; Collector Nagar bottlenecks during school dispersal 3-4 PM.",
    recommendedPickupPoints: [
      "DAV Mogappair school gate (Mogappair East)",
      "Velammal Main School gate (Mogappair West)",
      "Collector Nagar bus stop",
      "Padi flyover service road junction",
    ],
    parking: "On-street parking on residential streets is informal off-peak; school gates have brief drop-off windows only, so pre-book pickup times around school hours.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "medium" },
      { to: "Vellore", slug: "chennai-to-vellore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Ambattur-feeder ETS demand drives weekday SUV/Maxi corporate bookings; airport drops from Mogappair need a 90-minute buffer in morning peak due to Padi-Anna Nagar congestion.",
    lastReviewed: today,
  },

  thiruvanmiyur: {
    slug: "thiruvanmiyur",
    name: "Thiruvanmiyur",
    pincode: "600041",
    intro:
      "Thiruvanmiyur is a coastal residential neighbourhood in south Chennai marking the start of OMR (Rajiv Gandhi Salai). It hosts the historic Marundeeswarar Temple, the Thiruvanmiyur RTO and a long beachfront on the East Coast Road junction.",
    residentialProfile:
      "Independent houses on Kamaraj Avenue and L.B. Road; mid- and high-rise apartments along Kalakshetra Road and the OMR feeder lanes; growing expat and IT-professional share.",
    commercialProfile:
      "L.B. Road retail and restaurant strip, Tiruvanmiyur bus terminus area, ECR-OMR junction commercial cluster and beach-front cafes.",
    itParks: ["TIDEL Park, Taramani (~3 km)", "RMZ Millenia, Perungudi (~4 km)", "Ascendas IT Park, Taramani (~3 km)"],
    hospitals: ["Fortis Malar Hospital, Adyar (~3 km)", "Apollo Cradle, Karapakkam (~6 km)", "Bloom Healthcare, Thiruvanmiyur"],
    schools: ["Kalakshetra Foundation Besant Theosophical School", "Sishya OMR (~5 km)", "PSBB Millennium OMR (~5 km)"],
    malls: ["Phoenix MarketCity (~8 km, Velachery)", "Grand Galada Adyar (~3 km)"],
    metroStation: "Thiruvanmiyur MRTS (chennai suburban)",
    railwayStation: "Thiruvanmiyur MRTS",
    busStand: "Thiruvanmiyur MTC bus terminus (L.B. Road)",
    airportDistanceKm: 18,
    airportDriveMin: 45,
    peakHours: "L.B. Road and Tiruvanmiyur signal jam 8:30-10:30 AM (OMR-bound) and 6:30-9:30 PM. ECR feeder congests on Saturday evenings (Pondicherry-bound traffic).",
    recommendedPickupPoints: [
      "Thiruvanmiyur MRTS station forecourt",
      "Marundeeswarar Temple east gate (L.B. Road)",
      "Tiruvanmiyur RTO junction",
      "OMR start signal (Madhya Kailash end)",
    ],
    parking: "MRTS station paid parking is reliable; beach-side on-street parking near ECR junction is enforced on weekends.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "OMR-start residents generate heavy Pondicherry and Mahabalipuram weekend bookings via ECR; IT-corridor weekday ETS demand peaks at 7:00 AM Sedan pickups from L.B. Road.",
    lastReviewed: today,
  },

  perungudi: {
    slug: "perungudi",
    name: "Perungudi",
    pincode: "600096",
    intro:
      "Perungudi is an OMR-mid-belt neighbourhood in south Chennai, anchored by RMZ Millenia, the Perungudi toll plaza and a dense cluster of MNC tech offices including Cognizant and Wipro campuses. It sits between Thoraipakkam and Taramani along Rajiv Gandhi Salai.",
    residentialProfile:
      "High-rise gated communities along Perungudi Main Road and Velachery-Tambaram Road feeder; serviced apartments cater to IT contract and expat workforce.",
    commercialProfile:
      "RMZ Millenia anchor campus, OMR restaurant strip, banks and convenience retail on the service road, and a logistics-and-warehousing cluster on the Velachery-Tambaram Road side.",
    itParks: ["RMZ Millenia (Perungudi)", "TIDEL Park, Taramani (~3 km)", "Ascendas IT Park, Taramani (~4 km)", "Elcot SEZ, Sholinganallur (~7 km)"],
    hospitals: ["Cloud Nine Hospital, Perungudi", "Apollo Hospitals, Karapakkam (~4 km)", "Fortis Malar, Adyar (~7 km)"],
    schools: ["PSBB Millennium OMR (~3 km)", "Sishya OMR (~3 km)", "Babaji Vidhyashram, Sholinganallur (~8 km)"],
    malls: ["Grand Square Velachery (~5 km)", "Phoenix MarketCity (~7 km, Velachery)", "Marina Mall, Egattur (~12 km)"],
    busStand: "Perungudi MTC stop (OMR service road)",
    airportDistanceKm: 17,
    airportDriveMin: 45,
    peakHours: "OMR northbound jams 9-11 AM and 6:30-10:00 PM at Perungudi toll and Thoraipakkam signal. Allow 90 minutes for airport drops during evening peak.",
    recommendedPickupPoints: [
      "RMZ Millenia campus reception (OMR service road)",
      "Perungudi Toll Plaza service-road wait bay",
      "Perungudi MTC bus stop",
      "Velachery-Tambaram Road / OMR junction",
    ],
    parking: "Tech-park visitor parking is restricted to registered visitors; use the toll-plaza service-road wait bay or Grand Square Velachery (~5 km) for longer waits.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "very-high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
    ],
    businessTravelNote:
      "RMZ Millenia and Cognizant campus pickup demand drives weekday ETS Sedan/SUV bookings at 6:45-7:30 AM; GST invoices available on request.",
    lastReviewed: today,
  },

  pallikaranai: {
    slug: "pallikaranai",
    name: "Pallikaranai",
    pincode: "600100",
    intro:
      "Pallikaranai is a fast-growing residential neighbourhood in south Chennai between Velachery and the OMR IT corridor. It is anchored by the Pallikaranai Marsh (a notified Reserve Forest) and a long retail-and-hospital strip on Velachery-Tambaram Main Road and Medavakkam Main Road.",
    residentialProfile:
      "High-rise gated communities along Velachery-Tambaram Road and Kamakoti Nagar; mid-rise apartments around the marsh fringe; growing IT-professional and young-family share.",
    commercialProfile:
      "Velachery-Tambaram Road retail and hospital corridor, Medavakkam-Sholinganallur Road convenience strip, and a dense restaurant cluster around the 200 Feet Radial Road junction.",
    itParks: ["Elcot SEZ, Sholinganallur (~6 km)", "RMZ Millenia, Perungudi (~5 km)", "TIDEL Park, Taramani (~7 km)"],
    hospitals: ["Dr Kamakshi Memorial Hospital, Pallikaranai", "Global Hospitals, Perumbakkam (~4 km)", "Be Well Hospital, Velachery (~3 km)"],
    schools: ["Sushil Hari International, Pallikaranai", "Velammal Vidyalaya, Mambakkam (~5 km)", "PSBB Millennium OMR (~6 km)"],
    malls: ["Phoenix MarketCity (~5 km, Velachery)", "Grand Square Velachery (~5 km)", "Marina Mall, Egattur (~11 km)"],
    busStand: "Pallikaranai MTC stop (Velachery-Tambaram Road)",
    airportDistanceKm: 14,
    airportDriveMin: 35,
    peakHours: "Velachery-Tambaram Road jams 8:30-10:30 AM (OMR-bound via 200 Feet Road) and 6:30-9:30 PM; Medavakkam Main Road school dispersal 3-4 PM weekdays.",
    recommendedPickupPoints: [
      "Dr Kamakshi Memorial Hospital main porch",
      "200 Feet Radial Road / Velachery-Tambaram Road junction",
      "Pallikaranai bus stop (near marsh boundary)",
      "Sushil Hari International school gate",
    ],
    parking: "Hospital porch (paid valet) and Phoenix MarketCity (~5 km, free 4 hrs) are the most reliable wait points; on-street parking on Velachery-Tambaram Road is informal and restricted during peak.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Velachery-OMR link residents generate strong weekday ETS demand for OMR campuses; airport drops via the 200 Feet Road and Pallikaranai bypass reliably take 35 minutes off-peak.",
    lastReviewed: today,
  },
};

/** Look up locality knowledge by slug; case/space tolerant. */
export function getLocalityKnowledge(slug: string | undefined): LocalityKnowledge | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase().trim().replace(/\s+/g, "-");
  return localityKnowledge[key];
}
